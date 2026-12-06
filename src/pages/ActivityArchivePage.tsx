import { Link, Navigate, useSearchParams } from 'react-router-dom';
import { activities, activityArchive } from '../data/content';
import type { Activity } from '../types/content';
import { areaInfo } from '../data/navigation';
import { Breadcrumbs, EmptyState, SectionHeading } from '../components/ui/ContentUI';
import { Icon, type IconName } from '../components/ui/Icon';
import { PageIntro } from '../components/ui/PageIntro';
import { ActivityCarousel } from '../features/content/ActivityCarousel';
import { ContentList } from '../features/content/ContentList';

const fields: { id: Activity['field']; name: string; description: string; icon: IconName }[] = [
  { id: 'culture', name: '문화·교류', description: '징검다리 축제와 지역 작가 전시', icon: 'sun' },
  { id: 'community', name: '지역사회 소통', description: '가족의 일상과 지역 시설을 함께 논의한 자리', icon: 'people' },
  { id: 'advocacy', name: '권익옹호·정책 제안', description: '평생교육센터 설치 요구와 발달장애인 정책 제안', icon: 'flag' },
];

export function ActivityArchivePage() {
  const [params] = useSearchParams();
  if (params.has('year') || params.has('field')) return <Navigate replace to={'/activities/list?' + params} />;
  return (
    <div className="container interior-page listing-page listing-activities">
      <Breadcrumbs current="활동 기록" />
      <PageIntro {...areaInfo.activities} eyebrow="의정부시지회" icon="flag" tone="green" />
      <ActivityCarousel entries={activities.filter(entry => entry.image)} />
      <section className="activity-fields">
        <SectionHeading title="분야별 활동 기록" to="/activities/list" linkLabel="전체 기록 보기" />
        <ul className="field-links">
          {fields.map(field => (
            <li key={field.id}><Link to={'/activities/list?field=' + field.id} className={'field-' + field.id}>
              <span className="field-symbol"><Icon name={field.icon} /></span>
              <h3>{field.name}</h3><p>{field.description}</p>
              <span className="field-tail">기록 {activities.filter(entry => entry.field === field.id).length}건 <Icon name="arrow" /></span>
            </Link></li>
          ))}
        </ul>
      </section>
    </div>
  );
}

export function ActivityListPage() {
  const [params, setParams] = useSearchParams();
  const field = params.get('field') || '';
  const year = params.get('year') || '';
  const entries = activities.filter(entry => (!field || entry.field === field) && (!year || entry.date.slice(0, 4) === year));
  function change(key: string, value: string) {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next);
  }
  const title = (fields.find(item => item.id === field)?.name || '전체') + ' 활동 기록';
  return (
    <div className="container interior-page listing-page activity-list-page">
      <Breadcrumbs parent={{ title: '활동 기록', to: '/activities' }} current={title} />
      <h1 tabIndex={-1}>{title}</h1>
      <div className="archive-filters">
        <label>활동 분야<select value={field} onChange={event => change('field', event.target.value)}>
          <option value="">전체 분야</option>{fields.map(item => <option key={item.id} value={item.id}>{item.name}</option>)}
        </select></label>
        <label>행사 연도<select value={year} onChange={event => change('year', event.target.value)}>
          <option value="">전체 연도</option>{activityArchive.map(item => <option key={item.year} value={item.year}>{item.year}년</option>)}
        </select></label>
        {(field || year) && <button className="text-link" onClick={() => setParams({})}>전체 기록 보기 <Icon name="reset" /></button>}
      </div>
      <section aria-labelledby="listing-results-title">
        <div className="results-heading"><h2 id="listing-results-title">활동 목록</h2><p role="status">{entries.length}건</p></div>
        {entries.length ? <ContentList entries={entries} search={params.size ? '?' + params : ''} /> : <EmptyState onReset={() => setParams({})} />}
      </section>
    </div>
  );
}
