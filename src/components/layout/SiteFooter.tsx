import { Link } from 'react-router-dom';
import { branch } from '../../data/guides';

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div>
          <Link className="footer-brand" to="/">{branch.name}</Link>
          <dl className="footer-contact">
            <div><dt>법인 전화</dt><dd><a href={branch.telephone}>{branch.phone}</a></dd></div>
            <div><dt>주간활동 장소</dt><dd>{branch.facilityAddress}</dd></div>
          </dl>
        </div>
        <nav aria-label="지회 이용 안내">
          <h2>지회 이용 안내</h2>
          <Link to="/about#directions">방문 안내</Link>
          <Link to="/participate">후원·회원 안내</Link>
          <a href="https://cafe.daum.net/ujbbumo1004">지회 다음 카페 ↗</a>
        </nav>
        <nav aria-label="관련 단체">
          <h2>관련 단체</h2>
          <a href="https://www.bumo.or.kr/">전국장애인부모연대 ↗</a>
          <a href="http://ggbumo.or.kr/">경기장애인부모연대 ↗</a>
        </nav>
      </div>
    </footer>
  );
}
