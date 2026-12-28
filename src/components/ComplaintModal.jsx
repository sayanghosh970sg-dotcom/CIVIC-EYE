import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { X, MapPin, Calendar, User, Building2, Send, ExternalLink, Trash2 } from 'lucide-react';
import { DEPARTMENTS, STATUSES } from '../data/constants';
import { getCategoryArtwork } from '../utils/categoryArt';
import { formatDateTime } from '../utils/format';
import { StatusBadge, PriorityBadge } from './StatusBadge';
import { CategoryIcon } from './CategoryIcon';
import { ComplaintTimeline } from './ComplaintTimeline';

export function ComplaintModal({
  complaint,
  onClose,
  onStatusChange,
  onDepartmentChange,
  onAddNote,
  onDelete,
}) {
  const dialogRef = useRef(null);
  const [note, setNote] = useState('');

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (complaint && !dialog.open) {
      dialog.showModal();
      setNote('');
    } else if (!complaint && dialog.open) {
      dialog.close();
    }
  }, [complaint]);

  const handleNoteSubmit = (e) => {
    e.preventDefault();
    if (!complaint || !note.trim()) return;
    onAddNote(complaint.id, note);
    setNote('');
  };

  return (
    <dialog
      ref={dialogRef}
      className="civic-dialog max-w-2xl"
      aria-labelledby="complaint-modal-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
    >
      {complaint && (
        <div className="flex max-h-[90dvh] flex-col">
          {/* Header */}
          <div className="flex items-start justify-between gap-4 border-b border-navy-800 bg-navy-900 px-6 py-4 text-white">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded bg-white/10 px-2 py-0.5 font-mono text-xs font-semibold text-white">
                  {complaint.id}
                </span>
                <PriorityBadge priority={complaint.priority} />
                {complaint.isSample && (
                  <span className="rounded bg-white/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-navy-100">
                    Sample Data
                  </span>
                )}
              </div>
              <h2
                id="complaint-modal-title"
                className="mt-2 font-display text-lg font-bold leading-snug text-white"
              >
                {complaint.title}
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="rounded-md p-1.5 text-navy-200 transition-colors hover:bg-white/10 hover:text-white"
              aria-label="Close complaint details"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          {/* Scrollable body */}
          <div className="flex-1 space-y-6 overflow-y-auto bg-white p-6">
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="overflow-hidden rounded-lg border border-line bg-surface">
                <img
                  src={complaint.photo || getCategoryArtwork(complaint.category, complaint.location)}
                  alt={`${complaint.category} report at ${complaint.location}`}
                  className="h-44 w-full object-cover"
                />
              </div>

              <div className="flex flex-col justify-between gap-3">
                <div className="space-y-2.5 text-sm">
                  <div className="flex items-center gap-2 text-navy-900">
                    <CategoryIcon category={complaint.category} className="h-4 w-4 text-brand-600" />
                    <span className="font-semibold">{complaint.category}</span>
                  </div>
                  <div className="flex items-start gap-2 text-ink-secondary">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                    <span>{complaint.location}</span>
                  </div>
                  <div className="flex items-center gap-2 text-ink-secondary">
                    <User className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                    <span>{complaint.reporterName || 'Anonymous Citizen'}</span>
                  </div>
                  <div className="flex items-center gap-2 text-ink-secondary">
                    <Calendar className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                    <span>{formatDateTime(complaint.createdAt)}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <StatusBadge status={complaint.status} />
                </div>
              </div>
            </div>

            <div className="rounded-lg border border-line bg-surface p-4">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-ink-secondary">
                Citizen Description
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink">{complaint.description}</p>
            </div>

            {/* Admin Actions */}
            <div className="grid gap-4 rounded-lg border border-line bg-brand-50/40 p-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="modal-status-select"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-navy-900"
                >
                  Update Status
                </label>
                <select
                  id="modal-status-select"
                  className="field-input py-2 text-sm"
                  value={complaint.status}
                  onChange={(e) => onStatusChange(complaint.id, e.target.value)}
                >
                  {STATUSES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label
                  htmlFor="modal-dept-select"
                  className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-navy-900"
                >
                  <Building2 className="h-3.5 w-3.5 text-brand-600" aria-hidden="true" />
                  Assign Department
                </label>
                <select
                  id="modal-dept-select"
                  className="field-input py-2 text-sm"
                  value={complaint.department}
                  onChange={(e) => onDepartmentChange(complaint.id, e.target.value)}
                >
                  {DEPARTMENTS.map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Add Note */}
            <form onSubmit={handleNoteSubmit} className="space-y-2">
              <label
                htmlFor="modal-admin-note"
                className="text-xs font-semibold uppercase tracking-wider text-ink-secondary"
              >
                Append Progress Note (Demo Log)
              </label>
              <div className="flex gap-2">
                <input
                  id="modal-admin-note"
                  type="text"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="e.g. Field team dispatched to Salt Lake site..."
                  className="field-input py-2 text-sm"
                />
                <button
                  type="submit"
                  className="btn-primary shrink-0 px-4 py-2"
                  disabled={!note.trim()}
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Add</span>
                </button>
              </div>
            </form>

            <ComplaintTimeline complaint={complaint} />
          </div>

          {/* Footer */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line bg-surface px-6 py-3.5">
            <div className="flex flex-wrap items-center gap-2">
              <Link
                to={`/track/${complaint.id}`}
                onClick={onClose}
                className="btn-secondary px-3.5 py-2 text-xs"
              >
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                Track View
              </Link>
              <Link
                to={`/map?id=${complaint.id}`}
                onClick={onClose}
                className="btn-secondary px-3.5 py-2 text-xs"
              >
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                Show on Map
              </Link>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onDelete(complaint.id)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 bg-white px-3.5 py-2 text-xs font-semibold text-red-700 transition-colors hover:bg-red-50"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                Delete
              </button>
              <button type="button" onClick={onClose} className="btn-primary px-4 py-2 text-xs">
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
