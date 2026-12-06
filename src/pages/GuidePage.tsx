import { Link, useLocation } from 'react-router-dom';
import { branch, guides, milestones } from '../data/guides';
import { Breadcrumbs } from '../components/ui/ContentUI';
import { PageIntro } from '../components/ui/PageIntro';
import { Icon, type IconName } from '../components/ui/Icon';
import { ParticipatePage } from './ParticipatePage';
import { Affiliation } from '../components/layout/Affiliation';
import areaMap from '../assets/hyoja-map.svg';

const sectionIcons: Record<string, IconName> = {
  values: 'sun', history: 'calendar', organization: 'people',
  introduction: 'book', contact: 'message', directions: 'pin',
};
const places = [
  { name: '주간·방과후활동', street: '효자로 10', address: branch.facilityAddress },
  { name: '최중증 발달장애인 통합돌봄 · 주간 그룹형', street: '효자로 14', address: '경기도 의정부시 효자로 14, 이프라자 503호' },
];

function Directions() {
  return <>
    <figure className="visit-map"><img src={areaMap} width="720" height="380"
      alt="어룡역 북동쪽 효자로에 주간·방과후활동 장소인 송산프라자와 통합돌봄 장소인 이프라자가 있습니다." />
      <figcaption>어룡역 주변 약도 · <a href="https://www.openstreetmap.org/copyright">지도 데이터 © OpenStreetMap 기여자</a></figcaption>
    </figure>
    <ul className="visit-places">{places.map((place, i) => <li key={place.street}>
      <span className="place-marker" aria-hidden="true">{i + 1}</span>
      <div><h3>{place.name}</h3><p>{place.address}</p>
        <a className="text-link" href={'https://map.kakao.com/?q=' + encodeURIComponent('경기도 의정부시 ' + place.street)}>
          {place.street} 지도 열기 <Icon name="diagonal" />
        </a>
      </div>
    </li>)}</ul>
  </>;
}

export function GuidePage({ kind }: { kind: keyof typeof guides }) {
  const { hash } = useLocation();
  if (kind === 'participate') return <ParticipatePage />;
  const guide = guides[kind];
  const section = guide.sections.find(item => '#' + item.id === hash) ?? guide.sections[0];
  return (
    <div className="container interior-page guide-page guide-about">
      <Breadcrumbs current={guide.title} />
      <PageIntro {...guide} icon="people" tone="green" />
      <div className="guide-layout">
        <aside className="guide-sidebar">
          <nav className="section-navigation" aria-label="지회 소개 목차">
            {guide.sections.map(item => <Link key={item.id} to={'/about#' + item.id}
              aria-current={section.id === item.id ? 'location' : undefined}>
              <Icon name={sectionIcons[item.id]} />{item.id === 'introduction' ? '의정부시지회 소개' : item.title}<Icon name="arrow" />
            </Link>)}
          </nav>
        </aside>
        <section key={section.id} className="about-panel" id={section.id} tabIndex={-1} aria-labelledby="about-heading">
          <h2 id="about-heading">{section.title}</h2>
          <p>{section.text}</p>
          {section.id === 'introduction' && <p>2012년에는 지회가 의정부시청 문향재의 북카페 ‘아름드리’ 운영을 맡았습니다. 2021년에는 의정부 발달장애인 주간활동 서비스센터에서 주간활동 사업을 시작했습니다. <Link to="/about#history">연혁과 출처 보기</Link></p>}
          {section.id === 'organization' && <Affiliation />}
          {section.id === 'history' && (
            <ol className="branch-timeline">
              {milestones.map(item => <li key={item.date}>
                <time dateTime={item.date}>{item.when}</time>
                <div><h3>{item.title}</h3><p>{item.description}</p>
                  <a className="text-link" href={item.url}>{item.source}<Icon name="diagonal" /></a>
                </div>
              </li>)}
            </ol>
          )}
          {section.id === 'contact' && <dl className="branch-phones">
            <div><dt>지회 법인</dt><dd><a href={branch.telephone}>{branch.phone}</a></dd></div>
            <div><dt>주간활동</dt><dd><a href={'tel:' + branch.daytimePhone.replaceAll('-', '')}>{branch.daytimePhone}</a></dd></div>
          </dl>}
          {section.id === 'directions' && <Directions />}
          {(section.id === 'directions' || section.id === 'contact') && <a className="text-link" href={branch.directory}>의정부시청 제공기관 현황 <Icon name="diagonal" /></a>}
          {section.link && <Link className="text-link" to={section.link.to}>{section.link.label}<Icon name="arrow" /></Link>}
        </section>
      </div>
    </div>
  );
}
