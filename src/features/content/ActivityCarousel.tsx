import { useEffect, useRef, useState } from 'react';
import type { Activity } from '../../types/content';
import { Icon } from '../../components/ui/Icon';
import { ActivityGrid } from './ActivityGrid';

function move(view: HTMLDivElement, step: number) {
  const limit = view.scrollWidth - view.clientWidth;
  const stops = [0, ...Array.from(view.querySelectorAll('li')).map(item => Math.min(item.offsetLeft, limit)), limit];
  const next = step > 0
    ? stops.find(left => left > view.scrollLeft + 3) ?? 0
    : stops.reverse().find(left => left < view.scrollLeft - 3) ?? limit;
  view.scrollTo({ left: next, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
}

export function ActivityCarousel({ entries }: { entries: Activity[] }) {
  const viewport = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [interacting, setInteracting] = useState(false);
  useEffect(() => {
    if (paused || interacting) return;
    const timer = window.setInterval(() => {
      if (!document.hidden && viewport.current && !viewport.current.contains(document.activeElement)) move(viewport.current, 1);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [paused, interacting]);
  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    function onChange() { if (media.matches) setPaused(true); }
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);
  function manualMove(step: number) {
    setPaused(true);
    if (viewport.current) move(viewport.current, step);
  }
  return (
    <section aria-labelledby="gallery-title" className="archive-gallery"
      onMouseEnter={() => setInteracting(true)} onMouseLeave={() => setInteracting(false)}>
      <div className="gallery-heading"><h2 id="gallery-title">최근 활동</h2>
        <div className="gallery-controls">
          <button type="button" aria-label={paused ? '자동 넘김 시작' : '자동 넘김 정지'} onClick={() => setPaused(!paused)}>
            <span aria-hidden="true">{paused ? '▶' : 'Ⅱ'}</span>
          </button>
          <button type="button" aria-label="이전 활동" onClick={() => manualMove(-1)}><Icon name="arrow" className="previous" /></button>
          <button type="button" aria-label="다음 활동" onClick={() => manualMove(1)}><Icon name="arrow" /></button>
        </div>
      </div>
      <div ref={viewport} className="gallery-viewport" onFocus={() => setPaused(true)} onTouchStart={() => setPaused(true)}>
        <ActivityGrid entries={entries} search="" />
      </div>
    </section>
  );
}
