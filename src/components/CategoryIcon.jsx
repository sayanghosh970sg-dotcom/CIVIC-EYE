import {
  Construction,
  Trash2,
  Lamp,
  Droplets,
  Route,
  Waves,
  AlertTriangle,
} from 'lucide-react';

const ICON_MAP = {
  Pothole: Construction,
  'Garbage Overflow': Trash2,
  'Broken Streetlight': Lamp,
  'Water Leakage': Droplets,
  'Damaged Road': Route,
  'Drainage Issue': Waves,
};

export function CategoryIcon({ category, className = 'h-5 w-5', ...props }) {
  const Icon = ICON_MAP[category] || AlertTriangle;
  return <Icon className={className} aria-hidden="true" {...props} />;
}
