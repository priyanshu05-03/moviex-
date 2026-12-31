import { useState } from 'react';
import { useApp } from '../context';
import { api } from '../services/dataService';
import type { Item } from '../types';
import ReviewCard from './ReviewCard';
export default function ItemDialog({ item, close }: { item: Item; close: () => void }) {
  const { state, me, act } = useApp();
  const reviews = state.reviews.filter(r => r.itemId === item.id);
  const own = reviews.find(r => r.userId === me.id);
  const [rating, setRating] = useState(own?.rating ?? 0);
  const [text, setText] = useState(own?.text ?? '');
  const avg = reviews.length ? (reviews.reduce((n, r) => n + r.rating, 0) / reviews.length).toFixed(1) : null;
  return (
    <div className="backdrop" onClick={close} onKeyDown={e => e.key === 'Escape' && close()}>
      <div className="dialog" role="dialog" aria-modal="true" aria-label={item.title} onClick={e => e.stopPropagation()}>
        <button autoFocus onClick={close}>Close</button>
        <h2>{item.title}</h2>
        <p className="muted">{item.by}, {item.year}. {avg ? `Average ${avg} out of 5.` : 'Not rated yet.'}</p>
        <div className="rate">{[1, 2, 3, 4, 5].map(n => <button key={n} aria-label={`Rate ${n}`} aria-pressed={n <= rating} onClick={() => setRating(n)}>★</button>)}</div>
        <textarea aria-label="Review" placeholder="Write a review (optional)" value={text} onChange={e => setText(e.target.value)} />
        <button className="primary" disabled={!rating} onClick={() => act(api.review(item.id, rating, text.trim()))}>Save rating</button>
        {item.kind === 'movie' && <button onClick={() => act(api.watch(item.id))}>{me.watchlist.includes(item.id) ? 'Remove from watchlist' : 'Add to watchlist'}</button>}
        {me.collections.map(c => (
          <label key={c.id}><input type="checkbox" checked={c.itemIds.includes(item.id)} onChange={() => act(api.collect(c.id, item.id))} /> In {c.name}</label>
        ))}
        {reviews.map(r => <ReviewCard key={r.id} review={r} />)}
      </div>
    </div>
  );
}
