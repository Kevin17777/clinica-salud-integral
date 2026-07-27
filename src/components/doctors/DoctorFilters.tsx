import { Search, Filter, ArrowUpDown, ChevronDown } from 'lucide-react';

type SortOption = 'price-asc' | 'price-desc' | 'experience' | 'name';

interface DoctorFiltersProps {
  search: string;
  onSearchChange: (v: string) => void;
  specialtyFilter: string;
  onSpecialtyChange: (v: string) => void;
  featuredOnly: boolean;
  onFeaturedChange: (v: boolean) => void;
  sort: SortOption;
  onSortChange: (v: SortOption) => void;
  specialties: string[];
}

export const DoctorFilters = ({
  search, onSearchChange,
  specialtyFilter, onSpecialtyChange,
  featuredOnly, onFeaturedChange,
  sort, onSortChange,
  specialties,
}: DoctorFiltersProps) => {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 lg:p-8">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <div className="flex items-center bg-gray-50 rounded-xl border border-gray-200 focus-within:ring-2 focus-within:ring-clinic-300 focus-within:border-clinic-400 transition-all">
          <div className="flex items-center justify-center pl-4 shrink-0">
            <Search size={20} className="text-gray-400" />
          </div>
          <input
            type="text"
            placeholder="Buscar médico..."
            value={search}
            onChange={e => onSearchChange(e.target.value)}
            className="w-full bg-transparent pl-3 pr-4 py-3.5 text-base focus:outline-none"
          />
        </div>

        <div className="flex items-center bg-gray-50 rounded-xl border border-gray-200 focus-within:ring-2 focus-within:ring-clinic-300 focus-within:border-clinic-400 transition-all">
          <div className="flex items-center justify-center pl-4 shrink-0">
            <Filter size={20} className="text-gray-400" />
          </div>
          <select
            value={specialtyFilter}
            onChange={e => onSpecialtyChange(e.target.value)}
            className="w-full bg-transparent pl-3 pr-4 py-3.5 text-base focus:outline-none appearance-none"
          >
            <option value="">Todas las especialidades</option>
            {specialties.map(s => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
          <div className="pr-4 shrink-0 pointer-events-none">
            <ChevronDown size={18} className="text-gray-400" />
          </div>
        </div>

        <div className="flex items-center bg-gray-50 rounded-xl border border-gray-200 focus-within:ring-2 focus-within:ring-clinic-300 focus-within:border-clinic-400 transition-all">
          <div className="flex items-center justify-center pl-4 shrink-0">
            <ArrowUpDown size={20} className="text-gray-400" />
          </div>
          <select
            value={sort}
            onChange={e => onSortChange(e.target.value as SortOption)}
            className="w-full bg-transparent pl-3 pr-4 py-3.5 text-base focus:outline-none appearance-none"
          >
            <option value="price-asc">Precio: Menor a Mayor</option>
            <option value="price-desc">Precio: Mayor a Menor</option>
            <option value="experience">Experiencia</option>
            <option value="name">Nombre A-Z</option>
          </select>
          <div className="pr-4 shrink-0 pointer-events-none">
            <ChevronDown size={18} className="text-gray-400" />
          </div>
        </div>

        <label className="flex items-center gap-3 cursor-pointer bg-gray-50 rounded-xl px-5 py-3.5 border border-gray-200 hover:bg-gray-100 transition-all">
          <input
            type="checkbox"
            checked={featuredOnly}
            onChange={e => onFeaturedChange(e.target.checked)}
            className="w-5 h-5 rounded border-gray-300 text-clinic-500 focus:ring-clinic-300"
          />
          <span className="text-base text-gray-700 font-medium">Solo destacados</span>
        </label>
      </div>
    </div>
  );
};
