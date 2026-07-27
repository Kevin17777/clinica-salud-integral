import { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useClinic } from '../../context/ClinicContext';
import { DoctorCard } from './DoctorCard';
import { DoctorFilters } from './DoctorFilters';

type SortOption = 'price-asc' | 'price-desc' | 'experience' | 'name';

export const DoctorsPage = () => {
  const [searchParams] = useSearchParams();
  const { doctors, specialties } = useClinic();

  const specialtyParam = searchParams.get('especialidad');
  const initialSpecialty = specialtyParam
    ? specialties.find(s => s.id === specialtyParam)?.name || ''
    : '';

  const [search, setSearch] = useState('');
  const [specialtyFilter, setSpecialtyFilter] = useState(initialSpecialty);
  const [featuredOnly, setFeaturedOnly] = useState(false);
  const [sort, setSort] = useState<SortOption>('price-asc');

  const filtered = useMemo(() => {
    let result = [...doctors];
    if (search) {
      result = result.filter(d => d.name.toLowerCase().includes(search.toLowerCase()));
    }
    if (specialtyFilter) {
      result = result.filter(d => d.specialty === specialtyFilter);
    }
    if (featuredOnly) {
      result = result.filter(d => d.featured);
    }
    switch (sort) {
      case 'price-asc': result.sort((a, b) => a.consultationPrice - b.consultationPrice); break;
      case 'price-desc': result.sort((a, b) => b.consultationPrice - a.consultationPrice); break;
      case 'experience': result.sort((a, b) => b.experienceYears - a.experienceYears); break;
      case 'name': result.sort((a, b) => a.name.localeCompare(b.name)); break;
    }
    return result;
  }, [doctors, search, specialtyFilter, featuredOnly, sort]);

  const specialtyNames = specialties.map(s => s.name);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-10 lg:pt-6 lg:pb-14">
      <div className="mb-6">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">Nuestros Médicos</h1>
        <p className="text-gray-600 text-lg lg:text-xl">Conoce a nuestro equipo de especialistas altamente calificados.</p>
      </div>
      <DoctorFilters
        search={search} onSearchChange={setSearch}
        specialtyFilter={specialtyFilter} onSpecialtyChange={setSpecialtyFilter}
        featuredOnly={featuredOnly} onFeaturedChange={setFeaturedOnly}
        sort={sort} onSortChange={setSort}
        specialties={specialtyNames}
      />
      <div className="mt-6 space-y-6">
        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-gray-400 text-lg">No se encontraron médicos con los filtros seleccionados.</p>
          </div>
        ) : (
          filtered.map(doc => <DoctorCard key={doc.id} doctor={doc} />)
        )}
      </div>
    </div>
  );
};
