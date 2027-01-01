import { FormEvent, useState } from 'react';
import { useApp } from '../context';
import { api } from '../services/dataService';
import ReviewCard from '../components/ReviewCard';
import Shelf from '../components/Shelf';
import TopThree from '../components/TopThree';
import type { User } from '../types';
export default function Profile({ user }: { user: User }) {
  const { state, me, act } = useApp();
  const [name, setName] = useState('');
  const own = user.id === me.id;
  const add = (e: FormEvent) => {
    e.preventDefault();
    if (name.trim()) { act(api.addCollection(name.trim())); setName(''); }
  };
  const reviews = state.reviews.filter(r => r.userId === user.id);
  return (
    <>
      <h1>{user.name}</h1>
      <p className="muted">{user.following.length} following, {state.users.filter(u => u.following.includes(user.id)).length} followers</p>
      {own
        ? <input className="bio" key={user.id} aria-label="Bio" placeholder="Add a short bio, then click away to save" defaultValue={user.bio} onBlur={e => act(api.saveBio(e.target.value))} />
        : <><p>{user.bio}</p><button className="primary" onClick={() => act(api.follow(user.id))}>{me.following.includes(user.id) ? 'Unfollow' : 'Follow'}</button></>}
    <div className="tops">
        <TopThree user={user} kind="movie" />
        <TopThree user={user} kind="song" />
    </div>
      <h2>Watchlist</h2>
      <Shelf ids={user.watchlist} empty="Nothing saved yet. Open a movie to add it." />
      <h2>Collections</h2>
      {user.collections.map(c => (
        <section key={c.id}>
          <h3>{c.name} {own && <button onClick={() => act(api.removeCollection(c.id))}>Delete</button>}</h3>
          <Shelf ids={c.itemIds} empty="Empty. Open any title to add it here." />
        </section>
      ))}
      {own && <form onSubmit={add}><input aria-label="Collection name" placeholder="New collection name" value={name} onChange={e => setName(e.target.value)} /><button>Create collection</button></form>}
      <h2>Ratings and reviews</h2>
      {reviews.length ? reviews.map(r => <ReviewCard key={r.id} review={r} />) : <p className="muted">No ratings yet.</p>}
    </>
  );
}
