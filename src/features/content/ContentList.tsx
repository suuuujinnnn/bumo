import { Link } from 'react-router-dom';
import type { Content } from '../../types/content';
import { Icon } from '../../components/ui/Icon';

export function ContentMeta({ entry }: { entry: Content }) {
  let facts: string[];
  switch (entry.area) {
    case 'activities':
      facts = [`행사일 ${entry.date}`, entry.place, `지회 ${entry.role}`];
      break;
    case 'news':
      facts = [entry.category, entry.publisher, `원문 게시일 ${entry.date}`];
      break;
    case 'support':
      facts = [entry.stage, entry.publisher];
      break;
  }
  return <p className="content-meta">{facts.map(fact => <span key={fact}>{fact}</span>)}</p>;
}

export function ContentList({ entries, search }: { entries: Content[]; search: string }) {
  return (
    <ul className="content-list">
      {entries.map(entry => (
        <li className="content-item" key={entry.id}>
          <div className="content-item-copy">
            <ContentMeta entry={entry} />
            <h3><Link to={`/${entry.area}/${entry.id}${search}`}>{entry.title}</Link></h3>
            <p className="item-summary">{entry.summary}</p>
            {entry.area === 'news' && entry.period && <p className="small-meta">{entry.period}</p>}
          </div>
          <Icon className="item-arrow" name="arrow" />
        </li>
      ))}
    </ul>
  );
}
