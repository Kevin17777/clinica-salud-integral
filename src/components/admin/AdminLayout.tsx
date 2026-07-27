import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CalendarDays, Users, Stethoscope, Settings, LayoutDashboard, ChevronLeft, ChevronRight, Home } from 'lucide-react';
import { cn } from '../../utils/cn';

interface AdminLayoutProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  children: React.ReactNode;
}

const tabs = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'appointments', label: 'Agenda de Citas', icon: CalendarDays },
  { id: 'doctors', label: 'Gestión de Médicos', icon: Users },
  { id: 'specialties', label: 'Especialidades', icon: Stethoscope },
  { id: 'settings', label: 'Configuración', icon: Settings },
];

export const AdminLayout = ({ activeTab, onTabChange, children }: AdminLayoutProps) => {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <aside className={cn(
        'bg-white border-r border-gray-200 flex flex-col transition-all duration-300',
        collapsed ? 'w-16' : 'w-64'
      )}>
        <div className="p-4 border-b border-gray-100 flex items-center justify-between">
          {!collapsed && (
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-clinic-500 flex items-center justify-center">
                <span className="text-white font-bold text-xs">SI</span>
              </div>
              <span className="font-semibold text-gray-800 text-sm">Admin Demo</span>
            </div>
          )}
          {collapsed && (
            <div className="w-8 h-8 rounded-lg bg-clinic-500 flex items-center justify-center mx-auto">
              <span className="text-white font-bold text-xs">SI</span>
            </div>
          )}
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="p-1 rounded-lg hover:bg-gray-100 text-gray-400"
          >
            {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
          </button>
        </div>
        <nav className="flex-1 p-2 space-y-1">
          {tabs.map(tab => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => onTabChange(tab.id)}
                className={cn(
                  'w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors',
                  isActive ? 'bg-clinic-50 text-clinic-700' : 'text-gray-600 hover:bg-gray-50 hover:text-gray-800',
                  collapsed && 'justify-center px-2'
                )}
                title={collapsed ? tab.label : undefined}
              >
                <Icon size={18} className="shrink-0" />
                {!collapsed && <span>{tab.label}</span>}
              </button>
            );
          })}
        </nav>
        <div className="p-4 border-t border-gray-100 space-y-2">
          <Link
            to="/"
            className={cn(
              'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors text-gray-600 hover:bg-gray-50 hover:text-clinic-600',
              collapsed && 'justify-center px-2'
            )}
            title="Volver al inicio"
          >
            <Home size={18} className="shrink-0" />
            {!collapsed && <span>Volver al inicio</span>}
          </Link>
          {!collapsed && (
            <p className="text-xs text-gray-400 text-center pt-1">Panel de Administración<br />Modo Demo</p>
          )}
        </div>
      </aside>
      <main className="flex-1 overflow-auto">
        <div className="p-4 sm:p-6 lg:p-8">
          {children}
        </div>
      </main>
    </div>
  );
};
