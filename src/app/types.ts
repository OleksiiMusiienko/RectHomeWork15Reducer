export interface Club {
  id: string,
  name: string,
  city: string,
  country: string,
  founded: number
}
export type SortParam = 'name' | 'country' | 'city';  

export interface Filter {
  country: string,
  city: string,
  sortBy: SortParam
}

// Action - это discriminated union type (размеченное объединение типов)
// Тип Action может быть одним из нескольких вариантов
// type — это дискриминатор, по нему TypeScript понимает,
// какой именно вариант union сейчас используется
// payload — это данные, которые нужны reducer, чтобы изменить state
export type Action =
  | { type: 'ADD_CLUB'; payload: Club }
  | { type: 'ADD_CLUBS'; payload: Club[] }
  | { type: 'UPDATE_CLUB'; payload: Club }
  | { type: 'DELETE_CLUB'; payload: string }
  | { type: 'LOAD_CLUBS'; payload: Club[] }
  | { type: 'SET_FILTER'; payload: Partial<Filter> };