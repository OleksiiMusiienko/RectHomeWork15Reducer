import { Club, Action, Filter } from './types';

// Описываем структуру нашего комплексного состояния
export interface ReducerState {
  allClubs: Club[];
  filter: Filter;
}

export function clubsReducer(state: ReducerState, action: Action): ReducerState {
  switch (action.type) {
    case 'ADD_CLUB':
      return { ...state, allClubs: [...state.allClubs, action.payload] };

    case 'UPDATE_CLUB':
      return {
        ...state,
        allClubs: state.allClubs.map(c => c.id === action.payload.id ? action.payload : c)
      };

    case 'DELETE_CLUB':
      return {
        ...state,
        allClubs: state.allClubs.filter(c => c.id !== action.payload)
      };

    case 'LOAD_CLUBS':
      return { ...state, allClubs: action.payload };

    // Новое действие для фильтрации
    case 'SET_FILTER':
      return {
        ...state,
        filter: { ...state.filter, ...action.payload }
      };

    default:
      return state;
  }
}
