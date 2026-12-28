import { Link } from 'react-router-dom';
import { Compass, Home, Search } from 'lucide-react';

export function NotFoundPage() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center justify-center px-4 py-24 text-center sm:px-6">
      <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-navy-900 text-white shadow-soft">
        <Compass className="h-7 w-7" aria-hidden="true" />
      </div>
      <p className="mt-6 font-mono text-xs font-semibold uppercase tracking-widest text-brand-600">
        Error 404
      </p>
      <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-navy-900">
        Page Not Found
      </h1>
      <p className="mt-3 text-sm text-ink-secondary sm:text-base">
        The Civic Eye page you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link to="/" className="btn-primary">
          <Home className="h-4 w-4" aria-hidden="true" />
          <span>Back to Home</span>
        </Link>
        <Link to="/track" className="btn-secondary">
          <Search className="h-4 w-4" aria-hidden="true" />
          <span>Track Complaint</span>
        </Link>
      </div>
    </div>
  );
}
