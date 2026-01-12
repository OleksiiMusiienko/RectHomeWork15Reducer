import { Club, Filter } from './types';
const KEY = 'football-clubs';
const KEYFILTER = 'football-filter';

export const saveClubs = (clubs: Club[]) => localStorage.setItem(KEY, JSON.stringify(clubs));

export const loadClubs = (): Club[] => {
  const data = localStorage.getItem(KEY);
  return data ? JSON.parse(data) : [];
}



export const saveFilter = (filter: Filter) => localStorage.setItem(KEYFILTER, JSON.stringify(filter));

export const loadFilter = (): Filter => {
  const data = localStorage.getItem(KEYFILTER);
  return data ? JSON.parse(data): {country: "", city: ""} ;
}