export function StatCard({ label, value, icon: Icon, subtitle, tone = 'navy' }) {
  const toneClasses = {
    navy: {
      iconBg: 'bg-navy-50 text-navy-900 border-navy-100',
      accent: 'text-navy-900',
      topBar: 'border-t-navy-900',
    },
    blue: {
      iconBg: 'bg-brand-50 text-brand-600 border-brand-100',
      accent: 'text-brand-600',
      topBar: 'border-t-brand-600',
    },
    amber: {
      iconBg: 'bg-amber-50 text-amber-800 border-amber-200',
      accent: 'text-amber-800',
      topBar: 'border-t-amber-600',
    },
    teal: {
      iconBg: 'bg-teal-50 text-teal-600 border-teal-200',
      accent: 'text-teal-600',
      topBar: 'border-t-teal-600',
    },
  };

  const styles = toneClasses[tone] || toneClasses.navy;

  return (
    <div className={`card border-t-2 p-5 transition-shadow duration-150 hover:shadow-elevated ${styles.topBar}`}>
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-wider text-ink-secondary">
            {label}
          </p>
          <p className={`mt-2 font-display text-3xl font-bold tracking-tight ${styles.accent}`}>
            {value}
          </p>
          {subtitle && (
            <p className="mt-1.5 text-xs font-medium text-ink-secondary">{subtitle}</p>
          )}
        </div>
        {Icon && (
          <div
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border ${styles.iconBg}`}
          >
            <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
          </div>
        )}
      </div>
    </div>
  );
}
