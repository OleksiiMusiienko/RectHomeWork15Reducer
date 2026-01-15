import { Filter } from '../app/types';

interface Props {
  filter: Filter;
  onFilterChange: (filter: Filter) => void;
}

export function FilterClubs({ filter, onFilterChange }: Props) {
  return (
    <div className="filters">
      <input
        placeholder="Страна"
        value={filter.country}
        onChange={e => onFilterChange({ ...filter, country: e.target.value })}
      />
      <input
        placeholder="Город"
        value={filter.city}
        onChange={e => onFilterChange({ ...filter, city: e.target.value })}
      />
      <select 
        value={filter.sortBy} 
        onChange={e => onFilterChange({ ...filter, sortBy: e.target.value as any })}
      >
        <option value="name">По названию</option>
        <option value="country">По стране</option>
        <option value="city">По городу</option>
      </select>
    </div>
  );
}