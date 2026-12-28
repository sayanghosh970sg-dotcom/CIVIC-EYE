import { useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Upload,
  X,
  MapPin,
  CheckCircle2,
  Copy,
  ArrowRight,
  Search,
  Map,
  Loader2,
  AlertCircle,
  Camera,
  Info,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useComplaints } from '../context/ComplaintsContext';
import { useToast } from '../context/ToastContext';
import {
  CATEGORIES,
  CITY_CENTER,
  CITY_NAME,
  DEFAULT_ZOOM,
  PRESET_LOCATIONS,
  PRIORITIES,
} from '../data/constants';
import { compressImageFile } from '../utils/storage';
import { CategoryIcon } from '../components/CategoryIcon';
import { MiniMap } from '../components/MiniMap';

const MAX_FILE_SIZE_MB = 8;

export function ReportPage() {
  const [searchParams] = useSearchParams();
  const initialCategory = CATEGORIES.some((c) => c.id === searchParams.get('category'))
    ? searchParams.get('category')
    : 'Pothole';

  const { user, isCitizen } = useAuth();
  const { addComplaint } = useComplaints();
  const { showToast } = useToast();

  const fileInputRef = useRef(null);
  const titleRef = useRef(null);
  const locationRef = useRef(null);
  const descriptionRef = useRef(null);

  const [category, setCategory] = useState(initialCategory);
  const [priority, setPriority] = useState('Medium');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState('');
  const [coords, setCoords] = useState({ lat: CITY_CENTER[0], lng: CITY_CENTER[1] });
  const [reporterName, setReporterName] = useState(() => (isCitizen ? user?.fullName || '' : ''));
  const [reporterEmail, setReporterEmail] = useState(() => (isCitizen ? user?.email || '' : ''));

  const [photoData, setPhotoData] = useState(null);
  const [photoMeta, setPhotoMeta] = useState(null);
  const [photoError, setPhotoError] = useState('');
  const [isDragging, setIsDragging] = useState(false);

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(null);
  const [copied, setCopied] = useState(false);

  const handleFileSelected = async (file) => {
    setPhotoError('');
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setPhotoError('Please choose a valid image file (JPG, PNG, or WebP).');
      return;
    }
    if (file.size > MAX_FILE_SIZE_MB * 1024 * 1024) {
      setPhotoError(`Image must be smaller than ${MAX_FILE_SIZE_MB} MB.`);
      return;
    }
    try {
      const compressed = await compressImageFile(file);
      setPhotoData(compressed);
      setPhotoMeta({ name: file.name, sizeKB: Math.round(file.size / 1024) });
    } catch (err) {
      setPhotoError(err.message || 'Could not load the selected image.');
    }
  };

  const clearPhoto = () => {
    setPhotoData(null);
    setPhotoMeta(null);
    setPhotoError('');
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handlePresetClick = (preset) => {
    setLocation(`${preset.name}, Kolkata`);
    setCoords({ lat: preset.lat, lng: preset.lng });
    setErrors((prev) => ({ ...prev, location: undefined }));
  };

  const validateField = (fieldName, value) => {
    if (fieldName === 'title') {
      if (!value.trim()) return 'Enter a short headline summarizing the civic issue.';
      if (value.trim().length < 6) return 'Headline should be at least 6 characters long.';
    }
    if (fieldName === 'location') {
      if (!value.trim()) return 'Enter a street address, landmark, or pick a Kolkata preset.';
    }
    if (fieldName === 'description') {
      if (!value.trim()) return 'Describe the problem so responders understand what to expect.';
      if (value.trim().length < 15) return 'Please provide at least 15 characters of detail.';
    }
    if (fieldName === 'reporterEmail' && value.trim()) {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())) {
        return 'Enter an email address in the format you@example.com.';
      }
    }
    return undefined;
  };

  const handleBlur = (fieldName, value) => {
    const err = validateField(fieldName, value);
    setErrors((prev) => ({ ...prev, [fieldName]: err }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const nextErrors = {
      title: validateField('title', title),
      location: validateField('location', location),
      description: validateField('description', description),
      reporterEmail: validateField('reporterEmail', reporterEmail),
    };

    const hasError = Object.values(nextErrors).some(Boolean);
    setErrors(nextErrors);

    if (hasError) {
      if (nextErrors.title) titleRef.current?.focus();
      else if (nextErrors.location) locationRef.current?.focus();
      else if (nextErrors.description) descriptionRef.current?.focus();
      showToast('Please fix the highlighted fields before submitting.', 'error');
      return;
    }

    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 650));

    const created = addComplaint({
      title,
      category,
      priority,
      description,
      location,
      lat: coords.lat,
      lng: coords.lng,
      reporterName,
      reporterEmail,
      photo: photoData,
    });

    setIsSubmitting(false);
    setSubmitted(created);
    showToast(`Complaint submitted! Tracking ID: ${created.id}`, 'success');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCopyId = async () => {
    if (!submitted) return;
    try {
      await navigator.clipboard.writeText(submitted.id);
      setCopied(true);
      showToast('Tracking ID copied to clipboard.', 'info');
      setTimeout(() => setCopied(false), 2000);
    } catch {
      showToast('Select and copy the tracking ID manually.', 'error');
    }
  };

  const resetForm = () => {
    setSubmitted(null);
    setTitle('');
    setDescription('');
    setLocation('');
    setReporterName(isCitizen ? user?.fullName || '' : '');
    setReporterEmail(isCitizen ? user?.email || '' : '');
    setPriority('Medium');
    setCoords({ lat: CITY_CENTER[0], lng: CITY_CENTER[1] });
    clearPhoto();
    setErrors({});
    setCopied(false);
  };

  if (submitted) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8 animate-fade-up">
        <div className="card overflow-hidden">
          <div className="border-b border-navy-800 bg-navy-900 px-6 py-10 text-center text-white sm:px-10">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-lg border border-teal-400/40 bg-teal-600/20 text-teal-400">
              <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
            </div>
            <h1 className="mt-5 font-display text-3xl font-bold tracking-tight text-white">
              Issue Reported Successfully
            </h1>
            <p className="mt-2 text-sm text-navy-200">
              Saved locally in your browser&apos;s demo store. Keep this tracking ID to monitor
              updates.
            </p>

            <div className="mx-auto mt-6 inline-flex flex-wrap items-center justify-center gap-3 rounded-lg border border-white/20 bg-white/10 px-5 py-3">
              <span className="text-xs font-semibold uppercase tracking-wider text-navy-200">
                Tracking ID
              </span>
              <code className="font-mono text-2xl font-bold tracking-wider text-white">
                {submitted.id}
              </code>
              <button
                type="button"
                onClick={handleCopyId}
                className="btn-teal px-3 py-1.5 text-xs"
              >
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>
          </div>

          <div className="space-y-6 p-6 sm:p-8">
            <dl className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-lg border border-line bg-surface p-4">
                <dt className="text-xs font-semibold uppercase tracking-wider text-ink-secondary">
                  Issue Summary
                </dt>
                <dd className="mt-1 text-sm font-bold text-navy-900">{submitted.title}</dd>
              </div>
              <div className="rounded-lg border border-line bg-surface p-4">
                <dt className="text-xs font-semibold uppercase tracking-wider text-ink-secondary">
                  Category &amp; Dept
                </dt>
                <dd className="mt-1 text-sm font-bold text-navy-900">
                  {submitted.category} &middot; {submitted.department}
                </dd>
              </div>
              <div className="rounded-lg border border-line bg-surface p-4">
                <dt className="text-xs font-semibold uppercase tracking-wider text-ink-secondary">
                  Location
                </dt>
                <dd className="mt-1 text-sm font-medium text-ink">{submitted.location}</dd>
              </div>
              <div className="rounded-lg border border-line bg-surface p-4">
                <dt className="text-xs font-semibold uppercase tracking-wider text-ink-secondary">
                  Initial Status
                </dt>
                <dd className="mt-1 text-sm font-bold text-amber-800">Pending Review</dd>
              </div>
            </dl>

            <div className="flex flex-col gap-3 sm:flex-row">
              <Link to={`/track/${submitted.id}`} className="btn-primary flex-1 justify-center">
                <Search className="h-4 w-4" aria-hidden="true" />
                <span>Track This Complaint</span>
              </Link>
              <Link to={`/map?id=${submitted.id}`} className="btn-blue flex-1 justify-center">
                <Map className="h-4 w-4" aria-hidden="true" />
                <span>View on Kolkata Map</span>
              </Link>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-4">
              {isCitizen && (
                <Link
                  to="/citizen/dashboard"
                  className="text-sm font-semibold text-navy-900 transition-colors hover:text-brand-600 hover:underline"
                >
                  &larr; Back to My Dashboard
                </Link>
              )}
              <button
                type="button"
                onClick={resetForm}
                className="text-sm font-semibold text-brand-600 transition-colors hover:text-brand-700 hover:underline"
              >
                + Report another civic issue
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-600">
            Citizen Reporting Portal &middot; {CITY_NAME}
          </p>
          <h1 className="mt-1 font-display text-3xl font-bold tracking-tight text-navy-900">
            Report a Civic Issue
          </h1>
          <p className="mt-1.5 max-w-2xl text-sm text-ink-secondary sm:text-base">
            Upload a photo, select a category, describe the issue, and pin its Kolkata location. A
            unique tracking ID is generated immediately.
          </p>
        </div>
        <div className="inline-flex items-center gap-2 rounded-lg border border-line bg-white px-3.5 py-2 text-xs font-medium text-ink-secondary shadow-soft">
          <Info className="h-4 w-4 shrink-0 text-brand-600" aria-hidden="true" />
          <span>Demo mode: saved locally in browser</span>
        </div>
      </div>

      <form onSubmit={handleSubmit} noValidate className="grid gap-6 lg:grid-cols-12">
        {/* Left Main Form */}
        <div className="space-y-6 lg:col-span-7">
          {/* Step 1: Category */}
          <fieldset className="card p-6">
            <legend className="text-sm font-bold text-navy-900">
              1. Select Issue Category <span className="text-red-700">*</span>
            </legend>
            <p className="mt-1 text-xs text-ink-secondary">
              Choose the category that best describes the problem.
            </p>
            <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
              {CATEGORIES.map((cat) => {
                const selected = category === cat.id;
                return (
                  <label
                    key={cat.id}
                    className={`flex cursor-pointer items-center gap-3 rounded-lg border p-3.5 transition-colors ${
                      selected
                        ? 'border-navy-900 bg-navy-50/70'
                        : 'border-line bg-white hover:border-line-strong hover:bg-surface'
                    }`}
                  >
                    <input
                      type="radio"
                      name="category"
                      value={cat.id}
                      checked={selected}
                      onChange={() => setCategory(cat.id)}
                      className="visually-hidden"
                    />
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-md ${
                        selected ? 'bg-navy-900 text-white' : 'bg-surface-muted text-navy-900'
                      }`}
                    >
                      <CategoryIcon category={cat.id} className="h-4 w-4" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-sm font-semibold text-navy-900">{cat.label}</span>
                      <span className="block truncate text-[11px] text-ink-secondary">
                        {cat.defaultDepartment}
                      </span>
                    </span>
                  </label>
                );
              })}
            </div>
          </fieldset>

          {/* Step 2: Details */}
          <div className="card space-y-5 p-6">
            <div>
              <h2 className="text-sm font-bold text-navy-900">2. Problem Details</h2>
              <p className="mt-1 text-xs text-ink-secondary">
                Provide clear details to assist categorization and tracking.
              </p>
            </div>

            <div>
              <label htmlFor="issue-title" className="field-label">
                Issue Headline <span className="text-red-700">*</span>
              </label>
              <span id="title-hint" className="mb-1.5 block text-xs text-ink-secondary">
                Brief summary, e.g. &ldquo;Deep pothole near Park Street crossing&rdquo;.
              </span>
              <input
                ref={titleRef}
                id="issue-title"
                name="title"
                type="text"
                required
                minLength={6}
                maxLength={100}
                value={title}
                onChange={(e) => {
                  setTitle(e.target.value);
                  if (errors.title) setErrors((p) => ({ ...p, title: undefined }));
                }}
                onBlur={(e) => handleBlur('title', e.target.value)}
                aria-invalid={errors.title ? 'true' : 'false'}
                aria-describedby={errors.title ? 'title-hint title-error' : 'title-hint'}
                placeholder="e.g., Overflowing bin beside Salt Lake park gate"
                className="field-input"
              />
              {errors.title && (
                <p
                  id="title-error"
                  className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
                >
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{errors.title}</span>
                </p>
              )}
            </div>

            <div>
              <label htmlFor="issue-description" className="field-label">
                Problem Description <span className="text-red-700">*</span>
              </label>
              <span id="desc-hint" className="mb-1.5 block text-xs text-ink-secondary">
                Include severity, traffic impact, or nearby landmarks (minimum 15 characters).
              </span>
              <textarea
                ref={descriptionRef}
                id="issue-description"
                name="description"
                rows={4}
                required
                minLength={15}
                value={description}
                onChange={(e) => {
                  setDescription(e.target.value);
                  if (errors.description) setErrors((p) => ({ ...p, description: undefined }));
                }}
                onBlur={(e) => handleBlur('description', e.target.value)}
                aria-invalid={errors.description ? 'true' : 'false'}
                aria-describedby={errors.description ? 'desc-hint desc-error' : 'desc-hint'}
                placeholder="Describe what you observed, duration, and any safety concerns..."
                className="field-input resize-y"
              />
              {errors.description && (
                <p
                  id="desc-error"
                  className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
                >
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{errors.description}</span>
                </p>
              )}
            </div>

            <div>
              <label htmlFor="issue-priority" className="field-label">
                Urgency Level
              </label>
              <select
                id="issue-priority"
                name="priority"
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
                className="field-input"
              >
                {PRIORITIES.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Step 3: Photo Upload */}
          <div className="card p-6">
            <div className="flex items-center justify-between gap-2">
              <div>
                <h2 className="text-sm font-bold text-navy-900">
                  3. Upload Issue Photograph{' '}
                  <span className="font-normal text-ink-secondary">(Optional)</span>
                </h2>
                <p className="mt-1 text-xs text-ink-secondary">
                  JPG, PNG, or WebP up to {MAX_FILE_SIZE_MB} MB. Resized automatically for browser
                  storage.
                </p>
              </div>
              <Camera className="h-5 w-5 text-brand-600" aria-hidden="true" />
            </div>

            {photoData ? (
              <div className="mt-4 overflow-hidden rounded-lg border border-line bg-surface">
                <div className="relative">
                  <img
                    src={photoData}
                    alt="Uploaded issue preview"
                    className="max-h-72 w-full object-cover"
                  />
                  <button
                    type="button"
                    onClick={clearPhoto}
                    className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-md bg-navy-900/90 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-red-700"
                    aria-label="Remove uploaded photo"
                  >
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Remove</span>
                  </button>
                </div>
                {photoMeta && (
                  <div className="flex items-center justify-between border-t border-line px-4 py-2 text-xs text-ink-secondary">
                    <span className="truncate font-medium">{photoMeta.name}</span>
                    <span className="font-mono">~{photoMeta.sizeKB} KB</span>
                  </div>
                )}
              </div>
            ) : (
              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDragging(true);
                }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={(e) => {
                  e.preventDefault();
                  setIsDragging(false);
                  handleFileSelected(e.dataTransfer.files?.[0]);
                }}
                className={`mt-4 flex flex-col items-center justify-center rounded-lg border border-dashed px-6 py-10 text-center transition-colors ${
                  isDragging
                    ? 'border-brand-600 bg-brand-50'
                    : 'border-line-strong bg-surface hover:border-brand-400 hover:bg-brand-50/40'
                }`}
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-line bg-white text-navy-900">
                  <Upload className="h-5 w-5" aria-hidden="true" />
                </div>
                <p className="mt-3 text-sm font-semibold text-navy-900">
                  Drag and drop an image here, or browse
                </p>
                <p className="mt-1 text-xs text-ink-secondary">
                  Visual evidence supports faster review and verification.
                </p>
                <label
                  htmlFor="photo-upload-input"
                  className="btn-secondary mt-4 cursor-pointer px-4 py-2 text-xs"
                >
                  Choose Image
                </label>
                <input
                  ref={fileInputRef}
                  id="photo-upload-input"
                  type="file"
                  accept="image/*"
                  className="visually-hidden"
                  onChange={(e) => handleFileSelected(e.target.files?.[0])}
                />
              </div>
            )}

            {photoError && (
              <p className="mt-2 flex items-center gap-1.5 text-xs font-medium text-red-700">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{photoError}</span>
              </p>
            )}
          </div>
        </div>

        {/* Right Location & Reporter */}
        <div className="space-y-6 lg:col-span-5">
          {/* Location */}
          <div className="card space-y-4 p-6">
            <div>
              <h2 className="text-sm font-bold text-navy-900">
                4. Kolkata Location &amp; Map Pin <span className="text-red-700">*</span>
              </h2>
              <p className="mt-1 text-xs text-ink-secondary">
                Enter an address or pick a neighborhood below, then adjust the pin on the map.
              </p>
            </div>

            <div>
              <label htmlFor="issue-location" className="field-label">
                Street Address or Landmark <span className="text-red-700">*</span>
              </label>
              <input
                ref={locationRef}
                id="issue-location"
                name="location"
                type="text"
                required
                value={location}
                onChange={(e) => {
                  setLocation(e.target.value);
                  if (errors.location) setErrors((p) => ({ ...p, location: undefined }));
                }}
                onBlur={(e) => handleBlur('location', e.target.value)}
                aria-invalid={errors.location ? 'true' : 'false'}
                aria-describedby={errors.location ? 'location-error' : undefined}
                placeholder="e.g., Park Street Crossing, Kolkata"
                className="field-input"
              />
              {errors.location && (
                <p
                  id="location-error"
                  className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
                >
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{errors.location}</span>
                </p>
              )}
            </div>

            {/* Kolkata Quick Presets */}
            <div>
              <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-ink-secondary">
                Quick Kolkata Locations
              </p>
              <div className="flex flex-wrap gap-1.5">
                {PRESET_LOCATIONS.map((preset) => (
                  <button
                    key={preset.name}
                    type="button"
                    onClick={() => handlePresetClick(preset)}
                    className="rounded-md border border-line bg-surface px-2.5 py-1 text-xs font-medium text-navy-900 transition-colors hover:border-brand-600 hover:bg-brand-50 hover:text-brand-700"
                  >
                    {preset.short}
                  </button>
                ))}
              </div>
            </div>

            {/* Interactive Map Picker centered on Kolkata */}
            <div className="space-y-2">
              <MiniMap
                lat={coords.lat}
                lng={coords.lng}
                status="Pending"
                interactive
                zoom={DEFAULT_ZOOM}
                className="h-60 w-full"
                label="Interactive Kolkata pin picker map"
                onPickLocation={(lat, lng) => setCoords({ lat, lng })}
              />
              <div className="flex items-center justify-between text-xs text-ink-secondary">
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5 text-brand-600" aria-hidden="true" />
                  Click map or drag pin
                </span>
                <code className="rounded border border-line bg-surface px-2 py-0.5 font-mono text-[11px] text-ink">
                  {coords.lat.toFixed(4)}, {coords.lng.toFixed(4)}
                </code>
              </div>
            </div>
          </div>

          {/* Optional Reporter Details */}
          <div className="card space-y-4 p-6">
            <div>
              <h2 className="text-sm font-bold text-navy-900">
                5. Reporter Info{' '}
                <span className="font-normal text-ink-secondary">(Optional)</span>
              </h2>
              <p className="mt-1 text-xs text-ink-secondary">
                Leave blank to submit as an Anonymous Citizen.
              </p>
            </div>

            <div>
              <label htmlFor="reporter-name" className="field-label">
                Full Name
              </label>
              <input
                id="reporter-name"
                name="reporterName"
                type="text"
                autoComplete="name"
                value={reporterName}
                onChange={(e) => setReporterName(e.target.value)}
                placeholder="Your name (optional)"
                className="field-input"
              />
            </div>

            <div>
              <label htmlFor="reporter-email" className="field-label">
                Email Address
              </label>
              <span id="email-hint" className="mb-1.5 block text-xs text-ink-secondary">
                Format: you@example.com (stored locally in prototype only)
              </span>
              <input
                id="reporter-email"
                name="reporterEmail"
                type="email"
                autoComplete="email"
                value={reporterEmail}
                onChange={(e) => {
                  setReporterEmail(e.target.value);
                  if (errors.reporterEmail) setErrors((p) => ({ ...p, reporterEmail: undefined }));
                }}
                onBlur={(e) => handleBlur('reporterEmail', e.target.value)}
                aria-invalid={errors.reporterEmail ? 'true' : 'false'}
                aria-describedby={errors.reporterEmail ? 'email-hint email-error' : 'email-hint'}
                placeholder="you@example.com"
                className="field-input"
              />
              {errors.reporterEmail && (
                <p
                  id="email-error"
                  className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
                >
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{errors.reporterEmail}</span>
                </p>
              )}
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="btn-primary w-full justify-center py-3.5 text-sm"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                <span>Generating Tracking ID...</span>
              </>
            ) : (
              <>
                <span>Submit Civic Complaint</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
