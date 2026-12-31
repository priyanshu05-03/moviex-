import { useApp } from '../context';
import { api } from '../services/dataService';
import type { TopKind, User } from '../types';
import Cover from './Cover';
export default function TopThree({ user, kind }: { user: User; kind: TopKind }) {
  const { items, me, act } = useApp();
  const options = items.filter(i => i.kind === kind);
  return (
    <section>
      <h2>All-time top 3 {kind}s</h2>
      <div className="podium">{[0, 1, 2].map(slot => {
        const item = options.find(i => i.id === user.top3[kind][slot]);
        return (
          <div key={slot}>
            {item ? <Cover item={item} rank={slot + 1} /> : <div className="blank">{slot + 1}</div>}
            {user.id === me.id && (
              <select aria-label={`Number ${slot + 1} ${kind}`} value={item?.id ?? ''} onChange={e => act(api.setTop(kind, slot, e.target.value))}>
                <option value="">Choose a {kind}</option>
                {options.map(o => <option key={o.id} value={o.id}>{o.title}</option>)}
              </select>
            )}
          </div>
        );
      })}</div>
    </section>
  );
}
