import { Link, useLocation, useParams } from 'react-router-dom';
import { getContent } from '../data/content';
import { areaInfo } from '../data/navigation';
import type { ContentArea } from '../types/content';
import { Breadcrumbs } from '../components/ui/ContentUI';
import { Icon } from '../components/ui/Icon';
import { ContentMeta } from '../features/content/ContentList';
import { NotFoundPage } from './NotFoundPage';

export function DetailPage({ area }: { area: ContentArea }) {
  const { id } = useParams();
  const { search } = useLocation();
  const list = area === 'activities' ? `/activities/list${search}` : `/${area}${search}`;
  const title = areaInfo[area].title;
  const entry = getContent(area).find(item => item.id === id);
  if (!entry) return <NotFoundPage to={list} label={`${title} 목록으로`} />;
  return (
    <div className={`container interior-page detail-page detail-${area}`}>
      <Breadcrumbs current={entry.title} parent={{ title, to: list }} />
      <article className="detail-article">
        <header className="detail-heading">
          <ContentMeta entry={entry} />
          <h1 tabIndex={-1}>{entry.title}</h1>
          <p className="detail-summary">{entry.summary}</p>
        </header>
        <div className="article-body">
          {entry.area === 'support' && (
            <section className="support-overview">
              <h2>한눈에 보는 안내</h2>
              <dl className="support-facts">
                <div><dt>시기·주제</dt><dd>{entry.stage} · {entry.topic}</dd></div>
                <div><dt>발행기관</dt><dd>{entry.publisher}</dd></div>
                <div><dt>자료 확인일</dt><dd>{entry.checked}</dd></div>
              </dl>
            </section>
          )}
          {entry.area === 'activities' && entry.image && (
            <figure className="record-illustration">
              <img src={entry.image.src} alt={entry.image.alt} width="1100" height="733" />
              <figcaption>활동 주제를 표현한 AI 제작 이미지</figcaption>
            </figure>
          )}
          <section>
            <h2>{area === 'activities' ? '현장 기록' : area === 'news' ? '안내 내용' : '자료에서 확인할 내용'}</h2>
            <p>{entry.body}</p>
            {entry.area === 'news' && entry.period && <p>{entry.period}</p>}
          </section>
          {entry.area === 'support' && (
            <section className="family-contact">
              <h2>이렇게 문의해 보세요</h2>
              <p>{entry.question}</p>
              <p><strong>{entry.contact.name}</strong><br />
                <a href={'tel:' + entry.contact.phone.replaceAll('-', '')}>{entry.contact.phone}</a>
              </p>
            </section>
          )}
          <section>
            <h2>{area === 'activities' ? '관련 보도와 기록' : '원문 보기'}</h2>
            <ul>{entry.sources.map(source => <li key={source.url}><a className="text-link" href={source.url}>{source.label} <Icon name="diagonal" /></a></li>)}</ul>
          </section>
        </div>
      </article>
      <div className="back-to-list"><Link className="button button-secondary" to={list}>{title} 목록으로 <Icon name="arrow" /></Link></div>
    </div>
  );
}
