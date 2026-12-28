import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  Search,
  MapPin,
  Calendar,
  Building2,
  User,
  Copy,
  AlertCircle,
  Loader2,
  FilePlus2,
  Map,
} from 'lucide-react';
import { useComplaints } from '../context/ComplaintsContext';
import { useToast } from '../context/ToastContext';
import { getCategoryArtwork } from '../utils/categoryArt';
import { formatDateTime } from '../utils/format';
import { StatusBadge, PriorityBadge } from '../components/StatusBadge';
import { CategoryIcon } from '../components/CategoryIcon';
import { ComplaintTimeline } from '../components/ComplaintTimeline';
import { MiniMap } from '../components/MiniMap';

export function TrackPage() {
  const { id: routeId } = useParams();
  const navigate = useNavigate();
  const { complaints, getComplaintById } = useComplaints();
  const { showToast } = useToast();

  const [query, setQuery] = useState(routeId || '');
  const [searching, setSearching] = useState(false);
  const [result, setResult] = useState(() => (routeId ? getComplaintById(routeId) : null));
  const [searchedId, setSearchedId] = useState(routeId || '');
  const [notFound, setNotFound] = useState(() => Boolean(routeId && !getComplaintById(routeId)));

  useEffect(() => {
    if (routeId) {
      setQuery(routeId);
      setSearchedId(routeId);
      const found = getComplaintById(routeId);
      setResult(found);
      setNotFound(!found);
    } else {
      setResult(null);
      setNotFound(false);
      setSearchedId('');
    }
  }, [routeId, getComplaintById]);

  const performLookup = async (rawId) => {
    const clean = rawId.trim().toUpperCase();
    if (!clean) return;
    setSearching(true);
    setNotFound(false);
    await new Promise((r) => setTimeout(r, 280));
    const found = getComplaintById(clean);
    setSearching(false);
    setSearchedId(clean);
    setResult(found);
    setNotFound(!found);
    navigate(`/track/${encodeURIComponent(clean)}`, { replace: true });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    performLookup(query);
  };

  const handleCopy = async () => {
    if (!result) return;
    try {
      await navigator.clipboard.writeText(result.id);
      showToast('Tracking ID copied to clipboard.', 'info');
    } catch {
      showToast('Please copy the ID manually.', 'error');
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header & Search */}
      <div className="rounded-xl border border-navy-800 bg-navy-900 px-6 py-10 text-white shadow-soft sm:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-navy-200">
            Complaint Lookup &middot; Kolkata Demo
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-white">
            Track Your Complaint
          </h1>
          <p className="mt-2 text-sm text-navy-200 sm:text-base">
            Enter a Civic Eye tracking ID to inspect status, assigned department, map location, and
            full progress timeline.
          </p>

          <search className="mt-6 block">
            <form
              onSubmit={handleSubmit}
              className="flex flex-col gap-2.5 sm:flex-row"
              aria-label="Search complaint by tracking ID"
            >
              <label htmlFor="tracking-id-input" className="visually-hidden">
                Tracking ID
              </label>
              <div className="relative flex-1">
                <Search
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-secondary"
                  aria-hidden="true"
                />
                <input
                  id="tracking-id-input"
                  name="trackingId"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Enter ID, e.g. CE-2026-4821"
                  autoCorrect="off"
                  autoCapitalize="characters"
                  spellCheck={false}
                  className="w-full rounded-lg border border-white/20 bg-white py-3 pl-10 pr-4 font-mono text-sm font-semibold text-navy-900 placeholder:font-sans placeholder:font-normal placeholder:text-ink-muted focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-400/30"
                />
              </div>
              <button
                type="submit"
                disabled={searching || !query.trim()}
                className="btn-blue justify-center px-6 py-3"
              >
                {searching ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    <span>Searching...</span>
                  </>
                ) : (
                  <span>Track Status</span>
                )}
              </button>
            </form>
          </search>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-2 text-xs">
            <span className="text-navy-200">Sample IDs:</span>
            {complaints.slice(0, 4).map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => {
                  setQuery(c.id);
                  performLookup(c.id);
                }}
                className="rounded-md border border-white/20 bg-white/10 px-2.5 py-1 font-mono text-[11px] font-medium text-white transition-colors hover:bg-white/20"
              >
                {c.id}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Loading */}
      {searching && (
        <div className="card mt-8 p-10 text-center" role="status">
          <Loader2 className="mx-auto h-7 w-7 animate-spin text-brand-600" aria-hidden="true" />
          <p className="mt-3 text-sm font-semibold text-navy-900">
            Fetching complaint details for <span className="font-mono">{query.toUpperCase()}</span>...
          </p>
        </div>
      )}

      {/* Not Found */}
      {!searching && notFound && (
        <div className="card mt-8 p-10 text-center animate-fade-up" role="alert">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-lg border border-red-200 bg-red-50 text-red-700">
            <AlertCircle className="h-6 w-6" aria-hidden="true" />
          </div>
          <h2 className="mt-4 font-display text-xl font-bold text-navy-900">
            Complaint ID Not Found
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-ink-secondary">
            No complaint matching{' '}
            <code className="rounded bg-surface-muted px-1.5 py-0.5 font-mono font-semibold text-navy-900">
              {searchedId}
            </code>{' '}
            was found in this browser&apos;s demo storage. Check the ID or pick a sample above.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link to="/report" className="btn-primary">
              <FilePlus2 className="h-4 w-4" aria-hidden="true" />
              <span>Report a New Issue</span>
            </Link>
            <Link to="/map" className="btn-secondary">
              Explore Kolkata Map
            </Link>
          </div>
        </div>
      )}

      {/* Result View */}
      {!searching && result && (
        <div className="mt-8 grid gap-6 lg:grid-cols-12 animate-fade-up">
          <div className="space-y-6 lg:col-span-8">
            <div className="card overflow-hidden">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-line p-6">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex items-center gap-1.5 rounded-md bg-navy-900 px-2.5 py-1 font-mono text-xs font-semibold text-white transition-colors hover:bg-navy-800"
                      title="Copy tracking ID"
                    >
                      <span>{result.id}</span>
                      <Copy className="h-3 w-3 opacity-80" aria-hidden="true" />
                    </button>
                    <PriorityBadge priority={result.priority} />
                    {result.isSample && (
                      <span className="rounded border border-line bg-surface px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-ink-secondary">
                        Sample Data
                      </span>
                    )}
                  </div>
                  <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-navy-900">
                    {result.title}
                  </h2>
                </div>
                <StatusBadge status={result.status} size="lg" />
              </div>

              <div className="space-y-6 p-6">
                <p className="text-sm leading-relaxed text-ink sm:text-base">{result.description}</p>

                <dl className="grid gap-4 rounded-lg border border-line bg-surface p-4 sm:grid-cols-2">
                  <div className="flex items-start gap-2.5">
                    <CategoryIcon
                      category={result.category}
                      className="mt-0.5 h-4 w-4 shrink-0 text-brand-600"
                    />
                    <div>
                      <dt className="text-[11px] font-semibold uppercase tracking-wider text-ink-secondary">
                        Category
                      </dt>
                      <dd className="text-sm font-semibold text-navy-900">{result.category}</dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Building2
                      className="mt-0.5 h-4 w-4 shrink-0 text-brand-600"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="text-[11px] font-semibold uppercase tracking-wider text-ink-secondary">
                        Assigned Department
                      </dt>
                      <dd className="text-sm font-semibold text-navy-900">{result.department}</dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <MapPin
                      className="mt-0.5 h-4 w-4 shrink-0 text-brand-600"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="text-[11px] font-semibold uppercase tracking-wider text-ink-secondary">
                        Location
                      </dt>
                      <dd className="text-sm font-medium text-ink">{result.location}</dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <User
                      className="mt-0.5 h-4 w-4 shrink-0 text-brand-600"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="text-[11px] font-semibold uppercase tracking-wider text-ink-secondary">
                        Reported By
                      </dt>
                      <dd className="text-sm font-medium text-ink">
                        {result.reporterName || 'Anonymous Citizen'}
                      </dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Calendar
                      className="mt-0.5 h-4 w-4 shrink-0 text-brand-600"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="text-[11px] font-semibold uppercase tracking-wider text-ink-secondary">
                        Submitted On
                      </dt>
                      <dd className="text-sm font-medium text-ink">
                        {formatDateTime(result.createdAt)}
                      </dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Calendar
                      className="mt-0.5 h-4 w-4 shrink-0 text-teal-600"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="text-[11px] font-semibold uppercase tracking-wider text-ink-secondary">
                        Last Updated
                      </dt>
                      <dd className="text-sm font-medium text-ink">
                        {formatDateTime(result.updatedAt)}
                      </dd>
                    </div>
                  </div>
                </dl>

                <ComplaintTimeline complaint={result} />
              </div>
            </div>
          </div>

          <div className="space-y-6 lg:col-span-4">
            <div className="card overflow-hidden">
              <div className="border-b border-line px-5 py-3.5">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-ink-secondary">
                  Evidence Photo
                </h3>
              </div>
              <div className="p-4">
                <img
                  src={result.photo || getCategoryArtwork(result.category, result.location)}
                  alt={`${result.category} reported at ${result.location}`}
                  className="h-52 w-full rounded-lg border border-line object-cover"
                />
                {!result.photo && (
                  <p className="mt-2 text-center text-[11px] text-ink-secondary">
                    Illustrative category graphic (no photograph uploaded).
                  </p>
                )}
              </div>
            </div>

            <div className="card overflow-hidden">
              <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-ink-secondary">
                  Reported Pin
                </h3>
                <Link
                  to={`/map?id=${result.id}`}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-brand-600 hover:underline"
                >
                  <Map className="h-3.5 w-3.5" aria-hidden="true" />
                  Full Map
                </Link>
              </div>
              <div className="p-4">
                <MiniMap
                  lat={result.lat}
                  lng={result.lng}
                  status={result.status}
                  zoom={14}
                  className="h-56 w-full"
                  label={`Map showing ${result.location}`}
                />
                <p className="mt-2.5 text-xs text-ink-secondary">
                  Coordinates:{' '}
                  <code className="font-mono text-ink">
                    {result.lat.toFixed(4)}, {result.lng.toFixed(4)}
                  </code>
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Initial Quick Directory */}
      {!searching && !result && !notFound && (
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {complaints.slice(0, 6).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setQuery(item.id);
                performLookup(item.id);
              }}
              className="card card-hover flex flex-col justify-between p-5 text-left"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold text-brand-700">{item.id}</span>
                  <StatusBadge status={item.status} />
                </div>
                <p className="mt-2.5 line-clamp-2 text-sm font-semibold text-navy-900">
                  {item.title}
                </p>
                <p className="mt-1 flex items-center gap-1.5 text-xs text-ink-secondary">
                  <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span className="truncate">{item.location}</span>
                </p>
              </div>
              <span className="mt-4 text-xs font-semibold text-brand-600">
                Inspect Timeline &rarr;
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
