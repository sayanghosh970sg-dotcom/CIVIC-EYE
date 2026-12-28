# CIVIC EYE

> **Every Citizen Becomes a Problem Solver.**

CIVIC EYE is a civic-tech hackathon prototype built with **React + Vite**, **JavaScript**, **Tailwind CSS**, **React Router**, **Lucide Icons**, **Leaflet + OpenStreetMap**, and browser **LocalStorage** — configured for **Kolkata, West Bengal, India** (`22.5726°N, 88.3639°E`, zoom `12`).

> **Prototype Disclaimer:** All sample Kolkata complaints, tracking IDs, status updates, department assignments, and demo authentication accounts live solely inside your browser's `LocalStorage`. This is **not** production-grade security and is **not** connected to any real government portal or municipal authority.

## Routes & Portals
- `/` — Welcome & Portal Selection page (**Citizen Portal** and **Admin Portal**)
- `/citizen/login` — Citizen Login
- `/citizen/register` — Citizen Registration
- `/citizen/dashboard` — Protected Citizen Dashboard (**Report an Issue**, **Track My Complaints**, **Complaint History**, **My Profile**, **Logout**)
- `/admin/login` — Administrator Login (with provisioning/access policy info at `?mode=access`)
- `/admin/dashboard` — Protected Admin Dashboard (KPIs, charts, filters, table, inline department assignment & status updates, detail modal, CSV export, reset demo, **Logout**)
- `/report` — Report an Issue form (auto-fills profile when signed in as a citizen)
- `/track`, `/track/:id` — Public Tracking ID lookup & timeline
- `/map` — Interactive Kolkata OpenStreetMap view

## Demo Credentials (LocalStorage Only)
- **Citizen Account:** `arindam.sen@example.com` / `Citizen@2026` *(stored in `civic_eye_citizens_v1`)*
- **Admin Account:** `admin@civiceye.demo` / `Admin@2026` *(stored separately in `civic_eye_admins_v1`)*

## Local Development

```bash
npm install
npm run dev
npm run build
```


