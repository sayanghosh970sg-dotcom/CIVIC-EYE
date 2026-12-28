import { Clock, Wrench, CheckCircle2 } from 'lucide-react';
import { STATUS_META, PRIORITY_META } from '../data/constants';

export function StatusBadge({ status, size = 'sm' }) {
  const meta = STATUS_META[status] || STATUS_META.Pending;
  const Icon =
    status === 'Resolved' ? CheckCircle2 : status === 'In Progress' ? Wrench : Clock;
  const sizeClass =
    size === 'lg' ? 'px-3.5 py-1.5 text-sm gap-2' : 'px-2.5 py-1 text-xs gap-1.5';

  return (
    <span
      className={`inline-flex items-center whitespace-nowrap rounded-full border font-semibold ${meta.badgeClass} ${sizeClass}`}
    >
      <Icon className={size === 'lg' ? 'h-4 w-4' : 'h-3.5 w-3.5'} aria-hidden="true" />
      {meta.label}
    </span>
  );
}

export function PriorityBadge({ priority }) {
  const cls = PRIORITY_META[priority] || PRIORITY_META.Medium;
  return (
    <span
      className={`inline-flex items-center whitespace-nowrap rounded-md border px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide ${cls}`}
    >
      {priority}
    </span>
  );
}
