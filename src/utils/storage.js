import { SAMPLE_COMPLAINTS } from '../data/sampleComplaints';

export const STORAGE_KEY = 'civic_eye_complaints_v2_kolkata';

export function loadComplaints() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(SAMPLE_COMPLAINTS));
      return SAMPLE_COMPLAINTS;
    }
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      throw new Error('Corrupt complaint store');
    }
    return parsed;
  } catch {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(SAMPLE_COMPLAINTS));
    return SAMPLE_COMPLAINTS;
  }
}

export function saveComplaints(complaints) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(complaints));
    return true;
  } catch {
    return false;
  }
}

export function resetComplaintsStorage() {
  saveComplaints(SAMPLE_COMPLAINTS);
  return SAMPLE_COMPLAINTS;
}

export function generateTrackingId(existingComplaints = []) {
  const existing = new Set(existingComplaints.map((c) => c.id.toUpperCase()));
  const year = new Date().getFullYear();
  let candidate = '';
  let attempts = 0;
  do {
    const num = Math.floor(1000 + Math.random() * 9000);
    candidate = `CE-${year}-${num}`;
    attempts += 1;
  } while (existing.has(candidate) && attempts < 200);
  return candidate;
}

/**
 * Compresses uploaded images to keep LocalStorage usage lean and reliable.
 */
export function compressImageFile(file, maxWidth = 880, quality = 0.72) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read the selected image file.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('The selected file is not a valid image.'));
      img.onload = () => {
        const scale = Math.min(1, maxWidth / img.width);
        const width = Math.round(img.width * scale);
        const height = Math.round(img.height * scale);
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);
        try {
          resolve(canvas.toDataURL('image/jpeg', quality));
        } catch {
          reject(new Error('Failed to process the uploaded image.'));
        }
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

export function exportComplaintsToCSV(complaints) {
  const headers = [
    'Tracking ID',
    'Title',
    'Category',
    'Status',
    'Priority',
    'Department',
    'Location',
    'Latitude',
    'Longitude',
    'Reporter',
    'Created At',
    'Updated At',
  ];

  const escape = (val) => {
    const s = String(val ?? '');
    if (s.includes(',') || s.includes('"') || s.includes('\n')) {
      return `"${s.replace(/"/g, '""')}"`;
    }
    return s;
  };

  const rows = complaints.map((c) =>
    [
      c.id,
      c.title,
      c.category,
      c.status,
      c.priority,
      c.department,
      c.location,
      c.lat,
      c.lng,
      c.reporterName || 'Anonymous Citizen',
      c.createdAt,
      c.updatedAt,
    ]
      .map(escape)
      .join(',')
  );

  const csv = [headers.join(','), ...rows].join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `civic-eye-reports-${new Date().toISOString().slice(0, 10)}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
