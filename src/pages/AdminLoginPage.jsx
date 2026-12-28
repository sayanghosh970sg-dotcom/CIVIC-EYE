import { useState } from 'react';
import { Link, Navigate, useNavigate, useSearchParams } from 'react-router-dom';
import {
  ShieldCheck,
  Mail,
  Lock,
  Eye,
  EyeOff,
  LogIn,
  AlertCircle,
  ArrowLeft,
  Info,
} from 'lucide-react';
import { DEMO_ADMIN_CREDENTIALS, useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

export function AdminLoginPage() {
  const { isAuthenticated, isAdmin, isCitizen, loginAdmin, logout } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const showAccessInfo = searchParams.get('mode') === 'access';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  if (isAuthenticated && isAdmin) {
    return <Navigate to="/admin/dashboard" replace />;
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!email.trim() || !password) {
      setError('Please enter both administrator email and password.');
      return;
    }

    const res = loginAdmin({ email, password });
    if (!res.ok) {
      setError(res.error);
      return;
    }

    showToast('Signed in to Civic Eye Admin Operations.', 'success');
    navigate('/admin/dashboard', { replace: true });
  };

  const fillDemo = () => {
    setEmail(DEMO_ADMIN_CREDENTIALS.email);
    setPassword(DEMO_ADMIN_CREDENTIALS.password);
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

      <div className="card overflow-hidden border-t-4 border-t-navy-900">
        <div className="border-b border-navy-800 bg-navy-900 px-6 py-6 text-center text-white">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-lg border border-white/20 bg-white/10 text-white">
            <ShieldCheck className="h-6 w-6" aria-hidden="true" />
          </div>
          <h1 className="mt-4 font-display text-2xl font-bold text-white">Administrator Login</h1>
          <p className="mt-1 text-sm text-navy-200">
            Authorized access for Kolkata civic operations management.
          </p>
        </div>

        <div className="space-y-4 p-6">
          {isAuthenticated && isCitizen && (
            <div
              role="alert"
              className="rounded-lg border border-amber-200 bg-amber-50 p-3.5 text-xs text-amber-900"
            >
              <p className="font-semibold">Currently signed in as a Citizen</p>
              <p className="mt-1">
                Citizen accounts cannot open the Admin Dashboard. Sign out first to switch to an
                administrator session.
              </p>
              <button
                type="button"
                onClick={() => {
                  logout();
                  showToast('Signed out from citizen account.', 'info');
                }}
                className="mt-2 font-semibold text-navy-900 underline"
              >
                Sign out now
              </button>
            </div>
          )}

          {showAccessInfo && (
            <div className="rounded-lg border border-brand-200 bg-brand-50 p-3.5 text-xs text-ink">
              <p className="font-semibold text-navy-900">Administrator Account Provisioning</p>
              <p className="mt-1 leading-relaxed text-ink-secondary">
                Self-registration is intentionally disabled for administrators. In this hackathon
                prototype, admin credentials are stored separately from citizen accounts in
                LocalStorage. Use the demo credentials below to explore the Admin Dashboard.
              </p>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="space-y-4">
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
              <label htmlFor="admin-login-email" className="field-label">
                Admin Email
              </label>
              <div className="relative">
                <Mail
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
                  aria-hidden="true"
                />
                <input
                  id="admin-login-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder="admin@civiceye.demo"
                  className="field-input pl-10"
                />
              </div>
            </div>

            <div>
              <label htmlFor="admin-login-password" className="field-label">
                Password
              </label>
              <div className="relative">
                <Lock
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
                  aria-hidden="true"
                />
                <input
                  id="admin-login-password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder="Enter admin password"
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

            <button
              type="submit"
              disabled={isAuthenticated && isCitizen}
              className="btn-primary mt-2 w-full justify-center py-3"
            >
              <LogIn className="h-4 w-4" aria-hidden="true" />
              <span>Sign In to Admin Dashboard</span>
            </button>
          </form>

          {/* Demo Admin Credentials Box */}
          <div className="rounded-lg border border-line bg-surface p-3.5 text-xs text-ink-secondary">
            <div className="flex items-start gap-2">
              <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-navy-900" aria-hidden="true" />
              <div className="flex-1 space-y-1">
                <p className="font-semibold text-navy-900">
                  Demo Admin Credentials (Not Production Security)
                </p>
                <p className="font-mono text-[11px]">
                  {DEMO_ADMIN_CREDENTIALS.email} / {DEMO_ADMIN_CREDENTIALS.password}
                </p>
                <button
                  type="button"
                  onClick={fillDemo}
                  className="font-semibold text-brand-600 hover:underline"
                >
                  Fill demo admin credentials
                </button>
              </div>
            </div>
          </div>

          <p className="pt-1 text-center text-sm text-ink-secondary">
            Looking to report a civic issue?{' '}
            <Link to="/citizen/login" className="font-semibold text-brand-600 hover:underline">
              Go to Citizen Portal
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
