import { createContext, useCallback, useContext, useMemo, useState } from 'react';

// Separate LocalStorage keys so citizen accounts and admin credentials never mix.
// NOTE: This is DEMO authentication only (plaintext/local browser storage) — NOT production security.
const CITIZENS_KEY = 'civic_eye_citizens_v1';
const ADMINS_KEY = 'civic_eye_admins_v1';
const SESSION_KEY = 'civic_eye_session_v1';

const DEFAULT_CITIZENS = [
  {
    id: 'cit-demo-001',
    fullName: 'Arindam Sen',
    email: 'arindam.sen@example.com',
    password: 'Citizen@2026',
    role: 'citizen',
    createdAt: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

const DEFAULT_ADMINS = [
  {
    id: 'adm-demo-001',
    fullName: 'Civic Operations Admin',
    email: 'admin@civiceye.demo',
    password: 'Admin@2026',
    role: 'admin',
    department: 'Central Operations (Kolkata Demo)',
    createdAt: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

export const DEMO_CITIZEN_CREDENTIALS = {
  email: DEFAULT_CITIZENS[0].email,
  password: DEFAULT_CITIZENS[0].password,
};

export const DEMO_ADMIN_CREDENTIALS = {
  email: DEFAULT_ADMINS[0].email,
  password: DEFAULT_ADMINS[0].password,
};

function readStore(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) {
      localStorage.setItem(key, JSON.stringify(fallback));
      return fallback;
    }
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length === 0) {
      localStorage.setItem(key, JSON.stringify(fallback));
      return fallback;
    }
    return parsed;
  } catch {
    localStorage.setItem(key, JSON.stringify(fallback));
    return fallback;
  }
}

function readSession() {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || !parsed.role || !parsed.email) return null;
    return parsed;
  } catch {
    return null;
  }
}

function writeSession(session) {
  try {
    if (session) {
      localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    } else {
      localStorage.removeItem(SESSION_KEY);
    }
  } catch {
    // Ignore storage quota errors in demo mode
  }
}

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [citizens, setCitizens] = useState(() => readStore(CITIZENS_KEY, DEFAULT_CITIZENS));
  const [admins] = useState(() => readStore(ADMINS_KEY, DEFAULT_ADMINS));
  const [user, setUser] = useState(() => readSession());

  const persistCitizens = useCallback((next) => {
    setCitizens(next);
    try {
      localStorage.setItem(CITIZENS_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota errors in demo mode
    }
  }, []);

  const registerCitizen = useCallback(
    ({ fullName, email, password }) => {
      const cleanName = fullName.trim();
      const cleanEmail = email.trim().toLowerCase();

      if (!cleanName || cleanName.length < 2) {
        return { ok: false, error: 'Please enter your full name (at least 2 characters).' };
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
        return { ok: false, error: 'Enter a valid email address.' };
      }
      if (!password || password.length < 6) {
        return { ok: false, error: 'Password must be at least 6 characters long.' };
      }
      if (citizens.some((c) => c.email.toLowerCase() === cleanEmail)) {
        return {
          ok: false,
          error: 'A citizen account with this email already exists. Please sign in instead.',
        };
      }
      if (admins.some((a) => a.email.toLowerCase() === cleanEmail)) {
        return {
          ok: false,
          error: 'This email is reserved for administrator access. Please use a different email.',
        };
      }

      const newCitizen = {
        id: `cit-${Date.now()}`,
        fullName: cleanName,
        email: cleanEmail,
        password,
        role: 'citizen',
        createdAt: new Date().toISOString(),
      };

      const updated = [...citizens, newCitizen];
      persistCitizens(updated);

      const session = {
        id: newCitizen.id,
        fullName: newCitizen.fullName,
        email: newCitizen.email,
        role: 'citizen',
        createdAt: newCitizen.createdAt,
        loginAt: new Date().toISOString(),
      };
      setUser(session);
      writeSession(session);
      return { ok: true, user: session };
    },
    [citizens, admins, persistCitizens]
  );

  const loginCitizen = useCallback(
    ({ email, password }) => {
      const cleanEmail = email.trim().toLowerCase();
      const matched = citizens.find((c) => c.email.toLowerCase() === cleanEmail);

      if (!matched) {
        return {
          ok: false,
          error: 'No citizen account found for this email. Register first or check your spelling.',
        };
      }
      if (matched.password !== password) {
        return { ok: false, error: 'Incorrect password. Please try again.' };
      }

      const session = {
        id: matched.id,
        fullName: matched.fullName,
        email: matched.email,
        role: 'citizen',
        createdAt: matched.createdAt,
        loginAt: new Date().toISOString(),
      };
      setUser(session);
      writeSession(session);
      return { ok: true, user: session };
    },
    [citizens]
  );

  const loginAdmin = useCallback(
    ({ email, password }) => {
      const cleanEmail = email.trim().toLowerCase();
      const matched = admins.find((a) => a.email.toLowerCase() === cleanEmail);

      if (!matched || matched.password !== password) {
        return {
          ok: false,
          error: 'Invalid administrator email or password. Citizens must use the Citizen Portal.',
        };
      }

      const session = {
        id: matched.id,
        fullName: matched.fullName,
        email: matched.email,
        role: 'admin',
        department: matched.department,
        createdAt: matched.createdAt,
        loginAt: new Date().toISOString(),
      };
      setUser(session);
      writeSession(session);
      return { ok: true, user: session };
    },
    [admins]
  );

  const updateCitizenProfile = useCallback(
    ({ fullName }) => {
      if (!user || user.role !== 'citizen') {
        return { ok: false, error: 'Only signed-in citizens can edit this profile.' };
      }
      const cleanName = fullName.trim();
      if (cleanName.length < 2) {
        return { ok: false, error: 'Full name must be at least 2 characters.' };
      }
      const nextCitizens = citizens.map((c) =>
        c.id === user.id ? { ...c, fullName: cleanName } : c
      );
      persistCitizens(nextCitizens);

      const nextSession = { ...user, fullName: cleanName };
      setUser(nextSession);
      writeSession(nextSession);
      return { ok: true, user: nextSession };
    },
    [user, citizens, persistCitizens]
  );

  const logout = useCallback(() => {
    setUser(null);
    writeSession(null);
  }, []);

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      isCitizen: user?.role === 'citizen',
      isAdmin: user?.role === 'admin',
      registerCitizen,
      loginCitizen,
      loginAdmin,
      updateCitizenProfile,
      logout,
    }),
    [user, registerCitizen, loginCitizen, loginAdmin, updateCitizenProfile, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return ctx;
}
