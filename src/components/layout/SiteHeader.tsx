import { useRef, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Icon } from '../ui/Icon';
import { SiteNavigation } from './SiteNavigation';
import regionalLogo from '../../../docs/경기도장애인부모연대.svg';

export function SiteHeader({ isHome = false }: { isHome?: boolean }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuRef = useRef<HTMLButtonElement>(null);
  return (
    <header
      className={`site-header${isHome ? ' site-header-home' : ''}`}
      onKeyDown={(event) => {
        if (event.key === 'Escape' && mobileOpen) {
          setMobileOpen(false);
          menuRef.current?.focus();
        }
      }}
    >
      <div className="header-main container">
        <Link className="brand" to="/" aria-label="사단법인 경기장애인부모연대 의정부시지회 홈">
          <span className="brand-logo-frame">
            <img className="brand-logo" src={regionalLogo} alt="경기도장애인부모연대" />
          </span>
          <span className="brand-copy">
            <span className="brand-location"><span className="brand-legal-form">사단법인 </span>경기장애인부모연대</span>
            <span className="brand-name">
              의정부시지회
            </span>
          </span>
        </Link>
        <SiteNavigation
          mobileOpen={mobileOpen}
          closeMobile={() => setMobileOpen(false)}
        />
        <div className="header-actions">
          <NavLink className="membership-link" to="/participate" onClick={() => setMobileOpen(false)} aria-label="후원·회원 안내">
            <span>후원·회원<span className="membership-suffix"> 안내</span></span>
          </NavLink>
          <button
            ref={menuRef}
            className="icon-button menu-toggle"
            aria-label={mobileOpen ? '전체 메뉴 닫기' : '전체 메뉴 열기'}
            aria-expanded={mobileOpen}
            aria-controls="site-navigation"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            <Icon name={mobileOpen ? 'close' : 'menu'} />
          </button>
        </div>
      </div>
    </header>
  );
}
