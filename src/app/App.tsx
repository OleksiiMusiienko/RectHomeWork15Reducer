import { useEffect, useReducer, useState, useMemo } from 'react';
import Swal from 'sweetalert2';
import { clubsReducer } from './reducer';
import { loadClubs, saveClubs, loadFilter, saveFilter } from './storage';
import { ClubForm } from '../components/ClubForm';
import { FilterClubs } from '../components/FilterClubs';
import { ClubList } from '../components/ClubList';

export default function App() {
  // все клубы
  const [allClubs, dispatch] = useReducer(
    clubsReducer,
    [],
    () => loadClubs()
  );
 

  // параметры фильтра
  const [filter, setFilter] = useState(() => loadFilter());

  // useMemo — это React-хук, который позволяет «запоминать» (кешировать) результат вычислений между ререндерами.
  // Теперь filteredClubs всегда актуален при изменении списка или фильтра, при каждом
  //последуещем ререндеринге просматриваются зависимости и изменяется список
  const filteredClubs = useMemo(() => {
    return allClubs.filter(club => {
      const matchesCountry = filter.country === "" ||
        club.country.toLowerCase().startsWith(filter.country.toLowerCase());
      const matchesCity = filter.city === "" ||
        club.city.toLowerCase().startsWith(filter.city.toLowerCase());
      return matchesCountry && matchesCity;
    });
  }, [allClubs, filter]);

  //эффект для сохранения всех клубов
  useEffect(() => {
    saveClubs(allClubs);
  }, [allClubs]);

  //сохранение фильтра
  useEffect(() => {
    saveFilter(filter);
  }, [filter]);

  return (
    <div className="app">
      <h1>⚽ Футбольные клубы</h1>

      <ClubForm onAdd={club => {
        dispatch({ type: 'ADD_CLUB', payload: club });
        Swal.fire('Добавлено', 'Клуб добавлен', 'success');
      }} />

      <FilterClubs filter={filter} onFilterChange={setFilter} />

      <ClubList
        clubs={filteredClubs}
        onUpdate={club => {
          dispatch({ type: 'UPDATE_CLUB', payload: club });
          Swal.fire('Обновлено', 'Клуб обновлён', 'success');
        }}
        onDelete={id => {
          Swal.fire({
            title: 'Удалить клуб?',
            showCancelButton: true,
            confirmButtonText: 'Да',
            cancelButtonText: 'Отмена'
          }).then(r => {
            if (r.isConfirmed) {
              dispatch({ type: 'DELETE_CLUB', payload: id });
              Swal.fire('Удалено', 'Клуб удалён', 'success');
            }
          });
        }}
      />
    </div>
  );
}