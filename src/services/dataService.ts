import catalog from '../data/catalog.json';
import seed from '../data/seed.json';
import type { Item, State, TopKind, User } from '../types';

const KEY = 'encore:v1';
const id = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const fresh = (): State => structuredClone(seed) as State;
let memory: State | null = null;

function read(): State {
  if (memory) return structuredClone(memory);
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return JSON.parse(raw) as State;
  } catch { /* storage blocked or corrupt: fall back to sample data */ }
  return fresh();
}
async function write(change: (s: State) => void): Promise<State> {
  const s = read();
  change(s);
  memory = s;
  try { localStorage.setItem(KEY, JSON.stringify(s)); } catch { /* keep in memory */ }
  return structuredClone(s);
}
function mine(s: State): User {
  const u = s.users.find(x => x.id === s.currentUserId);
  if (!u) throw new Error('Sign in first');
  return u;
}
const toggle = (list: string[], v: string) => list.includes(v) ? list.filter(x => x !== v) : [...list, v];

/** The only file that knows where data lives. Replace these bodies with fetch() calls later. */
export const api = {
  catalog: async () => catalog as Item[],
  load: async () => read(),
  reset: () => write(s => Object.assign(s, fresh())),
  /** Demo sign-in by name only. This is NOT authentication. */
  signIn: (name: string) => write(s => {
    let u = s.users.find(x => x.name.toLowerCase() === name.toLowerCase());
    if (!u) {
      u = { id: id(), name, bio: '', following: [], watchlist: [], collections: [], top3: { movie: [], song: [] } };
      s.users.push(u);
    }
    s.currentUserId = u.id;
  }),
  signOut: () => write(s => { s.currentUserId = null; }),
  saveBio: (bio: string) => write(s => { mine(s).bio = bio; }),
  follow: (userId: string) => write(s => { const u = mine(s); u.following = toggle(u.following, userId); }),
  watch: (itemId: string) => write(s => { const u = mine(s); u.watchlist = toggle(u.watchlist, itemId); }),
  addCollection: (name: string) => write(s => { mine(s).collections.push({ id: id(), name, itemIds: [] }); }),
  removeCollection: (cid: string) => write(s => { const u = mine(s); u.collections = u.collections.filter(c => c.id !== cid); }),
  collect: (cid: string, itemId: string) => write(s => {
    const c = mine(s).collections.find(x => x.id === cid);
    if (c) c.itemIds = toggle(c.itemIds, itemId);
  }),
  setTop: (kind: TopKind, slot: number, itemId: string) => write(s => {
    const u = mine(s);
    const next = [0, 1, 2].map(i => u.top3[kind][i] ?? '');
    const old = next.indexOf(itemId);
    if (itemId && old >= 0) next[old] = next[slot];
    next[slot] = itemId;
    u.top3[kind] = next;
  }),
  review: (itemId: string, rating: number, text: string) => write(s => {
    const me = mine(s);
    const r = s.reviews.find(x => x.userId === me.id && x.itemId === itemId);
    if (r) Object.assign(r, { rating, text });
    else s.reviews.unshift({ id: id(), userId: me.id, itemId, rating, text, comments: [] });
  }),
  comment: (reviewId: string, text: string) => write(s => {
    s.reviews.find(r => r.id === reviewId)?.comments.push({ id: id(), userId: mine(s).id, text });
  }),
};
