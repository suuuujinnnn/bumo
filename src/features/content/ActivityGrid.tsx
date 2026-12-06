import { Link } from 'react-router-dom';
import type { Activity } from '../../types/content';
import { Icon } from '../../components/ui/Icon';

export function ActivityGrid({
  entries,
  search,
}: {
  entries: Activity[];
  search: string;
}) {
  return (
    <ul className="activity-record-grid">
      {entries.map((entry) => (
        <li key={entry.id}>
          <article className="activity-record">
            <Link
              className="record-link"
              to={`/activities/${entry.id}${search}`}
              aria-labelledby={`activity-${entry.id}`}
            >
              {entry.image && (
                <div className="activity-media">
                  <img src={entry.image.src} alt={entry.image.alt} loading="lazy" />
                </div>
              )}
              <div className="record-copy">
                <div className="item-labels">
                  <span className="category-label">지회 {entry.role}</span>
                  <span className="small-meta">{entry.place}</span>
                </div>
                <h3 id={`activity-${entry.id}`}>{entry.title}</h3>
                <p>{entry.summary}</p>
                <div className="record-footer">
                  <span>행사일 {entry.date}</span>
                  <span>
                    활동 기록 읽기 <Icon name="arrow" />
                  </span>
                </div>
              </div>
            </Link>
          </article>
        </li>
      ))}
    </ul>
  );
}
