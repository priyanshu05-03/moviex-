import { createContext, useContext } from 'react';
import type { Item, State, User } from './types';
export interface App { state: State; items: Item[]; me: User; act: (p: Promise<State>) => void; open: (itemId: string) => void }
export const Ctx = createContext<App | null>(null);
export function useApp(): App {
  const c = useContext(Ctx);
  if (!c) throw new Error('Missing app context');
  return c;
}
