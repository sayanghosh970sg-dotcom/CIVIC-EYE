import { CheckCircle2, Clock, Wrench, FileText, UserCheck, MessageSquare } from 'lucide-react';
import { formatDateTime } from '../utils/format';

const STAGES = [
  { key: 'Submitted', label: 'Submitted', desc: 'Report logged & tracking ID created' },
  { key: 'In Progress', label: 'In Progress', desc: 'Department reviewing & crew dispatched' },
  { key: 'Resolved', label: 'Resolved', desc: 'Issue addressed & verified closed' },
];

export function ComplaintTimeline({ complaint }) {
  const currentIdx =
    complaint.status === 'Resolved' ? 2 : complaint.status === 'In Progress' ? 1 : 0;

  const events = [...(complaint.timeline || [])].reverse();

  const getEventIcon = (status) => {
    switch (status) {
      case 'Resolved':
        return { Icon: CheckCircle2, cls: 'bg-teal-50 text-teal-700 border-teal-200' };
      case 'In Progress':
        return { Icon: Wrench, cls: 'bg-brand-50 text-brand-700 border-brand-200' };
      case 'Assigned':
        return { Icon: UserCheck, cls: 'bg-navy-900 text-white border-navy-900' };
      case 'Update':
        return { Icon: MessageSquare, cls: 'bg-slate-100 text-navy-900 border-line-strong' };
      case 'Pending':
        return { Icon: Clock, cls: 'bg-amber-50 text-amber-800 border-amber-200' };
      default:
        return { Icon: FileText, cls: 'bg-slate-100 text-navy-900 border-line-strong' };
    }
  };

  return (
    <div className="space-y-6">
      {/* 3-Step Visual Stage Bar */}
      <div>
        <div className="mb-3 flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-ink-secondary">
          <span>Resolution Progress</span>
          <span className="text-navy-900">
            Stage {currentIdx + 1} of {STAGES.length}
          </span>
        </div>
        <ol className="grid gap-3 sm:grid-cols-3">
          {STAGES.map((stage, idx) => {
            const done = idx < currentIdx || (idx === 2 && complaint.status === 'Resolved');
            const active = idx === currentIdx && !done;
            return (
              <li
                key={stage.key}
                className={`rounded-lg border p-3.5 transition-colors ${
                  done
                    ? 'border-teal-200 bg-teal-50/70'
                    : active
                      ? 'border-brand-300 bg-brand-50/70'
                      : 'border-line bg-surface'
                }`}
              >
                <div className="flex items-center gap-2">
                  <span
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                      done
                        ? 'bg-teal-600 text-white'
                        : active
                          ? 'bg-brand-600 text-white'
                          : 'bg-slate-200 text-slate-600'
                    }`}
                  >
                    {done ? '✓' : idx + 1}
                  </span>
                  <span className="text-sm font-semibold text-navy-900">{stage.label}</span>
                </div>
                <p className="mt-1.5 text-xs text-ink-secondary">{stage.desc}</p>
              </li>
            );
          })}
        </ol>
      </div>

      {/* Detailed Event Log */}
      <div>
        <h3 className="mb-4 text-sm font-bold text-navy-900">Activity Timeline</h3>
        <ol className="relative space-y-4 border-l-2 border-line pl-6">
          {events.map((event, idx) => {
            const { Icon, cls } = getEventIcon(event.status);
            return (
              <li key={`${event.timestamp}-${idx}`} className="relative">
                <span
                  className={`absolute -left-[35px] top-1 flex h-6 w-6 items-center justify-center rounded-full border ${cls}`}
                >
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <div className="rounded-lg border border-line bg-white p-3.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-navy-900">
                      {event.status}
                    </span>
                    <time
                      dateTime={event.timestamp}
                      className="font-mono text-[11px] text-ink-secondary"
                    >
                      {formatDateTime(event.timestamp)}
                    </time>
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink">{event.note}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
