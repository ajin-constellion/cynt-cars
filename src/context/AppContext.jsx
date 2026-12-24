import { createContext, useContext } from 'react';

export const AppContext = createContext({
  city: 'Mumbai',
  onOpenCity: () => {},
  onOpenLogin: () => {},
  onOpenEmi: () => {},
  onOpenCar: () => {},
  onOpenAction: () => {},
  notify: () => {},
});

export function useApp() {
  return useContext(AppContext);
}
