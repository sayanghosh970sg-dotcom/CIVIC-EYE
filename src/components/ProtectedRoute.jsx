import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { ShieldAlert, ArrowLeft, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

export function ProtectedRoute({ allowedRole, children }) {
  const { user, isAuthenticated, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const { showToast } = useToast();

  // Unauthenticated users are redirected to the appropriate login portal
  if (!isAuthenticated) {
    const loginPath = allowedRole === 'admin' ? '/admin/login' : '/citizen/login';
    return <Navigate to={loginPath} replace state={{ from: location.pathname }} />;
  }

  // Wrong role — explicitly prevent citizens from accessing admin routes (and vice versa)
  if (allowedRole && user.role !== allowedRole) {
    const handleSwitch = () => {
      logout();
      showToast('Signed out. Please sign in with the appropriate portal.', 'info');
      navigate(allowedRole === 'admin' ? '/admin/login' : '/citizen/login', { replace: true });
    };

    return (
      <div className="mx-auto max-w-xl px-4 py-20 sm:px-6">
        <div className="card p-8 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-lg border border-red-200 bg-red-50 text-red-700">
            <ShieldAlert className="h-6 w-6" aria-hidden="true" />
          </div>
          <p className="mt-5 text-xs font-semibold uppercase tracking-widest text-red-700">
            Access Restricted
          </p>
          <h1 className="mt-2 font-display text-2xl font-bold text-navy-900">
            {allowedRole === 'admin' ? 'Administrator Access Required' : 'Citizen Portal Only'}
          </h1>
          <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
            You are currently signed in as{' '}
            <strong className="text-navy-900">
              {user.fullName} ({user.role === 'admin' ? 'Administrator' : 'Citizen'})
            </strong>
            .{' '}
            {allowedRole === 'admin'
              ? 'Citizen accounts cannot access the Administrative Dashboard or operational controls.'
              : 'Administrator accounts use the Admin Dashboard instead of the Citizen Dashboard.'}
          </p>
          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              to={user.role === 'admin' ? '/admin/dashboard' : '/citizen/dashboard'}
              className="btn-primary"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>
                Go to {user.role === 'admin' ? 'Admin Dashboard' : 'Citizen Dashboard'}
              </span>
            </Link>
            <button type="button" onClick={handleSwitch} className="btn-secondary">
              <LogOut className="h-4 w-4" aria-hidden="true" />
              <span>
                Sign in as {allowedRole === 'admin' ? 'Admin' : 'Citizen'}
              </span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return children;
}
