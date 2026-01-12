import { Club, Action } from './types';

// reducer — это функция, которая описывает как должно 
// изменяться состояние в ответ на некоторое действие.
//состояние имютабельное
export function clubsReducer(state: Club[], action: Action): Club[] {
  switch (action.type) {
    case 'ADD_CLUB':
      return [...state, action.payload];  //...спред оператор как в джава скрипте
    //сперд создает новую колекцию и добавляет туда еще один клуб
    case 'UPDATE_CLUB':
      return state.map(c => c.id === action.payload.id ? action.payload : c);
    case 'DELETE_CLUB':
      return state.filter(c => c.id !== action.payload);
    case 'LOAD_CLUBS':
      return action.payload;
    default:
      return state;
  }
}

