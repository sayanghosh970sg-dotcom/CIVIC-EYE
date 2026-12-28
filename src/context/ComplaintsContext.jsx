import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  generateTrackingId,
  loadComplaints,
  resetComplaintsStorage,
  saveComplaints,
} from '../utils/storage';
import { CATEGORIES } from '../data/constants';

const ComplaintsContext = createContext(null);

export function ComplaintsProvider({ children }) {
  const [complaints, setComplaints] = useState(() => loadComplaints());
  const [storageWarning, setStorageWarning] = useState(false);

  useEffect(() => {
    const ok = saveComplaints(complaints);
    setStorageWarning(!ok);
  }, [complaints]);

  const addComplaint = useCallback(
    (payload) => {
      const now = new Date().toISOString();
      const id = generateTrackingId(complaints);
      const matchedCat = CATEGORIES.find((c) => c.id === payload.category);
      const newComplaint = {
        id,
        title: payload.title.trim(),
        category: payload.category,
        description: payload.description.trim(),
        location: payload.location.trim(),
        lat: Number(payload.lat),
        lng: Number(payload.lng),
        status: 'Pending',
        priority: payload.priority || 'Medium',
        department: matchedCat?.defaultDepartment || 'Unassigned',
        reporterName: payload.reporterName?.trim() || 'Anonymous Citizen',
        reporterEmail: payload.reporterEmail?.trim() || '',
        photo: payload.photo || null,
        isSample: false,
        createdAt: now,
        updatedAt: now,
        timeline: [
          {
            status: 'Submitted',
            note: 'Complaint logged locally in this Civic Eye prototype.',
            timestamp: now,
          },
        ],
      };

      setComplaints((prev) => [newComplaint, ...prev]);
      return newComplaint;
    },
    [complaints]
  );

  const updateComplaintStatus = useCallback((id, newStatus, customNote = '') => {
    const now = new Date().toISOString();
    setComplaints((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        if (item.status === newStatus && !customNote) return item;
        const note =
          customNote.trim() ||
          (newStatus === 'Resolved'
            ? 'Marked resolved via Admin Demo Console.'
            : newStatus === 'In Progress'
              ? 'Work initiated and status moved to In Progress.'
              : 'Status reset to Pending for re-evaluation.');
        return {
          ...item,
          status: newStatus,
          updatedAt: now,
          timeline: [
            ...(item.timeline || []),
            {
              status: newStatus,
              note,
              timestamp: now,
            },
          ],
        };
      })
    );
  }, []);

  const assignDepartment = useCallback((id, department) => {
    const now = new Date().toISOString();
    setComplaints((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        if (item.department === department) return item;
        return {
          ...item,
          department,
          updatedAt: now,
          timeline: [
            ...(item.timeline || []),
            {
              status: 'Assigned',
              note:
                department === 'Unassigned'
                  ? 'Department assignment cleared.'
                  : `Assigned to ${department} department.`,
              timestamp: now,
            },
          ],
        };
      })
    );
  }, []);

  const addComplaintNote = useCallback((id, noteText) => {
    const trimmed = noteText.trim();
    if (!trimmed) return;
    const now = new Date().toISOString();
    setComplaints((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        return {
          ...item,
          updatedAt: now,
          timeline: [
            ...(item.timeline || []),
            {
              status: 'Update',
              note: trimmed,
              timestamp: now,
            },
          ],
        };
      })
    );
  }, []);

  const deleteComplaint = useCallback((id) => {
    setComplaints((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const resetDemoData = useCallback(() => {
    const fresh = resetComplaintsStorage();
    setComplaints(fresh);
  }, []);

  const getComplaintById = useCallback(
    (rawId) => {
      if (!rawId) return null;
      const needle = rawId.trim().toUpperCase();
      return complaints.find((c) => c.id.toUpperCase() === needle) || null;
    },
    [complaints]
  );

  const stats = useMemo(() => {
    const total = complaints.length;
    const pending = complaints.filter((c) => c.status === 'Pending').length;
    const inProgress = complaints.filter((c) => c.status === 'In Progress').length;
    const resolved = complaints.filter((c) => c.status === 'Resolved').length;
    const resolutionRate = total > 0 ? Math.round((resolved / total) * 100) : 0;

    const byCategory = CATEGORIES.map((cat) => ({
      ...cat,
      count: complaints.filter((c) => c.category === cat.id).length,
    })).sort((a, b) => b.count - a.count);

    return { total, pending, inProgress, resolved, resolutionRate, byCategory };
  }, [complaints]);

  const value = useMemo(
    () => ({
      complaints,
      stats,
      storageWarning,
      addComplaint,
      updateComplaintStatus,
      assignDepartment,
      addComplaintNote,
      deleteComplaint,
      resetDemoData,
      getComplaintById,
    }),
    [
      complaints,
      stats,
      storageWarning,
      addComplaint,
      updateComplaintStatus,
      assignDepartment,
      addComplaintNote,
      deleteComplaint,
      resetDemoData,
      getComplaintById,
    ]
  );

  return <ComplaintsContext.Provider value={value}>{children}</ComplaintsContext.Provider>;
}

export function useComplaints() {
  const ctx = useContext(ComplaintsContext);
  if (!ctx) {
    throw new Error('useComplaints must be used within a ComplaintsProvider');
  }
  return ctx;
}
