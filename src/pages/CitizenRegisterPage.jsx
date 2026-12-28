import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import {
  UserPlus,
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
  AlertCircle,
  ArrowLeft,
  Info,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

export function CitizenRegisterPage() {
  const { isAuthenticated, isCitizen, isAdmin, registerCitizen } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  if (isAuthenticated && isCitizen) {
    return <Navigate to="/citizen/dashboard" replace />;
  }
  if (isAuthenticated && isAdmin) {
    return <Navigate to="/admin/dashboard" replace />;
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!fullName.trim() || fullName.trim().length < 2) {
      setError('Please enter your full name (at least 2 characters).');
      return;
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Enter an email address in the format you@example.com.');
      return;
    }
    if (!password || password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Password and Confirm Password do not match.');
      return;
    }

    const res = registerCitizen({ fullName, email, password });
    if (!res.ok) {
      setError(res.error);
      return;
    }

    showToast(`Account created! Welcome to Civic Eye, ${res.user.fullName}.`, 'success');
    navigate('/citizen/dashboard', { replace: true });
  };

  return (
    <div className="mx-auto max-w-md px-4 py-12 sm:px-6 lg:py-16">
      <Link
        to="/"
        className="mb-6 inline-flex items-center gap-1.5 text-sm font-medium text-ink-secondary transition-colors hover:text-navy-900"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>Back to Portal Selection</span>
      </Link>

      <div className="card overflow-hidden border-t-4 border-t-teal-600">
        <div className="border-b border-line bg-white px-6 py-6 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-lg border border-teal-200 bg-teal-50 text-teal-600">
            <UserPlus className="h-6 w-6" aria-hidden="true" />
          </div>
          <h1 className="mt-4 font-display text-2xl font-bold text-navy-900">
            Citizen Registration
          </h1>
          <p className="mt-1 text-sm text-ink-secondary">
            Create your free demo account to report and track Kolkata civic issues.
          </p>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-4 p-6">
          {error && (
            <div
              role="alert"
              className="flex items-start gap-2.5 rounded-lg border border-red-200 bg-red-50 px-3.5 py-3 text-sm text-red-800"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{error}</span>
            </div>
          )}

          <div>
            <label htmlFor="reg-fullname" className="field-label">
              Full Name <span className="text-red-700">*</span>
            </label>
            <div className="relative">
              <User
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
                aria-hidden="true"
              />
              <input
                id="reg-fullname"
                name="fullName"
                type="text"
                required
                autoComplete="name"
                value={fullName}
                onChange={(e) => {
                  setFullName(e.target.value);
                  if (error) setError('');
                }}
                placeholder="e.g., Priya Mukherjee"
                className="field-input pl-10"
              />
            </div>
          </div>

          <div>
            <label htmlFor="reg-email" className="field-label">
              Email Address <span className="text-red-700">*</span>
            </label>
            <div className="relative">
              <Mail
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
                aria-hidden="true"
              />
              <input
                id="reg-email"
                name="email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (error) setError('');
                }}
                placeholder="you@example.com"
                className="field-input pl-10"
              />
            </div>
          </div>

          <div>
            <label htmlFor="reg-password" className="field-label">
              Password <span className="text-red-700">*</span>
            </label>
            <span id="reg-pwd-hint" className="mb-1.5 block text-xs text-ink-secondary">
              Minimum 6 characters.
            </span>
            <div className="relative">
              <Lock
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
                aria-hidden="true"
              />
              <input
                id="reg-password"
                name="password"
                type={showPassword ? 'text' : 'password'}
                required
                minLength={6}
                autoComplete="new-password"
                aria-describedby="reg-pwd-hint"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (error) setError('');
                }}
                placeholder="Create a password"
                className="field-input pl-10 pr-11"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                aria-pressed={showPassword}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-ink-secondary hover:bg-surface-muted hover:text-navy-900"
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Eye className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          <div>
            <label htmlFor="reg-confirm-password" className="field-label">
              Confirm Password <span className="text-red-700">*</span>
            </label>
            <div className="relative">
              <Lock
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
                aria-hidden="true"
              />
              <input
                id="reg-confirm-password"
                name="confirmPassword"
                type={showPassword ? 'text' : 'password'}
                required
                autoComplete="new-password"
                value={confirmPassword}
                onChange={(e) => {
                  setConfirmPassword(e.target.value);
                  if (error) setError('');
                }}
                placeholder="Re-enter your password"
                className="field-input pl-10"
              />
            </div>
          </div>

          <button type="submit" className="btn-primary mt-2 w-full justify-center py-3">
            <UserPlus className="h-4 w-4" aria-hidden="true" />
            <span>Create Citizen Account</span>
          </button>

          <div className="rounded-lg border border-line bg-surface p-3 text-xs text-ink-secondary">
            <div className="flex items-start gap-2">
              <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-600" aria-hidden="true" />
              <p>
                Demo registration only. Accounts are saved locally in browser{' '}
                <code className="font-mono text-navy-900">LocalStorage</code> — do not use a real
                password.
              </p>
            </div>
          </div>

          <p className="pt-2 text-center text-sm text-ink-secondary">
            Already have an account?{' '}
            <Link to="/citizen/login" className="font-semibold text-brand-600 hover:underline">
              Sign in
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
