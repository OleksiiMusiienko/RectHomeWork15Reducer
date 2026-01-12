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
    </div>
  );
}