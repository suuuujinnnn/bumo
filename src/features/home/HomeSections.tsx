import { Link } from 'react-router-dom';
import { Icon } from '../../components/ui/Icon';
import { SectionHeading } from '../../components/ui/ContentUI';
import { activities, notices } from '../../data/content';
import { areaInfo, lifeStages, stageLink } from '../../data/navigation';
import meetingIllustration from '../../assets/parents-meeting.webp';
import { LifeStageArtwork } from '../../components/ui/LifeStageArtwork';

export function Hero() {
  return (
    <section className="hero" aria-labelledby="home-title">
      <div className="hero-grid">
        <div className="hero-copy">
          <p className="hero-kicker">사단법인 경기장애인부모연대</p>
          <h1 id="home-title" tabIndex={-1}>의정부시지회</h1>
          <p className="hero-description">
            의정부에서 발달장애인 자녀를 키우는 부모들이 모였습니다.
            이웃과 징검다리 축제를 열고, 자녀가 학교를 마친 뒤에도
            배울 수 있도록 평생교육센터 설치를 제안해 왔습니다.
          </p>
          <div className="hero-buttons">
            <Link className="hero-primary" to="/about">지회 소개 <Icon name="arrow" /></Link>
            <Link className="hero-secondary" to="/about#history">
              지회 연혁 <Icon name="arrow" />
            </Link>
          </div>
        </div>
        <img className="hero-illustration" src={meetingIllustration} width="1536" height="1024"
          alt="햇살이 드는 동네 모임 공간에서 부모와 자녀가 둘러앉아 대화하는 모습을 그린 삽화" fetchPriority="high" />
      </div>
    </section>
  );
}

export function ImportantNotices() {
  return (
    <section className="important-section container" aria-label="공지">
      <SectionHeading title="공지" to="/news" linkLabel="공지 모두 보기" />
      <ul className="important-list">
        {notices.slice(0, 3).map((entry) => (
          <li key={entry.id}>
            <div className="notice-status">
              <span className="category-label">{entry.category}</span>
            </div>
            <div>
              <h3>
                <Link to={`/news/${entry.id}`}>{entry.title}</Link>
              </h3>
              <p>
                <span>{entry.publisher}</span>
                {entry.period && <span>{entry.period}</span>}
              </p>
            </div>
            <time dateTime={entry.date.replaceAll('.', '-')}>{entry.date}</time>
          </li>
        ))}
      </ul>
    </section>
  );
}
export function FeaturedActivities() {
  return (
    <section className="section container activities-section">
      <SectionHeading
        title="활동 기록"
        to="/activities/list"
        linkLabel="활동 기록 모두 보기"
      />
      <div className="activity-grid">
        {activities.slice(0, 3).map(entry => (
          <article className="activity-card" key={entry.id}>
            <Link to={`/activities/${entry.id}`} aria-labelledby={`featured-${entry.id}`}>
              {entry.image && <img src={entry.image.src} alt="" loading="lazy" width="1100" height="733" />}
              <div className="activity-copy">
                <p className="activity-byline">
                  <time dateTime={entry.date.replaceAll('.', '-')}>{entry.date}</time>
                  <span>지회 {entry.role}</span>
                </p>
                <h3 id={`featured-${entry.id}`}>{entry.title}</h3>
                <p className="activity-place"><Icon name="pin" />{entry.place}</p>
              </div>
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
const stageDescriptions = [
  '처음 만나는 정보와 도움',
  '배움과 학교생활',
  '학교 이후의 삶 준비',
  '자립과 지역사회 생활',
  '가족 모두의 일상과 쉼',
];
export function LifeStageLinks() {
  return (
    <section className="life-section container">
      <SectionHeading title={areaInfo.support.title} to="/support" linkLabel="자료 모두 보기" />
      <div className="life-grid">
        {lifeStages.map((stage, index) => (
          <Link key={stage} to={stageLink(stage)}>
            <LifeStageArtwork index={index} />
            <h3>{stage}</h3>
            <p>{stageDescriptions[index]}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
