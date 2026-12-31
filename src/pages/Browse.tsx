import { useState } from 'react';
import { useApp } from '../context';
import Shelf from '../components/Shelf';
import type { Kind } from '../types';
export default function Browse() {
  const { items } = useApp();
  const [kind, setKind] = useState<Kind>('movie');
  const [q, setQ] = useState('');
  const ids = items.filter(i => i.kind === kind && `${i.title} ${i.by}`.toLowerCase().includes(q.toLowerCase())).map(i => i.id);
  return (
    <>
      <h1>What did you watch or play?</h1>
      <div className="bar">
        {(['movie', 'song', 'album'] as Kind[]).map(k => <button key={k} aria-pressed={k === kind} onClick={() => setKind(k)}>{k}s</button>)}
        <input aria-label="Search" placeholder="Search title or artist" value={q} onChange={e => setQ(e.target.value)} />
      </div>
      <Shelf ids={ids} empty="No matches. Try another title or artist." />
    </>
  );
}
