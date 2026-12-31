import { FormEvent, useEffect, useState } from 'react';
import { Ctx } from './context';
import { api } from './services/dataService';
import ItemDialog from './components/ItemDialog';
import ReviewCard from './components/ReviewCard';
import Browse from './pages/Browse';
import Profile from './pages/Profile';
import type { Item, State } from './types';
export default function App() {
  const [state, setState] = useState<State | null>(null);
  const [items, setItems] = useState<Item[]>([]);
  const [page, setPage] = useState('browse');
  const [openId, setOpen] = useState<string | null>(null);
  const [name, setName] = useState('');
  useEffect(() => { api.load().then(setState); api.catalog().then(setItems); }, []);
  if (!state) return <p>Loading…</p>;
  const act = (p: Promise<State>) => { p.then(setState).catch((e: Error) => alert(e.message)); };
  const me = state.users.find(u => u.id === state.currentUserId);
  if (!me) {
    const enter = (e: FormEvent) => { e.preventDefault(); if (name.trim()) act(api.signIn(name.trim())); };
    return (
      <main className="signin">
        <h1>Encore</h1>
        <p>Rate the films and music you love.</p>
        <form onSubmit={enter}><input aria-label="Name" placeholder="Your name (try Asha)" value={name} onChange={e => setName(e.target.value)} /><button className="primary">Enter demo</button></form>
        <p className="muted">Demo sign-in only: no password and no security. Anyone using this browser can open any profile.</p>
      </main>
    );
  }
  const person = state.users.find(u => u.id === page);
  const feed = state.reviews.filter(r => me.following.includes(r.userId));
  const item = items.find(i => i.id === openId);
  const tab = (id: string, label: string) => <button aria-pressed={page === id} onClick={() => setPage(id)}>{label}</button>;
  return (
    <Ctx.Provider value={{ state, items, me, act, open: setOpen }}>
      <nav><b>Encore</b>{tab('browse', 'Browse')}{tab('feed', 'Following')}{tab('people', 'People')}{tab(me.id, 'My profile')}<button onClick={() => { setPage('browse'); act(api.signOut()); }}>Sign out</button></nav>
      <main>
        {page === 'browse' && <Browse />}
        {page === 'feed' && <><h1>From people you follow</h1>{feed.length ? feed.map(r => <ReviewCard key={r.id} review={r} />) : <p className="muted">Follow someone to see their reviews here.</p>}</>}
        {page === 'people' && <><h1>People</h1>{state.users.filter(u => u.id !== me.id).map(u => <div className="review" key={u.id}><button onClick={() => setPage(u.id)}>{u.name}</button><p className="muted">{u.bio}</p></div>)}</>}
        {person && <Profile key={person.id} user={person} />}
        <button onClick={() => act(api.reset())}>Reset demo data</button>
      </main>
      {item && <ItemDialog key={item.id} item={item} close={() => setOpen(null)} />}
    </Ctx.Provider>
  );
}
