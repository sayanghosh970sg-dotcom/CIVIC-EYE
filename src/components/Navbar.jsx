import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import {
  Eye,
  Menu,
  X,
  FilePlus2,
  Search,
  Map,
  LayoutDashboard,
  Home,
  LogIn,
  LogOut,
  ShieldCheck,
  User,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, isAuthenticated, isAdmin, isCitizen, logout } = useAuth();
  const { showToast } = useToast();

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const handleLogout = () => {
    logout();
    setMenuOpen(false);
    showToast('Signed out successfully.', 'info');
    navigate('/', { replace: true });
  };

  const navLinks = isAdmin
    ? [
        { to: '/admin/dashboard', label: 'Admin Dashboard', icon: LayoutDashboard },
        { to: '/map', label: 'City Map', icon: Map },
        { to: '/track', label: 'Track', icon: Search },
        { to: '/report', label: 'Report Issue', icon: FilePlus2 },
      ]
    : isCitizen
      ? [
          { to: '/citizen/dashboard', label: 'My Dashboard', icon: LayoutDashboard },
          { to: '/report', label: 'Report Issue', icon: FilePlus2 },
          { to: '/track', label: 'Track', icon: Search },
          { to: '/map', label: 'City Map', icon: Map },
        ]
      : [
          { to: '/', label: 'Portals', icon: Home, end: true },
          { to: '/map', label: 'Kolkata Map', icon: Map },
          { to: '/track', label: 'Track Issue', icon: Search },
        ];

  return (
    <header
      className={`sticky top-0 z-50 border-b border-navy-800 bg-navy-900 text-white transition-shadow duration-200 ${
        scrolled ? 'shadow-elevated' : ''
      }`}
    >
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <div className="mx-auto flex h-[68px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link
          to="/"
          className="group flex shrink-0 items-center gap-2.5 rounded-lg py-1 focus-visible:outline-white"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/20 bg-white/10 text-white transition-colors duration-150 group-hover:bg-white/15">
            <Eye className="h-[18px] w-[18px]" aria-hidden="true" />
          </div>
          <div className="leading-none">
            <span className="block font-display text-[17px] font-bold tracking-tight text-white">
              CIVIC EYE
            </span>
            <span className="mt-0.5 hidden text-[10px] font-medium uppercase tracking-[0.14em] text-navy-200 sm:block">
              Kolkata Civic Prototype
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          <ul className="flex items-center gap-1">
            {navLinks.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    `relative inline-flex items-center gap-1.5 rounded-md px-3.5 py-2 text-sm font-medium transition-colors duration-150 ${
                      isActive
                        ? 'bg-white/12 text-white'
                        : 'text-navy-100/90 hover:bg-white/10 hover:text-white'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <item.icon className="h-4 w-4 shrink-0 opacity-85" aria-hidden="true" />
                      <span>{item.label}</span>
                      {isActive && (
                        <span
                          aria-hidden="true"
                          className="absolute inset-x-3 -bottom-[15px] h-[2px] rounded-full bg-white"
                        />
                      )}
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        {/* Desktop Auth / Actions */}
        <div className="hidden items-center gap-2.5 md:flex">
          {isAuthenticated ? (
            <>
              <span className="hidden items-center gap-1.5 rounded-md border border-white/15 bg-white/10 px-2.5 py-1.5 text-xs font-medium text-navy-100 lg:inline-flex">
                {isAdmin ? (
                  <ShieldCheck className="h-3.5 w-3.5 text-teal-400" aria-hidden="true" />
                ) : (
                  <User className="h-3.5 w-3.5 text-brand-300" aria-hidden="true" />
                )}
                <span className="max-w-[130px] truncate">{user.fullName}</span>
              </span>
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/25 bg-navy-800 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-navy-700"
              >
                <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Logout</span>
              </button>
            </>
          ) : (
            <>
              <Link
                to="/citizen/login"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/25 bg-navy-800/70 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-navy-800"
              >
                <LogIn className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Citizen Login</span>
              </Link>
              <Link
                to="/admin/login"
                className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3.5 py-2 text-xs font-semibold text-navy-900 shadow-soft transition-colors hover:bg-navy-50"
              >
                <ShieldCheck className="h-3.5 w-3.5 text-navy-900" aria-hidden="true" />
                <span>Admin Login</span>
              </Link>
            </>
          )}
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/20 text-white transition-colors hover:bg-white/10 md:hidden"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-primary-menu"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {menuOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile Nav Drawer */}
      {menuOpen && (
        <nav
          id="mobile-primary-menu"
          aria-label="Mobile navigation"
          className="border-t border-navy-800 bg-navy-950 px-4 pb-5 pt-3 md:hidden animate-fade-in"
        >
          <ul className="space-y-1">
            {navLinks.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    `flex min-h-[44px] items-center gap-3 rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? 'border-l-2 border-white bg-white/10 text-white'
                        : 'text-navy-100 hover:bg-white/5 hover:text-white'
                    }`
                  }
                >
                  <item.icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{item.label}</span>
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="mt-4 space-y-2 border-t border-navy-800 pt-4">
            {isAuthenticated ? (
              <>
                <p className="px-2 text-xs text-navy-200">
                  Signed in as <strong className="text-white">{user.fullName}</strong> (
                  {isAdmin ? 'Admin' : 'Citizen'})
                </p>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-white/25 bg-navy-800 px-4 py-2.5 text-sm font-semibold text-white hover:bg-navy-700"
                >
                  <LogOut className="h-4 w-4" aria-hidden="true" />
                  <span>Logout</span>
                </button>
              </>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                <Link
                  to="/citizen/login"
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-white/25 bg-navy-800 px-3 py-2.5 text-xs font-semibold text-white hover:bg-navy-700"
                >
                  <LogIn className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Citizen Login</span>
                </Link>
                <Link
                  to="/admin/login"
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-white px-3 py-2.5 text-xs font-semibold text-navy-900 hover:bg-navy-50"
                >
                  <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Admin Login</span>
                </Link>
              </div>
            )}
          </div>
        </nav>
      )}
    </header>
  );
}
