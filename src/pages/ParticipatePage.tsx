import { Link } from "react-router-dom";
import { branch, guides } from "../data/guides";
import { Breadcrumbs } from "../components/ui/ContentUI";
import { Icon } from "../components/ui/Icon";
import "../styles/participate.css";

function ParticipationArt({ index }: { index: number }) {
  return (
    <svg
      className="join-design-art"
      viewBox="0 0 400 320"
      fill="none"
      aria-hidden="true"
    >
      {index === 0 && (
        <>
          <ellipse
            cx="153"
            cy="156"
            rx="94"
            ry="119"
            transform="rotate(-30 153 156)"
            stroke="currentColor"
            strokeWidth="38"
          />
          <ellipse
            cx="251"
            cy="166"
            rx="83"
            ry="108"
            transform="rotate(30 251 166)"
            stroke="var(--art-accent)"
            strokeWidth="38"
          />
          <path
            d="m309 33 8 23 25 2-20 15 6 25-20-15-21 14 8-24-19-16 25-1Z"
            fill="currentColor"
          />
        </>
      )}
      {index === 1 && (
        <>
          <path
            d="M201 271 72 151C-10 65 110-21 201 76c91-97 210-11 129 75Z"
            fill="currentColor"
          />
          <path
            d="M96 237c87-2 142-50 205-123"
            stroke="var(--art-accent)"
            strokeWidth="27"
            strokeLinecap="round"
          />
          <circle cx="322" cy="261" r="17" fill="var(--art-accent)" />
        </>
      )}
    </svg>
  );
}

export function ParticipatePage() {
  const guide = guides.participate;
  return (
    <div className="join-design-page join-design-story">
      <div className="container">
        <Breadcrumbs current={guide.title} />
        <header className="join-design-intro">
          <h1 tabIndex={-1}>{guide.title}</h1>
          <p>{guide.description}</p>
          <nav className="join-design-jumps" aria-label="참여 방법 바로가기">
            {guide.sections.map((section, index) => (
              <Link
                key={section.id}
                to={`/participate#${section.id}`}
              >
                <span>0{index + 1}</span>
                {section.title}
                <Icon name="arrow" />
              </Link>
            ))}
          </nav>
        </header>
      </div>
      <div className="join-design-sections">
        {guide.sections.map((section, index) => (
          <section
            key={section.id}
            id={section.id}
            tabIndex={-1}
            className={`join-design-section join-design-tone-${index}`}
            aria-labelledby={`join-design-title-${section.id}`}
          >
            <div className="join-design-section-inner">
              <div className="join-design-number" aria-hidden="true">
                0{index + 1}
              </div>
              <div className="join-design-copy">
                <h2 id={`join-design-title-${section.id}`}>{section.title}</h2>
                <p className="join-design-description">{section.text}</p>
                <a className="join-design-link" href={branch.telephone}>지회 전화 {branch.phone} <Icon name="arrow" /></a>
                <p><Link className="text-link" to="/about#contact">지회 연락처 출처 보기</Link></p>
              </div>
              <div className="join-design-visual">
                <ParticipationArt index={index} />
              </div>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
