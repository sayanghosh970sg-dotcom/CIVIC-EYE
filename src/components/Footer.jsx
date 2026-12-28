import { Link } from 'react-router-dom';
import { Eye, Info } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-navy-800 bg-navy-950 text-navy-100">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link to="/" className="inline-flex items-center gap-2.5 rounded-lg">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-navy-900 text-white">
                <Eye className="h-[18px] w-[18px]" aria-hidden="true" />
              </div>
              <span className="font-display text-lg font-bold tracking-tight text-white">
                CIVIC EYE
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-300">
              Every Citizen Becomes a Problem Solver. A transparent civic reporting and monitoring
              prototype configured for Kolkata, West Bengal.
            </p>
          </div>

          <div className="md:col-span-3">
            <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">
              Platform
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/" className="text-slate-300 transition-colors hover:text-white">
                  Portal Selection
                </Link>
              </li>
              <li>
                <Link
                  to="/citizen/login"
                  className="text-slate-300 transition-colors hover:text-white"
                >
                  Citizen Portal
                </Link>
              </li>
              <li>
                <Link
                  to="/admin/login"
                  className="text-slate-300 transition-colors hover:text-white"
                >
                  Admin Portal
                </Link>
              </li>
              <li>
                <Link to="/map" className="text-slate-300 transition-colors hover:text-white">
                  Kolkata City Map
                </Link>
              </li>
              <li>
                <Link to="/track" className="text-slate-300 transition-colors hover:text-white">
                  Track Complaint
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">
              Prototype Notice
            </h2>
            <div className="mt-4 rounded-lg border border-navy-800 bg-navy-900 p-4 text-xs leading-relaxed text-slate-300">
              <div className="flex items-start gap-2.5">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-brand-300" aria-hidden="true" />
                <p>
                  This website is a hackathon prototype. Sample Kolkata reports and newly submitted
                  issues are stored solely in your browser&apos;s{' '}
                  <code className="rounded bg-navy-800 px-1.5 py-0.5 font-mono text-white">
                    LocalStorage
                  </code>{' '}
                  and are <strong className="text-white">not</strong> connected to any live
                  government portal or municipal authority.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-navy-800 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>&copy; {new Date().getFullYear()} CIVIC EYE &mdash; Kolkata Civic-Tech Prototype.</p>
          <p>Maps via OpenStreetMap &amp; Leaflet &middot; Icons by Lucide</p>
        </div>
      </div>
    </footer>
  );
}
