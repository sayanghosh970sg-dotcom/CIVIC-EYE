import { Link } from 'react-router-dom';
import {
  Eye,
  Users,
  ShieldCheck,
  ArrowRight,
  LogIn,
  UserPlus,
  MapPin,
  Search,
  Info,
  CheckCircle2,
  Clock,
  Wrench,
  FileText,
  Lock,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useComplaints } from '../context/ComplaintsContext';
import { CITY_NAME } from '../data/constants';

export function WelcomePage() {
  const { user, isAuthenticated } = useAuth();
  const { stats } = useComplaints();

  return (
    <div className="bg-surface">
      {/* Hero / Portal Selection Header */}
      <section className="relative border-b border-navy-800 bg-navy-900 text-white">
        <div
          className="bg-subtle-grid pointer-events-none absolute inset-0"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-6xl px-4 pb-20 pt-14 text-center sm:px-6 lg:px-8 lg:pb-24 lg:pt-16">
          {/* Logo Mark */}
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-white">
            <Eye className="h-7 w-7" aria-hidden="true" />
          </div>

          <h1 className="mt-5 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
            CIVIC EYE
          </h1>

          <p className="mt-3 font-display text-lg font-medium text-navy-100 sm:text-xl">
            &ldquo;Every Citizen Becomes a Problem Solver.&rdquo;
          </p>

          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-navy-200 sm:text-base">
            Welcome to the Kolkata civic issue reporting and operations platform. Select your
            portal below to sign in, register as a citizen, or manage neighborhood reports.
          </p>

          {isAuthenticated && (
            <div className="mx-auto mt-6 inline-flex flex-wrap items-center justify-center gap-3 rounded-lg border border-teal-400/40 bg-teal-600/20 px-4 py-2.5 text-sm text-white">
              <span>
                Signed in as <strong>{user.fullName}</strong> ({user.role === 'admin' ? 'Admin' : 'Citizen'})
              </span>
              <Link
                to={user.role === 'admin' ? '/admin/dashboard' : '/citizen/dashboard'}
                className="inline-flex items-center gap-1 rounded-md bg-white px-3 py-1 text-xs font-semibold text-navy-900 transition-colors hover:bg-navy-50"
              >
                <span>Open Dashboard</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          )}

          {/* Demo Auth Notice */}
          <div className="mx-auto mt-6 inline-flex items-center gap-2 rounded-md border border-white/15 bg-navy-950/60 px-3.5 py-1.5 text-xs text-navy-100">
            <Info className="h-3.5 w-3.5 shrink-0 text-brand-300" aria-hidden="true" />
            <span>
              Demo authentication using browser LocalStorage &middot; Not production-grade security
            </span>
          </div>
        </div>
      </section>

      {/* Two Separate Portal Cards */}
      <section
        aria-label="Portal selection"
        className="relative z-10 mx-auto -mt-12 max-w-5xl px-4 sm:px-6 lg:px-8"
      >
        <div className="grid gap-6 md:grid-cols-2">
          {/* A. Citizen Portal */}
          <article className="card flex flex-col justify-between border-t-4 border-t-brand-600 p-7 shadow-elevated sm:p-8">
            <div>
              <div className="flex items-start justify-between gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg border border-brand-100 bg-brand-50 text-brand-600">
                  <Users className="h-6 w-6" aria-hidden="true" />
                </div>
                <span className="rounded-md border border-brand-200 bg-brand-50 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-brand-700">
                  Public Access
                </span>
              </div>

              <h2 className="mt-5 font-display text-2xl font-bold text-navy-900">
                Citizen Portal
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                Report local civic issues with photos and map pins, track your submitted complaints
                by ID, and review your complete reporting history.
              </p>

              <ul className="mt-5 space-y-2.5 text-sm text-ink">
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-teal-600" aria-hidden="true" />
                  <span>Report potholes, garbage, lights &amp; water leaks</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-teal-600" aria-hidden="true" />
                  <span>Generate tracking IDs &amp; view timelines</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-teal-600" aria-hidden="true" />
                  <span>Manage personal profile &amp; complaint history</span>
                </li>
              </ul>
            </div>

            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              <Link to="/citizen/login" className="btn-primary justify-center">
                <LogIn className="h-4 w-4" aria-hidden="true" />
                <span>Citizen Login</span>
              </Link>
              <Link to="/citizen/register" className="btn-secondary justify-center">
                <UserPlus className="h-4 w-4" aria-hidden="true" />
                <span>Register</span>
              </Link>
            </div>
          </article>

          {/* B. Admin Portal */}
          <article className="card flex flex-col justify-between border-t-4 border-t-navy-900 p-7 shadow-elevated sm:p-8">
            <div>
              <div className="flex items-start justify-between gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg border border-navy-100 bg-navy-50 text-navy-900">
                  <ShieldCheck className="h-6 w-6" aria-hidden="true" />
                </div>
                <span className="rounded-md border border-navy-200 bg-navy-50 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-navy-900">
                  Authorized Only
                </span>
              </div>

              <h2 className="mt-5 font-display text-2xl font-bold text-navy-900">
                Admin Portal
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                Dedicated operations dashboard for reviewing incoming reports, analyzing category
                metrics, assigning departments, and updating statuses.
              </p>

              <ul className="mt-5 space-y-2.5 text-sm text-ink">
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-teal-600" aria-hidden="true" />
                  <span>Overview KPIs, charts &amp; CSV export</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-teal-600" aria-hidden="true" />
                  <span>Department assignment &amp; status updates</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Lock className="h-4 w-4 shrink-0 text-navy-900" aria-hidden="true" />
                  <span>Protected role-based access (separate store)</span>
                </li>
              </ul>
            </div>

            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              <Link to="/admin/login" className="btn-primary justify-center">
                <LogIn className="h-4 w-4" aria-hidden="true" />
                <span>Admin Login</span>
              </Link>
              <Link to="/admin/login?mode=access" className="btn-secondary justify-center">
                <Info className="h-4 w-4" aria-hidden="true" />
                <span>Admin Access Info</span>
              </Link>
            </div>
          </article>
        </div>
      </section>

      {/* Public Quick Exploration Strip */}
      <section className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="card p-6 sm:p-8">
          <div className="flex flex-col items-start justify-between gap-4 border-b border-line pb-5 sm:flex-row sm:items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-brand-600">
                Public Overview &middot; {CITY_NAME}
              </p>
              <h2 className="mt-1 font-display text-xl font-bold text-navy-900">
                Explore City Reports Without Signing In
              </h2>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <Link to="/map" className="btn-secondary px-4 py-2 text-xs">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Kolkata Map</span>
              </Link>
              <Link to="/track" className="btn-secondary px-4 py-2 text-xs">
                <Search className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Track by ID</span>
              </Link>
            </div>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-4">
            <div className="rounded-lg border border-line bg-surface p-4">
              <div className="flex items-center justify-between text-ink-secondary">
                <span className="text-[11px] font-semibold uppercase tracking-wider">Total</span>
                <FileText className="h-4 w-4 text-navy-900" aria-hidden="true" />
              </div>
              <p className="mt-2 font-display text-2xl font-bold text-navy-900">{stats.total}</p>
            </div>
            <div className="rounded-lg border border-line bg-surface p-4">
              <div className="flex items-center justify-between text-ink-secondary">
                <span className="text-[11px] font-semibold uppercase tracking-wider">Pending</span>
                <Clock className="h-4 w-4 text-amber-700" aria-hidden="true" />
              </div>
              <p className="mt-2 font-display text-2xl font-bold text-amber-800">{stats.pending}</p>
            </div>
            <div className="rounded-lg border border-line bg-surface p-4">
              <div className="flex items-center justify-between text-ink-secondary">
                <span className="text-[11px] font-semibold uppercase tracking-wider">
                  In Progress
                </span>
                <Wrench className="h-4 w-4 text-brand-600" aria-hidden="true" />
              </div>
              <p className="mt-2 font-display text-2xl font-bold text-brand-600">
                {stats.inProgress}
              </p>
            </div>
            <div className="rounded-lg border border-teal-200 bg-teal-50/70 p-4">
              <div className="flex items-center justify-between text-teal-700">
                <span className="text-[11px] font-semibold uppercase tracking-wider">Resolved</span>
                <CheckCircle2 className="h-4 w-4 text-teal-600" aria-hidden="true" />
              </div>
              <p className="mt-2 font-display text-2xl font-bold text-teal-600">
                {stats.resolved}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
