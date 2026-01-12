import { useState } from 'react';
import { Club } from '../app/types';

export function ClubItem({ club, onUpdate, onDelete }:
  { club: Club; onUpdate: (c: Club) => void; onDelete: (id: string) => void }) {

  const [edit, setEdit] = useState(false);
  const [data, setData] = useState(club);

  return (
    <div className="card">
      {edit ? (
        <>
          <input value={data.name} onChange={e => setData({ ...data, name: e.target.value })} />
          <input value={data.city} onChange={e => setData({ ...data, city: e.target.value })} />
          <input value={data.country} onChange={e => setData({ ...data, country: e.target.value })} />
          <input type="number" value={data.founded} onChange={e => setData({ ...data, founded: +e.target.value })} />
          <button onClick={() => { onUpdate(data); setEdit(false) }}>Сохранить</button>
        </>
      ) : (
        <>
          <h3>{club.name}</h3>
          <p>{club.city}, {club.country}</p>
          <p>Основан: {club.founded}</p>
          <button onClick={() => setEdit(true)}>✏️</button>
          <button onClick={() => onDelete(club.id)}>🗑️</button>
        </>
      )}
    </div>
  );
}