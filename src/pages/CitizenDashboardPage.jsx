import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  FilePlus2,
  Search,
  History,
  User,
  MapPin,
  LogOut,
  CheckCircle2,
  Clock,
  Wrench,
  FileText,
  ExternalLink,
  AlertCircle,
  Save,
  Info,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useComplaints } from '../context/ComplaintsContext';
import { useToast } from '../context/ToastContext';
import { formatDate, formatDateTime } from '../utils/format';
import { StatCard } from '../components/StatCard';
import { StatusBadge, PriorityBadge } from '../components/StatusBadge';
import { CategoryIcon } from '../components/CategoryIcon';
import { ComplaintTimeline } from '../components/ComplaintTimeline';

export function CitizenDashboardPage() {
  const { user, updateCitizenProfile, logout } = useAuth();
  const { complaints, getComplaintById } = useComplaints();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState('history'); // 'history' | 'track' | 'profile'
  const [trackInput, setTrackInput] = useState('');
  const [trackedResult, setTrackedResult] = useState(null);
  const [trackError, setTrackError] = useState('');

  const [profileName, setProfileName] = useState(user?.fullName || '');
  const [profileMsg, setProfileMsg] = useState('');
  const [profileError, setProfileError] = useState('');

  // Complaints belonging to this signed-in citizen (matched by email)
  const myComplaints = useMemo(() => {
    const email = (user?.email || '').trim().toLowerCase();
    return complaints
      .filter((c) => (c.reporterEmail || '').trim().toLowerCase() === email)
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }, [complaints, user]);

  const myStats = useMemo(() => {
    const total = myComplaints.length;
    const pending = myComplaints.filter((c) => c.status === 'Pending').length;
    const inProgress = myComplaints.filter((c) => c.status === 'In Progress').length;
    const resolved = myComplaints.filter((c) => c.status === 'Resolved').length;
    return { total, pending, inProgress, resolved };
  }, [myComplaints]);

  const handleTrackSubmit = (e) => {
    e.preventDefault();
    setTrackError('');
    const id = trackInput.trim().toUpperCase();
    if (!id) {
      setTrackError('Enter a tracking ID to look up its status.');
      return;
    }
    const found = getComplaintById(id);
    if (!found) {
      setTrackedResult(null);
      setTrackError(`No complaint found with ID "${id}". Check your history or try a sample ID.`);
      return;
    }
    setTrackedResult(found);
  };

  const handleProfileSave = (e) => {
    e.preventDefault();
    setProfileMsg('');
    setProfileError('');
    const res = updateCitizenProfile({ fullName: profileName });
    if (!res.ok) {
      setProfileError(res.error);
      return;
    }
    setProfileMsg('Profile updated in browser LocalStorage.');
    showToast('Citizen profile updated.', 'success');
  };

  const handleLogout = () => {
    logout();
    showToast('You have been signed out.', 'info');
    navigate('/', { replace: true });
  };

  const tabs = [
    { id: 'history', label: 'Complaint History', icon: History, count: myComplaints.length },
    { id: 'track', label: 'Track My Complaints', icon: Search },
    { id: 'profile', label: 'My Profile', icon: User },
  ];

  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-600">
            Citizen Portal &middot; Kolkata
          </p>
          <h1 className="mt-1.5 font-display text-3xl font-bold tracking-tight text-navy-900">
            Welcome, {user?.fullName}
          </h1>
          <p className="mt-1 text-sm text-ink-secondary">
            Report civic issues, track your complaint timelines, and manage your citizen profile.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Link to="/report" className="btn-primary px-4 py-2.5 text-xs">
            <FilePlus2 className="h-4 w-4" aria-hidden="true" />
            <span>Report an Issue</span>
          </Link>
          <Link to="/map" className="btn-secondary px-4 py-2.5 text-xs">
            <MapPin className="h-4 w-4" aria-hidden="true" />
            <span>Kolkata Map</span>
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="btn-secondary px-4 py-2.5 text-xs"
          >
            <LogOut className="h-4 w-4" aria-hidden="true" />
            <span>Logout</span>
          </button>
        </div>
      </div>

      {/* Personal Summary KPIs */}
      <section aria-label="My complaint summary" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="My Total Reports"
          value={myStats.total}
          icon={FileText}
          subtitle="Linked to your email"
          tone="navy"
        />
        <StatCard
          label="Pending"
          value={myStats.pending}
          icon={Clock}
          subtitle="Awaiting triage"
          tone="amber"
        />
        <StatCard
          label="In Progress"
          value={myStats.inProgress}
          icon={Wrench}
          subtitle="Under active review"
          tone="blue"
        />
        <StatCard
          label="Resolved"
          value={myStats.resolved}
          icon={CheckCircle2}
          subtitle="Completed & closed"
          tone="teal"
        />
      </section>

      {/* Tabs Navigation */}
      <div className="card overflow-hidden">
        <div
          role="tablist"
          aria-label="Citizen dashboard sections"
          className="flex flex-wrap border-b border-line bg-surface px-2 pt-2 sm:px-4"
        >
          {tabs.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 border-b-2 px-4 py-3 text-sm font-semibold transition-colors ${
                  active
                    ? 'border-navy-900 bg-white text-navy-900'
                    : 'border-transparent text-ink-secondary hover:text-navy-900'
                }`}
              >
                <tab.icon className="h-4 w-4" aria-hidden="true" />
                <span>{tab.label}</span>
                {typeof tab.count === 'number' && (
                  <span className="rounded bg-surface-muted px-2 py-0.5 font-mono text-[11px] font-semibold text-navy-900">
                    {tab.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Tab 1: Complaint History */}
        {activeTab === 'history' && (
          <div role="tabpanel" className="p-6">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-lg font-bold text-navy-900">Complaint History</h2>
                <p className="text-xs text-ink-secondary">
                  Reports submitted using <span className="font-mono">{user?.email}</span>
                </p>
              </div>
              <Link to="/report" className="btn-blue px-4 py-2 text-xs">
                <FilePlus2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>New Complaint</span>
              </Link>
            </div>

            {myComplaints.length === 0 ? (
              <div className="rounded-lg border border-dashed border-line-strong bg-surface p-10 text-center">
                <FileText className="mx-auto h-8 w-8 text-ink-muted" aria-hidden="true" />
                <h3 className="mt-3 font-display text-base font-bold text-navy-900">
                  No complaints submitted yet
                </h3>
                <p className="mx-auto mt-1 max-w-md text-sm text-ink-secondary">
                  Reports you submit while signed in will appear here automatically so you can
                  monitor every update.
                </p>
                <Link to="/report" className="btn-primary mt-5">
                  <FilePlus2 className="h-4 w-4" aria-hidden="true" />
                  <span>Report Your First Issue</span>
                </Link>
              </div>
            ) : (
              <div className="space-y-3">
                {myComplaints.map((item) => (
                  <article
                    key={item.id}
                    className="flex flex-col justify-between gap-4 rounded-lg border border-line bg-white p-4 transition-colors hover:border-line-strong hover:bg-surface sm:flex-row sm:items-center"
                  >
                    <div className="min-w-0 space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-xs font-semibold text-brand-700">
                          {item.id}
                        </span>
                        <StatusBadge status={item.status} />
                        <PriorityBadge priority={item.priority} />
                      </div>
                      <h3 className="text-sm font-bold text-navy-900">{item.title}</h3>
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-ink-secondary">
                        <span className="inline-flex items-center gap-1">
                          <CategoryIcon category={item.category} className="h-3.5 w-3.5 text-brand-600" />
                          {item.category}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                          {item.location}
                        </span>
                        <span>Submitted {formatDate(item.createdAt)}</span>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-2">
                      <Link
                        to={`/track/${item.id}`}
                        className="btn-secondary px-3.5 py-2 text-xs"
                      >
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Track</span>
                      </Link>
                      <Link
                        to={`/map?id=${item.id}`}
                        className="btn-secondary px-3.5 py-2 text-xs"
                      >
                        <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Map</span>
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Tab 2: Track My Complaints */}
        {activeTab === 'track' && (
          <div role="tabpanel" className="space-y-6 p-6">
            <div>
              <h2 className="font-display text-lg font-bold text-navy-900">
                Track My Complaints
              </h2>
              <p className="text-xs text-ink-secondary">
                Enter any tracking ID to inspect live status and timeline right here.
              </p>
            </div>

            <form onSubmit={handleTrackSubmit} className="flex flex-col gap-2.5 sm:flex-row">
              <label htmlFor="citizen-track-input" className="visually-hidden">
                Tracking ID
              </label>
              <div className="relative flex-1">
                <Search
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
                  aria-hidden="true"
                />
                <input
                  id="citizen-track-input"
                  type="search"
                  value={trackInput}
                  onChange={(e) => {
                    setTrackInput(e.target.value);
                    if (trackError) setTrackError('');
                  }}
                  placeholder="Enter ID, e.g. CE-2026-4821"
                  className="field-input pl-10 font-mono text-sm"
                />
              </div>
              <button type="submit" className="btn-primary justify-center px-6">
                Lookup Status
              </button>
            </form>

            {myComplaints.length > 0 && (
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="text-ink-secondary">My IDs:</span>
                {myComplaints.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => {
                      setTrackInput(c.id);
                      setTrackError('');
                      setTrackedResult(c);
                    }}
                    className="rounded-md border border-line bg-surface px-2.5 py-1 font-mono font-semibold text-brand-700 hover:border-brand-600 hover:bg-brand-50"
                  >
                    {c.id}
                  </button>
                ))}
              </div>
            )}

            {trackError && (
              <div
                role="alert"
                className="flex items-start gap-2.5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{trackError}</span>
              </div>
            )}

            {trackedResult && (
              <div className="space-y-5 rounded-lg border border-line bg-surface p-5">
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-line pb-4">
                  <div>
                    <span className="font-mono text-xs font-semibold text-brand-700">
                      {trackedResult.id}
                    </span>
                    <h3 className="mt-1 font-display text-lg font-bold text-navy-900">
                      {trackedResult.title}
                    </h3>
                    <p className="mt-0.5 text-xs text-ink-secondary">{trackedResult.location}</p>
                  </div>
                  <StatusBadge status={trackedResult.status} size="lg" />
                </div>
                <ComplaintTimeline complaint={trackedResult} />
              </div>
            )}
          </div>
        )}

        {/* Tab 3: My Profile */}
        {activeTab === 'profile' && (
          <div role="tabpanel" className="grid gap-6 p-6 lg:grid-cols-12">
            <form onSubmit={handleProfileSave} className="space-y-4 lg:col-span-7">
              <div>
                <h2 className="font-display text-lg font-bold text-navy-900">My Profile</h2>
                <p className="text-xs text-ink-secondary">
                  Update your citizen display name stored locally for this demo session.
                </p>
              </div>

              {profileError && (
                <div
                  role="alert"
                  className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-800"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{profileError}</span>
                </div>
              )}

              {profileMsg && (
                <div
                  role="status"
                  className="flex items-center gap-2 rounded-lg border border-teal-200 bg-teal-50 px-3.5 py-2.5 text-sm text-teal-700"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{profileMsg}</span>
                </div>
              )}

              <div>
                <label htmlFor="profile-fullname" className="field-label">
                  Full Name
                </label>
                <input
                  id="profile-fullname"
                  type="text"
                  required
                  value={profileName}
                  onChange={(e) => {
                    setProfileName(e.target.value);
                    setProfileMsg('');
                    setProfileError('');
                  }}
                  className="field-input"
                />
              </div>

              <div>
                <label htmlFor="profile-email" className="field-label">
                  Registered Email
                </label>
                <input
                  id="profile-email"
                  type="email"
                  disabled
                  value={user?.email || ''}
                  className="field-input cursor-not-allowed bg-surface text-ink-secondary"
                />
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button type="submit" className="btn-primary">
                  <Save className="h-4 w-4" aria-hidden="true" />
                  <span>Save Changes</span>
                </button>
                <button type="button" onClick={handleLogout} className="btn-secondary">
                  <LogOut className="h-4 w-4" aria-hidden="true" />
                  <span>Sign Out</span>
                </button>
              </div>
            </form>

            <div className="space-y-4 lg:col-span-5">
              <div className="rounded-lg border border-line bg-surface p-5">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-ink-secondary">
                  Account Summary
                </h3>
                <dl className="mt-4 space-y-3 text-sm">
                  <div className="flex items-center justify-between">
                    <dt className="text-ink-secondary">Portal Role</dt>
                    <dd className="rounded border border-brand-200 bg-brand-50 px-2 py-0.5 text-xs font-semibold text-brand-700">
                      Citizen
                    </dd>
                  </div>
                  <div className="flex items-center justify-between">
                    <dt className="text-ink-secondary">Member Since</dt>
                    <dd className="font-medium text-navy-900">{formatDate(user?.createdAt)}</dd>
                  </div>
                  <div className="flex items-center justify-between">
                    <dt className="text-ink-secondary">Last Login</dt>
                    <dd className="font-mono text-xs text-ink">
                      {formatDateTime(user?.loginAt)}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="rounded-lg border border-line bg-white p-4 text-xs leading-relaxed text-ink-secondary">
                <div className="flex items-start gap-2">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" aria-hidden="true" />
                  <p>
                    Demo authentication stores your citizen profile separately from admin
                    credentials in browser LocalStorage. It is not intended for production use.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
