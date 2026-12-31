import { useApp } from '../context';
import Cover from './Cover';
export default function Shelf({ ids, empty }: { ids: string[]; empty: string }) {
  const { items } = useApp();
  const list = items.filter(i => ids.includes(i.id));
  return list.length ? <div className="grid">{list.map(i => <Cover key={i.id} item={i} />)}</div> : <p className="muted">{empty}</p>;
}
