import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Camera,
  FileCheck2,
  MapPin,
  ShieldCheck,
  Clock,
  Eye,
  LayoutDashboard,
  CheckCircle2,
  AlertCircle,
  Wrench,
  Layers,
  Activity,
  Radar,
} from 'lucide-react';
import { useComplaints } from '../context/ComplaintsContext';
import { CATEGORIES, CITY_NAME } from '../data/constants';
import { formatRelativeTime } from '../utils/format';
import { CategoryIcon } from '../components/CategoryIcon';
import { StatusBadge } from '../components/StatusBadge';

const HOW_IT_WORKS = [
  {
    step: '01',
    title: 'Spot & Document',
    description:
      'Capture a photo of a pothole, overflowing waste bin, broken streetlight, or water leak right where it occurs.',
    icon: Camera,
  },
  {
    step: '02',
    title: 'Pin Exact Location',
    description:
      'Select a Kolkata landmark or place a pin on the OpenStreetMap layer so teams know the precise site.',
    icon: MapPin,
  },
  {
    step: '03',
    title: 'Receive Tracking ID',
    description:
      'Get a unique reference ID instantly upon submission to review status updates anytime.',
    icon: FileCheck2,
  },
  {
    step: '04',
    title: 'Track to Resolution',
    description:
      'Monitor progress across Pending, In Progress, and Resolved states with timestamped notes.',
    icon: ShieldCheck,
  },
];

const WHY_CHOOSE = [
  {
    title: 'Transparent Progress Trails',
    description:
      'Every submission generates a searchable tracking ID and full activity timeline so citizens can follow progress clearly.',
    icon: Activity,
  },
  {
    title: 'Geo-Tagged City Visibility',
    description:
      'OpenStreetMap markers across Kolkata neighborhoods highlight open, active, and resolved issues at a glance.',
    icon: Radar,
  },
  {
    title: 'Structured Department Routing',
    description:
      'Administrative controls support assigning complaints to Public Works, Sanitation, Lighting, Water, or Emergency units.',
    icon: Layers,
  },
  {
    title: 'Responsive Across Devices',
    description:
      'Designed cleanly for quick reporting on mobile phones and comprehensive oversight on desktop displays.',
    icon: Clock,
  },
];

export function HomePage() {
  const { complaints, stats } = useComplaints();
  const recentReports = complaints.slice(0, 3);

  return (
    <div className="bg-surface">
      {/* HERO SECTION */}
      <section className="relative border-b border-navy-800 bg-navy-900 text-white">
        <div
          className="bg-subtle-grid pointer-events-none absolute inset-0"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            {/* Left Copy */}
            <div className="lg:col-span-7 animate-fade-up">
              <div className="inline-flex items-center gap-2 rounded-md border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium text-navy-100">
                <MapPin className="h-3.5 w-3.5 text-brand-300" aria-hidden="true" />
                <span>{CITY_NAME} &middot; Civic-Tech Hackathon Prototype</span>
              </div>

              <h1 className="mt-6 font-display text-4xl font-bold leading-[1.12] tracking-tight text-white sm:text-5xl">
                Your City. Your Voice. Your Impact.
              </h1>

              <p className="mt-4 font-display text-lg font-medium text-navy-100 sm:text-xl">
                &ldquo;Every Citizen Becomes a Problem Solver.&rdquo;
              </p>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-navy-200">
                Report potholes, garbage overflow, broken streetlights, water leakage, and damaged
                roads across Kolkata. Track every complaint from submission to closure through one
                transparent civic portal.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link
                  to="/report"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-semibold text-navy-900 shadow-soft transition-colors duration-150 hover:bg-navy-50"
                >
                  <span>Report an Issue</span>
                  <ArrowRight className="h-4 w-4 text-brand-600" aria-hidden="true" />
                </Link>
                <Link
                  to="/admin"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/25 bg-navy-800/70 px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-navy-800"
                >
                  <LayoutDashboard className="h-4 w-4 text-navy-200" aria-hidden="true" />
                  <span>Explore Dashboard</span>
                </Link>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-navy-200">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-teal-400" aria-hidden="true" />
                  Unique Tracking IDs
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-4 w-4 text-brand-300" aria-hidden="true" />
                  Kolkata OpenStreetMap
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Eye className="h-4 w-4 text-navy-200" aria-hidden="true" />
                  Local Browser Demo Data
                </span>
              </div>
            </div>

            {/* Right Institutional Snapshot Panel */}
            <div className="lg:col-span-5">
              <div className="rounded-xl border border-white/15 bg-white p-6 text-ink shadow-elevated">
                <div className="flex items-center justify-between border-b border-line pb-4">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-navy-900 text-white">
                      <Eye className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-navy-900">Kolkata Civic Snapshot</p>
                      <p className="text-[11px] text-ink-secondary">
                        Simulated LocalStorage dataset
                      </p>
                    </div>
                  </div>
                  <Link
                    to="/map"
                    className="rounded-md border border-line-strong px-2.5 py-1 text-xs font-semibold text-brand-600 transition-colors hover:bg-brand-50"
                  >
                    Open Map
                  </Link>
                </div>

                <div className="mt-4 grid grid-cols-3 gap-3">
                  <div className="rounded-lg border border-line bg-surface p-3 text-center">
                    <p className="font-display text-2xl font-bold text-amber-800">
                      {stats.pending}
                    </p>
                    <p className="mt-0.5 text-[11px] font-medium text-ink-secondary">Pending</p>
                  </div>
                  <div className="rounded-lg border border-line bg-surface p-3 text-center">
                    <p className="font-display text-2xl font-bold text-brand-600">
                      {stats.inProgress}
                    </p>
                    <p className="mt-0.5 text-[11px] font-medium text-ink-secondary">In Progress</p>
                  </div>
                  <div className="rounded-lg border border-teal-200 bg-teal-50/70 p-3 text-center">
                    <p className="font-display text-2xl font-bold text-teal-600">
                      {stats.resolved}
                    </p>
                    <p className="mt-0.5 text-[11px] font-medium text-teal-700">Resolved</p>
                  </div>
                </div>

                <div className="mt-4">
                  <div className="mb-1.5 flex items-center justify-between text-xs">
                    <span className="font-medium text-ink-secondary">Demo Resolution Rate</span>
                    <span className="font-mono font-semibold text-teal-700">
                      {stats.resolutionRate}%
                    </span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-surface-muted">
                    <div
                      className="h-full rounded-full bg-teal-600 transition-all duration-500"
                      style={{ width: `${stats.resolutionRate}%` }}
                    />
                  </div>
                </div>

                <div className="mt-5 divide-y divide-line border-t border-line">
                  {recentReports.map((item) => (
                    <Link
                      key={item.id}
                      to={`/track/${item.id}`}
                      className="group flex items-center gap-3 py-3 transition-colors hover:bg-surface/80"
                    >
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-line bg-surface text-navy-900">
                        <CategoryIcon category={item.category} className="h-4 w-4" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-xs font-semibold text-navy-900 group-hover:text-brand-600">
                          {item.title}
                        </p>
                        <p className="mt-0.5 flex items-center gap-2 text-[11px] text-ink-secondary">
                          <span className="font-mono font-medium text-brand-700">{item.id}</span>
                          <span>&middot;</span>
                          <span>{formatRelativeTime(item.createdAt)}</span>
                        </p>
                      </div>
                      <span
                        className={`h-2 w-2 shrink-0 rounded-full ${
                          item.status === 'Resolved'
                            ? 'bg-teal-600'
                            : item.status === 'In Progress'
                              ? 'bg-brand-600'
                              : 'bg-amber-600'
                        }`}
                        title={item.status}
                      />
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CIVIC ISSUE STATISTICS */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8" aria-label="Civic issue statistics">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="card border-t-2 border-t-navy-900 p-5">
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold uppercase tracking-wider text-ink-secondary">
                Total Reported
              </p>
              <AlertCircle className="h-4 w-4 text-navy-900" aria-hidden="true" />
            </div>
            <p className="mt-2 font-display text-3xl font-bold text-navy-900">{stats.total}</p>
            <p className="mt-1 text-xs text-ink-secondary">Kolkata demo &amp; submitted reports</p>
          </div>

          <div className="card border-t-2 border-t-amber-600 p-5">
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold uppercase tracking-wider text-ink-secondary">
                Pending Review
              </p>
              <Clock className="h-4 w-4 text-amber-700" aria-hidden="true" />
            </div>
            <p className="mt-2 font-display text-3xl font-bold text-amber-800">{stats.pending}</p>
            <p className="mt-1 text-xs text-ink-secondary">Awaiting department action</p>
          </div>

          <div className="card border-t-2 border-t-brand-600 p-5">
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold uppercase tracking-wider text-ink-secondary">
                In Progress
              </p>
              <Wrench className="h-4 w-4 text-brand-600" aria-hidden="true" />
            </div>
            <p className="mt-2 font-display text-3xl font-bold text-brand-600">
              {stats.inProgress}
            </p>
            <p className="mt-1 text-xs text-ink-secondary">Assigned to demo units</p>
          </div>

          <div className="card border-t-2 border-t-teal-600 p-5">
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold uppercase tracking-wider text-ink-secondary">
                Resolved
              </p>
              <CheckCircle2 className="h-4 w-4 text-teal-600" aria-hidden="true" />
            </div>
            <p className="mt-2 font-display text-3xl font-bold text-teal-600">{stats.resolved}</p>
            <p className="mt-1 text-xs text-ink-secondary">
              {stats.resolutionRate}% demo resolution rate
            </p>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="mx-auto max-w-7xl px-4 pb-20 pt-8 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-600">
            Workflow
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-navy-900">
            How Civic Eye Works
          </h2>
          <p className="mt-2.5 text-sm text-ink-secondary sm:text-base">
            A disciplined four-step reporting lifecycle designed for clarity and accountability.
          </p>
        </div>

        <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {HOW_IT_WORKS.map((item) => (
            <li key={item.step} className="card card-hover p-6">
              <div className="flex items-center justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-surface text-navy-900">
                  <item.icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <span className="font-mono text-sm font-semibold text-ink-muted">{item.step}</span>
              </div>
              <h3 className="mt-5 font-display text-base font-bold text-navy-900">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-secondary">{item.description}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* CATEGORIES */}
      <section className="border-y border-line bg-white">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-600">
                Issue Categories
              </p>
              <h2 className="mt-1.5 font-display text-3xl font-bold tracking-tight text-navy-900">
                What Can You Report?
              </h2>
            </div>
            <Link to="/report" className="btn-secondary">
              <span>Submit a Report</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {CATEGORIES.map((cat) => {
              const count = stats.byCategory.find((c) => c.id === cat.id)?.count ?? 0;
              return (
                <Link
                  key={cat.id}
                  to={`/report?category=${encodeURIComponent(cat.id)}`}
                  className="card card-hover group flex flex-col justify-between bg-surface/40 p-6 transition-colors hover:bg-white"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-navy-900 text-white transition-colors group-hover:bg-brand-600">
                        <CategoryIcon category={cat.id} className="h-5 w-5" />
                      </div>
                      <span className="rounded-md border border-line bg-white px-2.5 py-0.5 font-mono text-xs font-medium text-ink-secondary">
                        {count} {count === 1 ? 'report' : 'reports'}
                      </span>
                    </div>
                    <h3 className="mt-4 font-display text-base font-bold text-navy-900 group-hover:text-brand-600">
                      {cat.label}
                    </h3>
                    <p className="mt-1.5 text-sm text-ink-secondary">{cat.description}</p>
                  </div>
                  <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-brand-600">
                    <span>Report {cat.shortLabel}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE CIVIC EYE */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-600">
              Platform Principles
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-navy-900">
              Why Choose Civic Eye
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-secondary sm:text-base">
              Built with clarity, restraint, and operational focus — bringing a clean, trustworthy
              digital standard to neighborhood issue reporting in Kolkata.
            </p>

            <div className="card mt-7 p-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-ink-secondary">
                Sample Kolkata Tracking IDs
              </p>
              <div className="mt-3 flex flex-col gap-2">
                {complaints.slice(0, 3).map((c) => (
                  <Link
                    key={c.id}
                    to={`/track/${c.id}`}
                    className="flex items-center justify-between gap-2 rounded-lg border border-line bg-surface px-3 py-2 text-xs transition-colors hover:border-brand-300 hover:bg-brand-50/50"
                  >
                    <span className="truncate font-mono font-semibold text-navy-900">{c.id}</span>
                    <StatusBadge status={c.status} />
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
            {WHY_CHOOSE.map((feature) => (
              <div key={feature.title} className="card card-hover p-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-brand-100 bg-brand-50 text-brand-600">
                  <feature.icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-display text-base font-bold text-navy-900">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="rounded-xl border border-navy-800 bg-navy-900 px-6 py-12 text-center text-white sm:px-12">
          <div className="mx-auto max-w-2xl">
            <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Spot a Civic Issue in Your Neighborhood?
            </h2>
            <p className="mt-3 text-sm text-navy-200 sm:text-base">
              Submit a report with location details across Salt Lake, New Town, Park Street, Howrah
              Bridge, Esplanade, or Garia — and track it immediately.
            </p>
            <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                to="/report"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-semibold text-navy-900 transition-colors hover:bg-navy-50"
              >
                <span>Report an Issue</span>
                <ArrowRight className="h-4 w-4 text-brand-600" aria-hidden="true" />
              </Link>
              <Link
                to="/map"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/25 bg-navy-800/70 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-navy-800"
              >
                <MapPin className="h-4 w-4 text-navy-200" aria-hidden="true" />
                <span>View Kolkata Map</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
