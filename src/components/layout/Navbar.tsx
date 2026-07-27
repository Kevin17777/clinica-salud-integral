import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Calendar, Moon, Sun } from 'lucide-react';
import { cn } from '../../utils/cn';
import { useClinic } from '../../context/ClinicContext';

const navLinks = [
  { to: '/', label: 'Inicio' },
  { to: '/especialidades', label: 'Especialidades' },
  { to: '/doctores', label: 'Médicos' },
  { to: '/nosotros', label: 'Nosotros' },
  { to: '/admin', label: 'Admin Demo' },
];

export const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(() => localStorage.getItem('clinica_dark') === 'true');
  const location = useLocation();
  const { clinicInfo } = useClinic();

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    localStorage.setItem('clinica_dark', String(dark));
  }, [dark]);

  return (
    <nav className="bg-white dark:bg-gray-900 shadow-sm border-b border-gray-100 dark:border-gray-800 sticky top-0 z-40 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 lg:h-24">
          <Link to="/" className="flex items-center gap-3 shrink-0">
            <div className="w-12 h-12 rounded-xl bg-clinic-500 flex items-center justify-center">
              <span className="text-white font-bold text-lg">SI</span>
            </div>
            <div className="hidden sm:block">
              <span className="font-semibold text-gray-800 dark:text-gray-100 text-base leading-tight block">{clinicInfo.name}</span>
            </div>
          </Link>

          <div className="hidden lg:flex items-center gap-4 shrink-0">
            {navLinks.map(link => (
              <Link
                key={link.to}
                to={link.to}
                  className={cn(
                    'relative px-2 py-2.5 text-base font-medium transition-colors',
                    location.pathname === link.to
                      ? 'text-clinic-700 dark:text-clinic-400'
                      : 'text-gray-600 dark:text-gray-400 hover:text-clinic-600 dark:hover:text-clinic-400'
                  )}
              >
                {link.label}
                {location.pathname === link.to && (
                  <span className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 w-8 h-0.5 bg-clinic-500 rounded-full" />
                )}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <Link
              to="/agendar"
              className="hidden sm:inline-flex items-center gap-2 bg-clinic-500 hover:bg-clinic-600 text-white px-8 py-3 rounded-full text-sm font-semibold whitespace-nowrap shrink-0 transition-all shadow-md hover:shadow-lg"
            >
              <Calendar size={18} />
              Agendar Cita Online
            </Link>
            <button
              onClick={() => setDark(!dark)}
              className="p-2.5 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-300 transition-colors"
              aria-label="Alternar modo oscuro"
            >
              {dark ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <button
              className="lg:hidden p-3 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800"
              onClick={() => setOpen(!open)}
              aria-label="Toggle menu"
            >
              {open ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {open && (
        <div className="lg:hidden border-t border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900">
          <div className="px-4 py-8 space-y-3">
            {navLinks.map(link => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setOpen(false)}
                className={cn(
                  'block px-5 py-4 rounded-xl text-lg font-medium transition-colors',
                  location.pathname === link.to
                    ? 'text-clinic-700 dark:text-clinic-400 bg-clinic-50 dark:bg-gray-800'
                    : 'text-gray-600 dark:text-gray-400 hover:text-clinic-600 dark:hover:text-clinic-400 hover:bg-gray-50 dark:hover:bg-gray-800'
                )}
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/agendar"
              onClick={() => setOpen(false)}
              className="flex items-center justify-center gap-2 bg-clinic-500 text-white px-8 py-4 rounded-2xl text-base font-semibold mt-6"
            >
              <Calendar size={20} />
              Agendar Cita Online
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};
