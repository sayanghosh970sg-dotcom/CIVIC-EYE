import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ComplaintsProvider } from './context/ComplaintsContext';
import { ToastProvider } from './context/ToastContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ProtectedRoute } from './components/ProtectedRoute';
import { WelcomePage } from './pages/WelcomePage';
import { CitizenLoginPage } from './pages/CitizenLoginPage';
import { CitizenRegisterPage } from './pages/CitizenRegisterPage';
import { CitizenDashboardPage } from './pages/CitizenDashboardPage';
import { AdminLoginPage } from './pages/AdminLoginPage';
import { AdminPage } from './pages/AdminPage';
import { ReportPage } from './pages/ReportPage';
import { TrackPage } from './pages/TrackPage';
import { MapPage } from './pages/MapPage';
import { NotFoundPage } from './pages/NotFoundPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
}

export function App() {
  return (
    <ToastProvider>
      <AuthProvider>
        <ComplaintsProvider>
          <BrowserRouter>
            <ScrollToTop />
            <div className="flex min-h-screen flex-col bg-surface">
              <Navbar />
              <main id="main-content" className="flex-1" tabIndex={-1}>
                <Routes>
                  {/* Welcome / Portal Selection Page */}
                  <Route path="/" element={<WelcomePage />} />

                  {/* Citizen Portal */}
                  <Route path="/citizen/login" element={<CitizenLoginPage />} />
                  <Route path="/citizen/register" element={<CitizenRegisterPage />} />
                  <Route
                    path="/citizen/dashboard"
                    element={
                      <ProtectedRoute allowedRole="citizen">
                        <CitizenDashboardPage />
                      </ProtectedRoute>
                    }
                  />

                  {/* Admin Portal */}
                  <Route path="/admin/login" element={<AdminLoginPage />} />
                  <Route
                    path="/admin/dashboard"
                    element={
                      <ProtectedRoute allowedRole="admin">
                        <AdminPage />
                      </ProtectedRoute>
                    }
                  />
                  {/* Guard legacy /admin shortcut through protected /admin/dashboard */}
                  <Route path="/admin" element={<Navigate to="/admin/dashboard" replace />} />

                  {/* Shared Civic Workflows */}
                  <Route path="/report" element={<ReportPage />} />
                  <Route path="/track" element={<TrackPage />} />
                  <Route path="/track/:id" element={<TrackPage />} />
                  <Route path="/map" element={<MapPage />} />

                  <Route path="*" element={<NotFoundPage />} />
                </Routes>
              </main>
              <Footer />
            </div>
          </BrowserRouter>
        </ComplaintsProvider>
      </AuthProvider>
    </ToastProvider>
  );
}

export default App;
