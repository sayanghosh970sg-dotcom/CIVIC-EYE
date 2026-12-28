import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import {
  ClipboardList,
  Clock,
  Wrench,
  CheckCircle2,
  Download,
  RotateCcw,
  Plus,
  Search,
  Eye,
  MapPin,
  Info,
  ArrowUpDown,
  LogOut,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useComplaints } from '../context/ComplaintsContext';
import { useToast } from '../context/ToastContext';
import { CATEGORIES, CITY_NAME, DEPARTMENTS, PRIORITIES, STATUSES } from '../data/constants';
import { exportComplaintsToCSV } from '../utils/storage';
import { formatDate } from '../utils/format';
import { StatCard } from '../components/StatCard';
import { CategoryIcon } from '../components/CategoryIcon';
import { PriorityBadge } from '../components/StatusBadge';
import { ComplaintModal } from '../components/ComplaintModal';
import { ConfirmDialog } from '../components/ConfirmDialog';

const PRIORITY_RANK = { Critical: 4, High: 3, Medium: 2, Low: 1 };

export function AdminPage() {
  const {
    complaints,
    stats,
    storageWarning,
    updateComplaintStatus,
    assignDepartment,
    addComplaintNote,
    deleteComplaint,
    resetDemoData,
  } = useComplaints();
  const { showToast } = useToast();
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    showToast('Signed out of Admin Dashboard.', 'info');
    navigate('/', { replace: true });
  };

  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [priorityFilter, setPriorityFilter] = useState('All');
  const [sortBy, setSortBy] = useState('newest');
  const [selectedId, setSelectedId] = useState(null);
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);

  const selectedComplaint = useMemo(
    () => complaints.find((c) => c.id === selectedId) || null,
    [complaints, selectedId]
  );

  const filteredComplaints = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    const list = complaints.filter((c) => {
      if (statusFilter !== 'All' && c.status !== statusFilter) return false;
      if (categoryFilter !== 'All' && c.category !== categoryFilter) return false;
      if (priorityFilter !== 'All' && c.priority !== priorityFilter) return false;
      if (q) {
        const hay =
          `${c.id} ${c.title} ${c.location} ${c.category} ${c.department} ${c.reporterName}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'oldest') return new Date(a.createdAt) - new Date(b.createdAt);
      if (sortBy === 'priority') {
        return (PRIORITY_RANK[b.priority] || 0) - (PRIORITY_RANK[a.priority] || 0);
      }
      if (sortBy === 'status') return a.status.localeCompare(b.status);
      return new Date(b.createdAt) - new Date(a.createdAt);
    });
  }, [complaints, searchTerm, statusFilter, categoryFilter, priorityFilter, sortBy]);

  const maxCatCount = Math.max(1, ...stats.byCategory.map((c) => c.count));

  // Donut chart stroke segments (circumference = 2 * pi * 42)
  const C = 2 * Math.PI * 42;
  const totalSafe = stats.total || 1;
  const pendingLen = (stats.pending / totalSafe) * C;
  const progressLen = (stats.inProgress / totalSafe) * C;
  const resolvedLen = (stats.resolved / totalSafe) * C;

  const handleStatusChange = (id, status) => {
    updateComplaintStatus(id, status);
    showToast(`Updated ${id} status to "${status}".`, status === 'Resolved' ? 'success' : 'info');
  };

  const handleDeptChange = (id, dept) => {
    assignDepartment(id, dept);
    showToast(
      dept === 'Unassigned' ? `Cleared department for ${id}.` : `Assigned ${id} to ${dept}.`,
      'info'
    );
  };

  const handleAddNote = (id, note) => {
    addComplaintNote(id, note);
    showToast(`Added progress note to ${id}.`, 'info');
  };

  const handleDelete = (id) => {
    deleteComplaint(id);
    setSelectedId(null);
    showToast(`Deleted complaint ${id} from local demo store.`, 'info');
  };

  const handleExport = () => {
    exportComplaintsToCSV(filteredComplaints);
    showToast(`Exported ${filteredComplaints.length} reports to CSV.`, 'success');
  };

  const handleResetConfirm = () => {
    resetDemoData();
    setConfirmResetOpen(false);
    setSelectedId(null);
    setStatusFilter('All');
    setCategoryFilter('All');
    setPriorityFilter('All');
    setSearchTerm('');
    showToast('Demo data restored to original Kolkata sample complaints.', 'info');
  };

  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-600">
            Admin Console &middot; {CITY_NAME} (Demo LocalStorage)
          </p>
          <h1 className="mt-1.5 font-display text-3xl font-bold tracking-tight text-navy-900">
            Civic Operations Dashboard
          </h1>
          <p className="mt-1 text-sm text-ink-secondary">
            Review incoming reports, analyze category distribution, assign departments, and update
            complaint statuses.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button type="button" onClick={handleExport} className="btn-secondary px-4 py-2 text-xs">
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>Export CSV</span>
          </button>
          <button
            type="button"
            onClick={() => setConfirmResetOpen(true)}
            className="btn-secondary px-4 py-2 text-xs"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>Reset Demo</span>
          </button>
          <Link to="/report" className="btn-primary px-4 py-2 text-xs">
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>New Report</span>
          </Link>
          <button type="button" onClick={handleLogout} className="btn-secondary px-4 py-2 text-xs">
            <LogOut className="h-4 w-4" aria-hidden="true" />
            <span>Logout</span>
          </button>
        </div>
      </div>

      {/* Storage Notice */}
      {storageWarning && (
        <div
          role="alert"
          className="flex items-center gap-3 rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900"
        >
          <Info className="h-5 w-5 shrink-0 text-amber-700" aria-hidden="true" />
          <span>
            Browser storage is full. New images may not persist across reloads. Try deleting old
            entries or resetting demo data.
          </span>
        </div>
      )}

      {/* KPI Cards */}
      <section
        aria-label="Complaint summary statistics"
        className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
      >
        <StatCard
          label="Total Complaints"
          value={stats.total}
          icon={ClipboardList}
          subtitle="All local & sample reports"
          tone="navy"
        />
        <StatCard
          label="Pending Complaints"
          value={stats.pending}
          icon={Clock}
          subtitle="Awaiting department triage"
          tone="amber"
        />
        <StatCard
          label="In Progress"
          value={stats.inProgress}
          icon={Wrench}
          subtitle="Actively being addressed"
          tone="blue"
        />
        <StatCard
          label="Resolved Complaints"
          value={stats.resolved}
          icon={CheckCircle2}
          subtitle={`${stats.resolutionRate}% resolution rate`}
          tone="teal"
        />
      </section>

      {/* Charts Row */}
      <section className="grid gap-6 lg:grid-cols-12" aria-label="Issue statistics">
        {/* Category Horizontal Bar Chart */}
        <div className="card p-6 lg:col-span-7">
          <div className="flex items-center justify-between gap-2 border-b border-line pb-4">
            <div>
              <h2 className="font-display text-base font-bold text-navy-900">
                Issues by Category
              </h2>
              <p className="text-xs text-ink-secondary">Select a bar to filter the table below</p>
            </div>
            {categoryFilter !== 'All' && (
              <button
                type="button"
                onClick={() => setCategoryFilter('All')}
                className="text-xs font-semibold text-brand-600 hover:underline"
              >
                Clear filter
              </button>
            )}
          </div>

          <div className="mt-5 space-y-3">
            {stats.byCategory.map((cat) => {
              const pct = stats.total > 0 ? Math.round((cat.count / stats.total) * 100) : 0;
              const widthPct = Math.round((cat.count / maxCatCount) * 100);
              const active = categoryFilter === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setCategoryFilter(active ? 'All' : cat.id)}
                  className={`group block w-full rounded-lg border px-3 py-2.5 text-left transition-colors ${
                    active
                      ? 'border-brand-300 bg-brand-50/70'
                      : 'border-transparent hover:border-line hover:bg-surface'
                  }`}
                >
                  <div className="mb-1.5 flex items-center justify-between gap-2 text-sm">
                    <span className="inline-flex items-center gap-2 font-medium text-navy-900">
                      <CategoryIcon category={cat.id} className="h-4 w-4 text-brand-600" />
                      <span>{cat.label}</span>
                    </span>
                    <span className="font-mono text-xs font-semibold text-ink-secondary">
                      {cat.count} <span className="text-ink-muted">({pct}%)</span>
                    </span>
                  </div>
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-surface-muted">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${
                        active ? 'bg-brand-600' : 'bg-navy-900 group-hover:bg-brand-600'
                      }`}
                      style={{ width: `${Math.max(widthPct, cat.count > 0 ? 5 : 0)}%` }}
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Status Distribution Donut Chart */}
        <div className="card flex flex-col justify-between p-6 lg:col-span-5">
          <div className="border-b border-line pb-4">
            <h2 className="font-display text-base font-bold text-navy-900">
              Status Distribution
            </h2>
            <p className="text-xs text-ink-secondary">Live breakdown across all recorded issues</p>
          </div>

          <div className="my-6 flex flex-col items-center gap-6 sm:flex-row lg:flex-col xl:flex-row">
            <div className="relative h-44 w-44 shrink-0">
              <svg
                viewBox="0 0 110 110"
                className="h-full w-full -rotate-90"
                role="img"
                aria-label={`Status breakdown: ${stats.resolved} resolved, ${stats.inProgress} in progress, ${stats.pending} pending`}
              >
                <circle
                  cx="55"
                  cy="55"
                  r="42"
                  fill="none"
                  stroke="#EEF2F6"
                  strokeWidth="14"
                />
                {stats.resolved > 0 && (
                  <circle
                    cx="55"
                    cy="55"
                    r="42"
                    fill="none"
                    stroke="#238B83"
                    strokeWidth="14"
                    strokeDasharray={`${resolvedLen} ${C}`}
                    strokeDashoffset={0}
                  />
                )}
                {stats.inProgress > 0 && (
                  <circle
                    cx="55"
                    cy="55"
                    r="42"
                    fill="none"
                    stroke="#2563A6"
                    strokeWidth="14"
                    strokeDasharray={`${progressLen} ${C}`}
                    strokeDashoffset={-resolvedLen}
                  />
                )}
                {stats.pending > 0 && (
                  <circle
                    cx="55"
                    cy="55"
                    r="42"
                    fill="none"
                    stroke="#B45309"
                    strokeWidth="14"
                    strokeDasharray={`${pendingLen} ${C}`}
                    strokeDashoffset={-(resolvedLen + progressLen)}
                  />
                )}
              </svg>
              <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                <span className="font-display text-3xl font-bold text-teal-600">
                  {stats.resolutionRate}%
                </span>
                <span className="text-[11px] font-semibold uppercase tracking-wider text-ink-secondary">
                  Resolved
                </span>
              </div>
            </div>

            <ul className="w-full space-y-2 text-sm">
              {[
                { label: 'Pending', count: stats.pending, color: '#B45309' },
                { label: 'In Progress', count: stats.inProgress, color: '#2563A6' },
                { label: 'Resolved', count: stats.resolved, color: '#238B83' },
              ].map((item) => (
                <li key={item.label}>
                  <button
                    type="button"
                    onClick={() =>
                      setStatusFilter(statusFilter === item.label ? 'All' : item.label)
                    }
                    className={`flex w-full items-center justify-between rounded-lg border px-3.5 py-2.5 transition-colors ${
                      statusFilter === item.label
                        ? 'border-brand-300 bg-brand-50/70'
                        : 'border-line hover:bg-surface'
                    }`}
                  >
                    <span className="inline-flex items-center gap-2.5 font-medium text-navy-900">
                      <span
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ backgroundColor: item.color }}
                        aria-hidden="true"
                      />
                      {item.label}
                    </span>
                    <span className="font-mono font-semibold text-ink">{item.count}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <p className="rounded-lg border border-line bg-surface px-3.5 py-2.5 text-[11px] text-ink-secondary">
            Updates made here synchronize immediately with Home metrics, Tracking timelines, and the
            Kolkata Map.
          </p>
        </div>
      </section>

      {/* Management Table */}
      <section className="card overflow-hidden">
        <div className="border-b border-line p-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2
                id="complaints-table-caption"
                className="font-display text-base font-bold text-navy-900"
              >
                Complaint Management Table
              </h2>
              <p className="text-xs text-ink-secondary">
                Showing {filteredComplaints.length} of {complaints.length} complaints
              </p>
            </div>

            <search className="flex flex-wrap items-center gap-2">
              <div className="relative min-w-[200px] flex-1 sm:flex-initial">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
                  aria-hidden="true"
                />
                <label htmlFor="admin-search" className="visually-hidden">
                  Search complaints
                </label>
                <input
                  id="admin-search"
                  type="search"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search ID, title, area..."
                  className="w-full rounded-lg border border-line-strong bg-white py-2 pl-9 pr-3 text-sm text-ink placeholder:text-ink-muted focus:border-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-600/15"
                />
              </div>

              <label htmlFor="filter-status" className="visually-hidden">
                Filter by status
              </label>
              <select
                id="filter-status"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="rounded-lg border border-line-strong bg-white px-3 py-2 text-sm font-medium text-ink focus:border-brand-600 focus:outline-none"
              >
                <option value="All">All Statuses</option>
                {STATUSES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>

              <label htmlFor="filter-category" className="visually-hidden">
                Filter by category
              </label>
              <select
                id="filter-category"
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="rounded-lg border border-line-strong bg-white px-3 py-2 text-sm font-medium text-ink focus:border-brand-600 focus:outline-none"
              >
                <option value="All">All Categories</option>
                {CATEGORIES.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.label}
                  </option>
                ))}
              </select>

              <label htmlFor="filter-priority" className="visually-hidden">
                Filter by priority
              </label>
              <select
                id="filter-priority"
                value={priorityFilter}
                onChange={(e) => setPriorityFilter(e.target.value)}
                className="rounded-lg border border-line-strong bg-white px-3 py-2 text-sm font-medium text-ink focus:border-brand-600 focus:outline-none"
              >
                <option value="All">All Priorities</option>
                {PRIORITIES.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>

              <div className="inline-flex items-center gap-1.5 rounded-lg border border-line-strong bg-white px-2.5 py-2">
                <ArrowUpDown className="h-3.5 w-3.5 text-ink-secondary" aria-hidden="true" />
                <label htmlFor="sort-by" className="visually-hidden">
                  Sort complaints
                </label>
                <select
                  id="sort-by"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="bg-transparent text-sm font-medium text-ink focus:outline-none"
                >
                  <option value="newest">Newest First</option>
                  <option value="oldest">Oldest First</option>
                  <option value="priority">Highest Priority</option>
                  <option value="status">Status</option>
                </select>
              </div>
            </search>
          </div>
        </div>

        <div
          tabIndex={0}
          role="region"
          aria-labelledby="complaints-table-caption"
          className="responsive-table-wrap max-h-[640px]"
        >
          <table className="civic-table text-left text-sm">
            <caption className="visually-hidden">
              Civic Eye complaints management table with inline department assignment and status
              controls
            </caption>
            <thead>
              <tr className="text-[11px] font-semibold uppercase tracking-wider text-ink-secondary">
                <th scope="col" className="px-5 py-3.5">
                  Complaint
                </th>
                <th scope="col" className="px-4 py-3.5">
                  Category
                </th>
                <th scope="col" className="px-4 py-3.5">
                  Priority
                </th>
                <th scope="col" className="px-4 py-3.5">
                  Department
                </th>
                <th scope="col" className="px-4 py-3.5">
                  Status
                </th>
                <th scope="col" className="px-4 py-3.5">
                  Date
                </th>
                <th scope="col" className="px-5 py-3.5 text-right">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredComplaints.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-6 py-12 text-center text-sm text-ink-secondary">
                    No complaints match your current search or filter criteria.
                  </td>
                </tr>
              ) : (
                filteredComplaints.map((c) => (
                  <tr key={c.id}>
                    <th scope="row" className="px-5 py-4 font-normal">
                      <div className="min-w-[220px] max-w-[310px]">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-xs font-semibold text-brand-700">
                            {c.id}
                          </span>
                          {!c.isSample && (
                            <span className="rounded border border-teal-200 bg-teal-50 px-1.5 py-0.5 text-[10px] font-semibold uppercase text-teal-700">
                              New
                            </span>
                          )}
                        </div>
                        <p className="mt-1 font-semibold leading-snug text-navy-900">{c.title}</p>
                        <p className="mt-0.5 flex items-center gap-1 text-xs text-ink-secondary">
                          <MapPin className="h-3 w-3 shrink-0" aria-hidden="true" />
                          <span className="truncate">{c.location}</span>
                        </p>
                      </div>
                    </th>

                    <td data-label="Category" className="px-4 py-4">
                      <span className="inline-flex items-center gap-1.5 whitespace-nowrap font-medium text-ink">
                        <CategoryIcon category={c.category} className="h-4 w-4 text-brand-600" />
                        {c.category}
                      </span>
                    </td>

                    <td data-label="Priority" className="px-4 py-4">
                      <PriorityBadge priority={c.priority} />
                    </td>

                    <td data-label="Department" className="px-4 py-4">
                      <label htmlFor={`dept-${c.id}`} className="visually-hidden">
                        Assign department for {c.id}
                      </label>
                      <select
                        id={`dept-${c.id}`}
                        value={c.department}
                        onChange={(e) => handleDeptChange(c.id, e.target.value)}
                        className="rounded-md border border-line-strong bg-white px-2.5 py-1.5 text-xs font-medium text-ink transition-colors hover:border-brand-400 focus:border-brand-600 focus:outline-none"
                      >
                        {DEPARTMENTS.map((dept) => (
                          <option key={dept} value={dept}>
                            {dept}
                          </option>
                        ))}
                      </select>
                    </td>

                    <td data-label="Status" className="px-4 py-4">
                      <label htmlFor={`status-${c.id}`} className="visually-hidden">
                        Update status for {c.id}
                      </label>
                      <select
                        id={`status-${c.id}`}
                        value={c.status}
                        onChange={(e) => handleStatusChange(c.id, e.target.value)}
                        className={`rounded-md border px-2.5 py-1.5 text-xs font-semibold transition-colors focus:outline-none ${
                          c.status === 'Resolved'
                            ? 'border-teal-200 bg-teal-50 text-teal-700'
                            : c.status === 'In Progress'
                              ? 'border-brand-200 bg-brand-50 text-brand-700'
                              : 'border-amber-200 bg-amber-50 text-amber-900'
                        }`}
                      >
                        {STATUSES.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </td>

                    <td
                      data-label="Date"
                      className="whitespace-nowrap px-4 py-4 text-xs text-ink-secondary"
                    >
                      {formatDate(c.createdAt)}
                    </td>

                    <td data-label="Actions" className="whitespace-nowrap px-5 py-4 text-right">
                      <button
                        type="button"
                        onClick={() => setSelectedId(c.id)}
                        className="inline-flex items-center gap-1.5 rounded-md border border-line-strong bg-white px-3 py-1.5 text-xs font-semibold text-navy-900 transition-colors hover:border-brand-600 hover:bg-brand-50 hover:text-brand-700"
                        aria-label={`Manage complaint ${c.id}`}
                      >
                        <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Manage</span>
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>

      <ComplaintModal
        complaint={selectedComplaint}
        onClose={() => setSelectedId(null)}
        onStatusChange={handleStatusChange}
        onDepartmentChange={handleDeptChange}
        onAddNote={handleAddNote}
        onDelete={handleDelete}
      />

      <ConfirmDialog
        open={confirmResetOpen}
        title="Reset demo data?"
        description="This removes any custom complaints you added and restores the original Kolkata sample dataset in browser LocalStorage."
        confirmLabel="Restore Kolkata Sample Data"
        onConfirm={handleResetConfirm}
        onCancel={() => setConfirmResetOpen(false)}
      />
    </div>
  );
}
