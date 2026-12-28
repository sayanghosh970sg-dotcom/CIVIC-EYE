import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Search, MapPin, Plus, Layers, RotateCcw, ExternalLink } from 'lucide-react';
import { useComplaints } from '../context/ComplaintsContext';
import {
  CATEGORIES,
  CITY_CENTER,
  CITY_NAME,
  DEFAULT_ZOOM,
  STATUSES,
  STATUS_META,
} from '../data/constants';
import { createCivicMarkerIcon } from '../components/MiniMap';
import { StatusBadge } from '../components/StatusBadge';
import { CategoryIcon } from '../components/CategoryIcon';
import { getCategoryArtwork } from '../utils/categoryArt';

function escapeHtml(text) {
  return String(text ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

export function MapPage() {
  const { complaints } = useComplaints();
  const [searchParams, setSearchParams] = useSearchParams();
  const focusId = searchParams.get('id');

  const [statusFilter, setStatusFilter] = useState('All');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [activeId, setActiveId] = useState(focusId || null);

  const mapContainerRef = useRef(null);
  const mapRef = useRef(null);
  const markersLayerRef = useRef(null);
  const markerMapRef = useRef(new Map());

  const filtered = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return complaints.filter((c) => {
      if (statusFilter !== 'All' && c.status !== statusFilter) return false;
      if (categoryFilter !== 'All' && c.category !== categoryFilter) return false;
      if (q) {
        const hay = `${c.id} ${c.title} ${c.location} ${c.category}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [complaints, statusFilter, categoryFilter, searchTerm]);

  // Initialize Leaflet map centered on Kolkata (22.5726, 88.3639) at zoom 12
  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return;

    const map = L.map(mapContainerRef.current, {
      center: CITY_CENTER,
      zoom: DEFAULT_ZOOM,
      zoomControl: true,
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      maxZoom: 19,
    }).addTo(map);

    map.setView(CITY_CENTER, DEFAULT_ZOOM);
    markersLayerRef.current = L.layerGroup().addTo(map);
    mapRef.current = map;

    const timer = setTimeout(() => {
      map.invalidateSize();
      if (!focusId) {
        map.setView(CITY_CENTER, DEFAULT_ZOOM);
      }
    }, 180);

    return () => {
      clearTimeout(timer);
      map.remove();
      mapRef.current = null;
      markersLayerRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Sync markers whenever filtered list updates
  useEffect(() => {
    const map = mapRef.current;
    const layer = markersLayerRef.current;
    if (!map || !layer) return;

    layer.clearLayers();
    markerMapRef.current.clear();

    filtered.forEach((c) => {
      const meta = STATUS_META[c.status] || STATUS_META.Pending;
      const imgSrc = c.photo || getCategoryArtwork(c.category, c.location);

      const popupHtml = `
        <div style="width:262px;font-family:Inter,system-ui,sans-serif;color:#263445;">
          <img src="${imgSrc}" alt="${escapeHtml(c.category)}" style="width:100%;height:112px;object-fit:cover;display:block;background:#142B4A;" />
          <div style="padding:12px;">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:6px;">
              <span style="font-family:'JetBrains Mono',monospace;font-size:11px;font-weight:600;color:#2563A6;">${escapeHtml(c.id)}</span>
              <span style="display:inline-flex;align-items:center;gap:5px;padding:2px 8px;border-radius:999px;font-size:10px;font-weight:600;background:${meta.markerColor}18;color:#142B4A;border:1px solid ${meta.markerColor}45;">
                <span style="width:6px;height:6px;border-radius:50%;background:${meta.markerColor};display:inline-block;"></span>
                ${escapeHtml(c.status)}
              </span>
            </div>
            <div style="font-size:13px;font-weight:700;line-height:1.35;color:#142B4A;margin-bottom:4px;">${escapeHtml(c.title)}</div>
            <div style="font-size:11px;color:#64748B;margin-bottom:8px;">${escapeHtml(c.location)}</div>
            <div style="display:flex;align-items:center;justify-content:space-between;font-size:11px;padding-top:8px;border-top:1px solid #E2E8F0;">
              <span style="color:#64748B;font-weight:500;">${escapeHtml(c.department)}</span>
              <a href="/track/${encodeURIComponent(c.id)}" style="color:#2563A6;font-weight:600;text-decoration:none;">Track &rarr;</a>
            </div>
          </div>
        </div>
      `;

      const marker = L.marker([c.lat, c.lng], {
        icon: createCivicMarkerIcon(c.status, activeId === c.id ? 36 : 29),
        title: `${c.id} - ${c.title}`,
      })
        .bindPopup(popupHtml, { maxWidth: 272 })
        .on('click', () => {
          setActiveId(c.id);
        });

      marker.addTo(layer);
      markerMapRef.current.set(c.id, marker);
    });
  }, [filtered, activeId]);

  // Focus marker if URL ?id= param is provided
  useEffect(() => {
    if (!focusId || !mapRef.current) return;
    const target = complaints.find((c) => c.id.toUpperCase() === focusId.toUpperCase());
    if (!target) return;
    setActiveId(target.id);
    const timer = setTimeout(() => {
      const marker = markerMapRef.current.get(target.id);
      mapRef.current?.flyTo([target.lat, target.lng], 14, { duration: 0.6 });
      if (marker) marker.openPopup();
    }, 250);
    return () => clearTimeout(timer);
  }, [focusId, complaints]);

  const focusComplaint = (c) => {
    setActiveId(c.id);
    setSearchParams({ id: c.id }, { replace: true });
    const map = mapRef.current;
    const marker = markerMapRef.current.get(c.id);
    if (map) {
      map.flyTo([c.lat, c.lng], 14, { duration: 0.5 });
    }
    if (marker) {
      setTimeout(() => marker.openPopup(), 250);
    }
  };

  const resetView = () => {
    setStatusFilter('All');
    setCategoryFilter('All');
    setSearchTerm('');
    setActiveId(null);
    setSearchParams({}, { replace: true });
    mapRef.current?.flyTo(CITY_CENTER, DEFAULT_ZOOM, { duration: 0.5 });
  };

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-8 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-600">
            OpenStreetMap &middot; {CITY_NAME} (22.5726°N, 88.3639°E)
          </p>
          <h1 className="mt-1 font-display text-3xl font-bold tracking-tight text-navy-900">
            Kolkata Civic Issue Map
          </h1>
          <p className="mt-1 text-sm text-ink-secondary">
            Explore demo civic reports across Salt Lake, New Town, Park Street, Howrah Bridge,
            Esplanade, Garia, and nearby areas.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button type="button" onClick={resetView} className="btn-secondary px-4 py-2 text-xs">
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Center Kolkata</span>
          </button>
          <Link to="/report" className="btn-primary px-4 py-2 text-xs">
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>Pin New Issue</span>
          </Link>
        </div>
      </div>

      {/* Legend & Filter Bar */}
      <div className="card mb-5 flex flex-wrap items-center justify-between gap-3 px-4 py-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-1 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-ink-secondary">
            <Layers className="h-3.5 w-3.5" aria-hidden="true" />
            Status:
          </span>
          <button
            type="button"
            onClick={() => setStatusFilter('All')}
            className={`rounded-md border px-3 py-1 text-xs font-semibold transition-colors ${
              statusFilter === 'All'
                ? 'border-navy-900 bg-navy-900 text-white'
                : 'border-line bg-surface text-ink hover:bg-surface-muted'
            }`}
          >
            All ({complaints.length})
          </button>
          {STATUSES.map((status) => {
            const meta = STATUS_META[status];
            const count = complaints.filter((c) => c.status === status).length;
            const active = statusFilter === status;
            return (
              <button
                key={status}
                type="button"
                onClick={() => setStatusFilter(active ? 'All' : status)}
                className={`inline-flex items-center gap-2 rounded-md border px-3 py-1 text-xs font-semibold transition-colors ${
                  active
                    ? 'border-navy-900 bg-navy-900 text-white'
                    : 'border-line bg-white text-ink hover:bg-surface'
                }`}
              >
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: meta.markerColor }}
                  aria-hidden="true"
                />
                <span>
                  {status} ({count})
                </span>
              </button>
            );
          })}
        </div>

        <span className="text-xs font-medium text-ink-secondary">
          Showing <strong className="text-navy-900">{filtered.length}</strong> markers
        </span>
      </div>

      {/* Map + Side List */}
      <div className="grid gap-5 lg:grid-cols-12">
        <div className="card overflow-hidden p-2 lg:col-span-8">
          <div
            ref={mapContainerRef}
            className="h-[460px] w-full rounded-lg bg-surface-muted lg:h-[620px]"
            role="region"
            aria-label="Interactive Kolkata map showing civic issue markers"
          />
        </div>

        <aside className="card flex max-h-[636px] flex-col overflow-hidden lg:col-span-4">
          <div className="space-y-3 border-b border-line p-4">
            <div className="relative">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
                aria-hidden="true"
              />
              <label htmlFor="map-search" className="visually-hidden">
                Search issues on map
              </label>
              <input
                id="map-search"
                type="search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search ID, Salt Lake, Park St..."
                className="w-full rounded-lg border border-line-strong bg-surface py-2 pl-9 pr-3 text-sm text-ink placeholder:text-ink-muted focus:border-brand-600 focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="map-category-filter" className="visually-hidden">
                Filter by category
              </label>
              <select
                id="map-category-filter"
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="w-full rounded-lg border border-line-strong bg-white px-3 py-2 text-sm font-medium text-ink focus:border-brand-600 focus:outline-none"
              >
                <option value="All">All Issue Categories</option>
                {CATEGORIES.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex-1 divide-y divide-line overflow-y-auto">
            {filtered.length === 0 ? (
              <div className="p-8 text-center text-sm text-ink-secondary">
                No Kolkata issues match the active filters.
              </div>
            ) : (
              filtered.map((c) => {
                const selected = activeId === c.id;
                const meta = STATUS_META[c.status] || STATUS_META.Pending;
                return (
                  <div
                    key={c.id}
                    className={`p-4 transition-colors ${
                      selected ? 'border-l-2 border-l-brand-600 bg-brand-50/50' : 'hover:bg-surface'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => focusComplaint(c)}
                      className="w-full text-left"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-brand-700">
                          <span
                            className="h-2.5 w-2.5 rounded-full"
                            style={{ backgroundColor: meta.markerColor }}
                            aria-hidden="true"
                          />
                          {c.id}
                        </span>
                        <StatusBadge status={c.status} />
                      </div>
                      <p className="mt-1.5 text-sm font-semibold leading-snug text-navy-900">
                        {c.title}
                      </p>
                      <div className="mt-1.5 flex items-center gap-2 text-xs text-ink-secondary">
                        <CategoryIcon category={c.category} className="h-3.5 w-3.5 text-slate-400" />
                        <span>{c.category}</span>
                      </div>
                      <p className="mt-1 flex items-center gap-1.5 text-xs text-ink-secondary">
                        <MapPin className="h-3.5 w-3.5 shrink-0 text-slate-400" aria-hidden="true" />
                        <span className="truncate">{c.location}</span>
                      </p>
                    </button>
                    <div className="mt-2.5 flex justify-end">
                      <Link
                        to={`/track/${c.id}`}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-brand-600 hover:underline"
                      >
                        <span>Full Details</span>
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
