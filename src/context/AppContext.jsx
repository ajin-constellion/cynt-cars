import { createContext, useContext } from 'react';

export const AppContext = createContext({
  city: 'Mumbai',
  setCity: () => {},
  onOpenCity: () => {},
  onOpenLogin: () => {},
  onOpenEmi: () => {},
  onOpenCar: () => {},
  onOpenAction: () => {},
  notify: () => {},
  user: null,
  login: () => {},
  logout: () => {},
  orders: [],
  addOrder: () => {},
  clearOrders: () => {},
  shortlist: [],
  toggleShortlist: () => {},
});

export function useApp() {
  return useContext(AppContext);
}
