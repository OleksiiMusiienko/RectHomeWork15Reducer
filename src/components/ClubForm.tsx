import { useState } from 'react';
import { Club } from '../app/types';
import { v4 as uuid } from 'uuid';

export function ClubForm({ onAdd }: { onAdd: (club: Club) => void }) { //достали с пропса параметр, деструктуризация, функцию
  const [form, setForm] = useState({ name: '', city: '', country: '', founded: '' });

  const submit = () => {
    onAdd({ id: uuid(), name: form.name, city: form.city, country: form.country, founded: +form.founded });
    setForm({ name: '', city: '', country: '', founded: '' });
  }

  return (
    <div className="card">
      <input placeholder="Название" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
      <input placeholder="Город" value={form.city} onChange={e => setForm({ ...form, city: e.target.value })} />
      <input placeholder="Страна" value={form.country} onChange={e => setForm({ ...form, country: e.target.value })} />
      <input type="number" placeholder="Год основания" value={form.founded}
        onChange={e => setForm({ ...form, founded: e.target.value })} />
      <button onClick={submit}>Добавить</button>
    </div>
  )
}