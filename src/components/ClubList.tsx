import { Club } from '../app/types';
import { ClubItem } from './ClubItem';

export function ClubList({ clubs, onUpdate, onDelete }:
  { clubs: Club[]; onUpdate: (c: Club) => void; onDelete: (id: string) => void }) {
  return (
    <div className="grid">
      {clubs.map(c =>
        <ClubItem key={c.id} club={c} onUpdate={onUpdate} onDelete={onDelete} />
      )}
    </div>
  );
}