import { useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import {
  Users,
  Mail,
  Lock,
  Eye,
  EyeOff,
  LogIn,
  AlertCircle,
  ArrowLeft,
  Info,
} from 'lucide-react';
import { DEMO_CITIZEN_CREDENTIALS, useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

export function CitizenLoginPage() {
  const { isAuthenticated, isCitizen, isAdmin, loginCitizen } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  if (isAuthenticated && isCitizen) {
    return <Navigate to="/citizen/dashboard" replace />;
  }
  if (isAuthenticated && isAdmin) {
    return <Navigate to="/admin/dashboard" replace />;
  }

  const from = location.state?.from;
  const target = from && from.startsWith('/citizen') ? from : '/citizen/dashboard';

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!email.trim() || !password) {
      setError('Please enter both your email address and password.');
      return;
    }

    const res = loginCitizen({ email, password });
    if (!res.ok) {
      setError(res.error);
      return;
    }

    showToast(`Welcome back, ${res.user.fullName}.`, 'success');
    navigate(target, { replace: true });
  };

  const fillDemo = () => {
    setEmail(DEMO_CITIZEN_CREDENTIALS.email);
    setPassword(DEMO_CITIZEN_CREDENTIALS.password);
    setError('');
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

      <div className="card overflow-hidden border-t-4 border-t-brand-600">
        <div className="border-b border-line bg-white px-6 py-6 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-lg border border-brand-100 bg-brand-50 text-brand-600">
            <Users className="h-6 w-6" aria-hidden="true" />
          </div>
          <h1 className="mt-4 font-display text-2xl font-bold text-navy-900">Citizen Login</h1>
          <p className="mt-1 text-sm text-ink-secondary">
            Sign in to report issues and track your complaints in Kolkata.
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
            <label htmlFor="citizen-login-email" className="field-label">
              Email Address
            </label>
            <div className="relative">
              <Mail
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
                aria-hidden="true"
              />
              <input
                id="citizen-login-email"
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
            <label htmlFor="citizen-login-password" className="field-label">
              Password
            </label>
            <div className="relative">
              <Lock
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
                aria-hidden="true"
              />
              <input
                id="citizen-login-password"
                name="password"
                type={showPassword ? 'text' : 'password'}
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (error) setError('');
                }}
                placeholder="Enter your password"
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

          <button type="submit" className="btn-primary mt-2 w-full justify-center py-3">
            <LogIn className="h-4 w-4" aria-hidden="true" />
            <span>Sign In as Citizen</span>
          </button>

          {/* Demo Helper Box */}
          <div className="rounded-lg border border-line bg-surface p-3.5 text-xs text-ink-secondary">
            <div className="flex items-start gap-2">
              <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-600" aria-hidden="true" />
              <div className="flex-1 space-y-1">
                <p className="font-semibold text-navy-900">
                  Demo Citizen Account (LocalStorage)
                </p>
                <p className="font-mono text-[11px]">
                  {DEMO_CITIZEN_CREDENTIALS.email} / {DEMO_CITIZEN_CREDENTIALS.password}
                </p>
                <button
                  type="button"
                  onClick={fillDemo}
                  className="font-semibold text-brand-600 hover:underline"
                >
                  Use demo credentials
                </button>
              </div>
            </div>
          </div>

          <p className="pt-2 text-center text-sm text-ink-secondary">
            New to Civic Eye?{' '}
            <Link to="/citizen/register" className="font-semibold text-brand-600 hover:underline">
              Create a citizen account
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
