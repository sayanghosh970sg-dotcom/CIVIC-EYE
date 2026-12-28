export const CITY_CENTER = [22.5726, 88.3639]; // Kolkata, West Bengal, India
export const DEFAULT_ZOOM = 12;
export const CITY_NAME = 'Kolkata, West Bengal';

export const STATUSES = ['Pending', 'In Progress', 'Resolved'];

export const STATUS_META = {
  Pending: {
    label: 'Pending',
    badgeClass: 'bg-amber-50 text-amber-900 border-amber-200',
    dotClass: 'bg-amber-600',
    markerColor: '#B45309', // Restrained ochre/amber for pending attention
    markerRing: 'rgba(180, 83, 9, 0.22)',
    description: 'Reported and awaiting municipal triage.',
  },
  'In Progress': {
    label: 'In Progress',
    badgeClass: 'bg-brand-50 text-brand-700 border-brand-200',
    dotClass: 'bg-brand-600',
    markerColor: '#2563A6', // Professional Blue
    markerRing: 'rgba(37, 99, 166, 0.24)',
    description: 'Assigned crew is actively investigating or resolving.',
  },
  Resolved: {
    label: 'Resolved',
    badgeClass: 'bg-teal-50 text-teal-700 border-teal-200',
    dotClass: 'bg-teal-600',
    markerColor: '#238B83', // Muted Teal (positive / success indicator)
    markerRing: 'rgba(35, 139, 131, 0.24)',
    description: 'Work completed and verified closed.',
  },
};

export const CATEGORIES = [
  {
    id: 'Pothole',
    label: 'Pothole',
    shortLabel: 'Potholes',
    description: 'Deep craters or asphalt gaps affecting daily commuters.',
    defaultDepartment: 'Roads & Traffic',
    color: '#142B4A',
  },
  {
    id: 'Garbage Overflow',
    label: 'Garbage Overflow',
    shortLabel: 'Garbage',
    description: 'Uncollected waste bins or roadside garbage accumulation.',
    defaultDepartment: 'Sanitation & Waste',
    color: '#2563A6',
  },
  {
    id: 'Broken Streetlight',
    label: 'Broken Streetlight',
    shortLabel: 'Streetlights',
    description: 'Non-functional streetlamps, dark stretches, or damaged poles.',
    defaultDepartment: 'Electrical & Lighting',
    color: '#4771A6',
  },
  {
    id: 'Water Leakage',
    label: 'Water Leakage',
    shortLabel: 'Water Leaks',
    description: 'Pipeline leaks, leaking roadside valves, or water wastage.',
    defaultDepartment: 'Water & Sewerage',
    color: '#2563A6',
  },
  {
    id: 'Damaged Road',
    label: 'Damaged Road',
    shortLabel: 'Road Damage',
    description: 'Broken footpaths, cracked road surfaces, or damaged dividers.',
    defaultDepartment: 'Public Works',
    color: '#1C3A62',
  },
  {
    id: 'Drainage Issue',
    label: 'Drainage Issue',
    shortLabel: 'Drainage',
    description: 'Blocked stormwater drains, open covers, or waterlogging.',
    defaultDepartment: 'Water & Sewerage',
    color: '#142B4A',
  },
];

export const DEPARTMENTS = [
  'Unassigned',
  'Public Works',
  'Roads & Traffic',
  'Sanitation & Waste',
  'Electrical & Lighting',
  'Water & Sewerage',
  'Emergency Response',
];

export const PRIORITIES = ['Low', 'Medium', 'High', 'Critical'];

export const PRIORITY_META = {
  Low: 'bg-slate-100 text-slate-700 border-slate-200',
  Medium: 'bg-brand-50 text-brand-700 border-brand-200',
  High: 'bg-amber-50 text-amber-900 border-amber-200',
  Critical: 'bg-red-50 text-red-800 border-red-200',
};

export const PRESET_LOCATIONS = [
  { name: 'Salt Lake Sector V', short: 'Salt Lake', lat: 22.5735, lng: 88.4331 },
  { name: 'New Town Action Area I', short: 'New Town', lat: 22.5804, lng: 88.4765 },
  { name: 'Park Street Crossing', short: 'Park Street', lat: 22.5535, lng: 88.3521 },
  { name: 'Howrah Bridge Approach', short: 'Howrah Bridge', lat: 22.5851, lng: 88.3468 },
  { name: 'Esplanade Metro Crossing', short: 'Esplanade', lat: 22.5646, lng: 88.3526 },
  { name: 'Garia More Junction', short: 'Garia', lat: 22.4631, lng: 88.3935 },
];
