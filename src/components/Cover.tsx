import { useApp } from '../context';
import type { Item } from '../types';
export default function Cover({ item, rank }: { item: Item; rank?: number }) {
  const { open } = useApp();
  return (
    <button className={`cover ${item.kind}`} onClick={() => open(item.id)}>
      <span className="art">{rank && <b>{rank}</b>}<span>{item.title}</span></span>
      <small>{item.by}, {item.year}</small>
    </button>
  );
}
