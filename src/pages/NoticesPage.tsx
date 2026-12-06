import { useEffect, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import { notices } from '../data/content';
import { areaInfo } from '../data/navigation';
import { Breadcrumbs } from '../components/ui/ContentUI';
import { PageIntro } from '../components/ui/PageIntro';
import { CategoryFilter } from '../features/content/CategoryFilter';
import { ContentList } from '../features/content/ContentList';

const categories = [...new Set(notices.map(entry => entry.category))];

function NoticeSearch({ query, category, apply }: {
  query: string;
  category: string;
  apply: (query: string, category: string) => void;
}) {
  const input = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (input.current) input.current.value = query;
  }, [query]);
  const searchText = () => input.current?.value.trim() || '';
  return (
    <form className="notice-search" role="search" aria-label="공지 검색"
      onSubmit={event => { event.preventDefault(); apply(searchText(), category); }}>
      <CategoryFilter label="공지 구분" options={categories} selected={category}
        onSelect={next => apply(searchText(), next)} />
      <label className="notice-query">
        검색어
        <input ref={input} type="search" defaultValue={query} placeholder="제목, 내용, 기관명 검색" />
      </label>
      <button className="search-submit" type="submit">검색</button>
      <button type="button" className="search-clear" onClick={() => {
        if (input.current) input.current.value = '';
        apply('', '');
        input.current?.focus();
      }}>초기화</button>
    </form>
  );
}

export function NoticesPage() {
  const [params, setParams] = useSearchParams();
  const query = params.get('q') || '';
  const category = params.get('category') || '';
  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const visible = notices.filter(entry => {
    const text = [entry.title, entry.summary, entry.body, entry.publisher, entry.period, entry.date].join(' ').toLowerCase();
    return (!category || entry.category === category) && terms.every(term => text.includes(term));
  });
  function apply(value: string, kind: string) {
    const next = new URLSearchParams();
    if (kind) next.set('category', kind);
    if (value) next.set('q', value);
    setParams(next);
  }
  return (
    <div className="container interior-page listing-page listing-news">
      <Breadcrumbs current={areaInfo.news.title} />
      <PageIntro {...areaInfo.news} eyebrow="의정부시지회" icon="calendar" tone="peach" />
      <NoticeSearch query={query} category={category} apply={apply} />
      <section aria-labelledby="notice-heading">
        <div className="results-heading">
          <h2 id="notice-heading">{query ? '검색 결과' : category || '전체 공지'}</h2>
          <p role="status">{visible.length}건</p>
        </div>
        {visible.length ? <ContentList entries={visible} search={params.size ? `?${params}` : ''} /> : (
          <div className="notice-empty">
            <h3>일치하는 공지가 없습니다.</h3>
            <p>검색어를 줄이거나 공지 구분을 바꿔 보세요.</p>
            <button className="button button-secondary" onClick={() => apply('', '')}>전체 공지 보기</button>
          </div>
        )}
      </section>
    </div>
  );
}
