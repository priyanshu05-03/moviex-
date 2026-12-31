import { FormEvent, useState } from 'react';
import { useApp } from '../context';
import { api } from '../services/dataService';
import type { Review } from '../types';
export default function ReviewCard({ review }: { review: Review }) {
  const { state, items, act } = useApp();
  const [text, setText] = useState('');
  const name = (id: string) => state.users.find(u => u.id === id)?.name ?? 'Someone';
  const send = (e: FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    act(api.comment(review.id, text.trim()));
    setText('');
  };
  return (
    <article className="review">
      <strong>{name(review.userId)} on {items.find(i => i.id === review.itemId)?.title}</strong>
      <span className="stars" aria-label={`${review.rating} out of 5`}>{'★'.repeat(review.rating)}</span>
      {review.text && <p>{review.text}</p>}
      {review.comments.map(c => <p className="muted" key={c.id}>{name(c.userId)}: {c.text}</p>)}
      <form onSubmit={send}><input aria-label="Comment" placeholder="Add a comment" value={text} onChange={e => setText(e.target.value)} /><button>Post</button></form>
    </article>
  );
}
