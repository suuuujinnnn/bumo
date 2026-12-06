import { Link } from 'react-router-dom';
import type { LearningMaterial } from '../../types/content';
import { Icon } from '../../components/ui/Icon';

export function SupportCard({
  entry,
  search,
}: {
  entry: LearningMaterial;
  search: string;
}) {
  return (
    <article className="support-card">
      <div className="support-card-top">
        <span className="support-topic-icon">
          <Icon name="book" />
        </span>
        <div className="item-labels">
          <span className="category-label">{entry.stage}</span>
        </div>
      </div>
      <span className="support-topic">{entry.topic}</span>
      <h3>
        <Link to={`/support/${entry.id}${search}`}>{entry.title}</Link>
      </h3>
      <dl className="support-facts">
        <div>
          <dt>발행기관</dt>
          <dd>{entry.publisher}</dd>
        </div>
        <div>
          <dt>알아볼 내용</dt>
          <dd>{entry.summary}</dd>
        </div>
        <div>
          <dt>문의처</dt>
          <dd>{entry.contact.name}<br /><a href={'tel:' + entry.contact.phone.replaceAll('-', '')}>{entry.contact.phone}</a></dd>
        </div>
      </dl>
      <div className="support-card-footer">
        <a href={entry.sources[0].url}>원문 보기 <Icon name="diagonal" /></a>
        <Link
          to={`/support/${entry.id}${search}`}
          aria-label={`${entry.title} 안내 읽기`}
        >
          안내 읽기 <Icon name="arrow" />
        </Link>
      </div>
    </article>
  );
}

export function SupportHelp() {
  return (
    <aside className="support-help" aria-label="정보 찾기 도움말">
      <div className="help-panel">
        <span className="help-icon">
          <Icon name="message" />
        </span>
        <h2>
          의정부에서 가족 상담을 받고 싶다면
        </h2>
        <p>
          돌봄 고민을 이야기하거나 지역 복지기관을 찾을 때 문의할 수 있는 곳입니다.
        </p>
        <Link className="text-link" to="/support/local-family-counsel">
          장애인가족지원센터 안내 <Icon name="arrow" />
        </Link>
      </div>
      <div className="help-panel help-panel-easy">
        <Icon name="book" />
        <h2>입학을 앞두셨나요?</h2>
        <p>국립특수교육원의 이음교육 자료에서 입학 준비 내용을 살펴보세요.</p>
        <Link className="text-link" to="/support/school-transitions">
          입학 준비 자료 보기 <Icon name="arrow" />
        </Link>
      </div>
    </aside>
  );
}
