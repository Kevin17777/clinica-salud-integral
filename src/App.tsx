import { useState } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { useLayoutEffect } from 'react';
import { ClinicProvider } from './context/ClinicContext';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { WhatsAppButton } from './components/layout/WhatsAppButton';
import { ToastContainer } from './components/layout/ToastContainer';
import { HomePage } from './components/home/HomePage';
import { SpecialtiesPage } from './components/home/SpecialtiesPage';
import { DoctorsPage } from './components/doctors/DoctorsPage';
import { DoctorProfile } from './components/doctors/DoctorProfile';
import { AppointmentForm } from './components/booking/AppointmentForm';
import { AboutPage } from './components/about/AboutPage';
import { AdminPage } from './components/admin/AdminPage';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useLayoutEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
};

function App() {
  const [showBadge, setShowBadge] = useState(true);
  return (
    <BrowserRouter>
      <ScrollToTop />
      <ClinicProvider>
        <div className="min-h-screen bg-white flex flex-col">
          <div className="fixed top-20 left-4 z-50 flex items-start gap-2">
            {showBadge && (
              <a
                href="https://artifactss-9895c.web.app"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-md bg-green-700/90 px-4 py-2 text-sm font-bold text-white shadow-lg backdrop-blur-sm hover:bg-green-700 transition-colors no-underline"
              >
                Versión demo / En venta
              </a>
            )}
            <button
              onClick={() => setShowBadge(!showBadge)}
              className="rounded-md bg-black/50 px-2 py-2 text-white shadow-lg backdrop-blur-sm hover:bg-black/70 transition-colors text-sm leading-none"
              aria-label={showBadge ? "Ocultar badge" : "Mostrar badge"}
            >
              {showBadge ? "✕" : "👁"}
            </button>
          </div>
          <Routes>
            <Route path="/admin" element={<AdminPage />} />
            <Route path="*" element={
              <>
                <Navbar />
                <main className="flex-1">
                  <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/especialidades" element={<SpecialtiesPage />} />
                    <Route path="/doctores" element={<DoctorsPage />} />
                    <Route path="/doctores/:id" element={<DoctorProfile />} />
                    <Route path="/agendar" element={<AppointmentForm />} />
                    <Route path="/nosotros" element={<AboutPage />} />
                  </Routes>
                </main>
                <Footer />
                <WhatsAppButton />
              </>
            } />
          </Routes>
          <ToastContainer />
        </div>
      </ClinicProvider>
    </BrowserRouter>
  );
}

export default App;
