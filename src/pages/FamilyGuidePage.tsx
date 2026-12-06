import { useSearchParams } from 'react-router-dom';
import { Breadcrumbs, EmptyState } from '../components/ui/ContentUI';
import { PageIntro } from '../components/ui/PageIntro';
import { LifeStageArtwork } from '../components/ui/LifeStageArtwork';
import { Icon } from '../components/ui/Icon';
import { CategoryFilter } from '../features/content/CategoryFilter';
import { SupportCard, SupportHelp } from '../features/support/SupportCard';
import { learningMaterials } from '../data/content';
import { areaInfo, lifeStages } from '../data/navigation';
const topics = [...new Set(learningMaterials.map(item => item.topic))];
const publishers = [...new Set(learningMaterials.map(item => item.publisher))];

const stageHints = [
  '취학 전 교육·발달재활',
  '초등 입학·방과후',
  '진로 탐색·졸업 준비',
  '낮 활동·자립 준비',
  '모든 나이의 가족 상담·휴식',
];

export function FamilyGuidePage() {
  const [params, setParams] = useSearchParams();
  const stage = params.get('stage') || '';
  const topic = params.get('topic') || '';
  const publisher = params.get('publisher') || '';
  const entries = learningMaterials.filter(
    (entry) =>
      (!stage || entry.stage === stage) &&
      (!topic || entry.topic === topic) &&
      (!publisher || entry.publisher === publisher),
  );
  const select = (key: string, value: string) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next);
  };
  const selected = [stage, topic, publisher].filter(Boolean);
  return (
    <div className="container interior-page support-page">
      <Breadcrumbs current={areaInfo.support.title} />
      <PageIntro
        eyebrow="의정부시지회"
        title={areaInfo.support.title}
        description={areaInfo.support.description}
        icon="book"
      />
      <section className="support-finder" aria-labelledby="finder-title">
        <div className="finder-heading">
          <div>
            <p className="eyebrow">자료 찾기</p>
            <h2 id="finder-title">자녀의 시기에 맞는 자료 찾기</h2>
          </div>
          <span className="finder-hint">
            <Icon name="filter" />
            선택한 조건이 바로 반영됩니다
          </span>
        </div>
        <fieldset className="stage-fieldset">
          <legend>
            <span className="step-number">01</span>어느 시기의 정보를 찾으세요?
          </legend>
          <div className="stage-helper">
            <p>정보가 필요한 생애주기를 한 가지 선택해 주세요.</p>
            <label className="all-stages">
              <input
                type="radio"
                name="life-stage"
                value=""
                checked={!stage}
                onChange={() => select('stage', '')}
              />
              모든 시기
            </label>
          </div>
          <div className="stage-options">
            {lifeStages.map((value, index) => (
              <label
                className={`stage-option ${stage === value ? 'selected' : ''}`}
                key={value}
              >
                <input
                  type="radio"
                  name="life-stage"
                  value={value}
                  checked={stage === value}
                  onChange={() => select('stage', value)}
                />
                <LifeStageArtwork index={index} />
                <span className="stage-option-title">{value}</span>
                <span className="stage-option-hint">{stageHints[index]}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <div className="support-filter-row">
          <div>
            <h2>
              <span className="step-number">02</span>어떤 자료를 찾으세요?
            </h2>
            <p>잘 모르겠다면 ‘전체’로 두어도 됩니다.</p>
          </div>
          <CategoryFilter
            label="자료 주제"
            options={topics}
            selected={topic}
            onSelect={(value) => select('topic', value)}
          />
          <CategoryFilter
            label="발행기관"
            options={publishers}
            selected={publisher}
            onSelect={(value) => select('publisher', value)}
          />
        </div>
        <div className="applied-filters">
          <div>
            <span className="applied-label">선택한 조건</span>
            {selected.length ? (
              <ul>
                {selected.map((value) => (
                  <li key={value}>{value}</li>
                ))}
              </ul>
            ) : (
              <span>전체 자료</span>
            )}
          </div>
          <button
            className="reset-filter"
            onClick={() => setParams({})}
            disabled={!selected.length}
          >
            <Icon name="reset" />
            조건 초기화
          </button>
        </div>
        <div className="finder-bottom">
          <p role="status" aria-live="polite">
            선택한 조건의 자료 <strong>{entries.length}건</strong>
          </p>
          <button
            className="results-jump"
            onClick={() => {
              const title = document.getElementById('support-results-title');
              title?.focus();
              title?.scrollIntoView({ block: 'start' });
            }}
          >
            자료 확인하기 <Icon name="arrow" />
          </button>
        </div>
      </section>
      <div className="support-results-layout">
        <section aria-labelledby="support-results-title">
          <div className="results-heading">
            <div>
              <p className="eyebrow">지금 살펴볼 정보</p>
              <h2 id="support-results-title" tabIndex={-1}>
                찾은 자료 <span>{entries.length}</span>
              </h2>
            </div>
          </div>
          {entries.length ? (
            <ul className="support-card-grid">
              {entries.map((entry) => (
                <li key={entry.id}>
                  <SupportCard
                    entry={entry}
                    search={params.size ? `?${params}` : ''}
                  />
                </li>
              ))}
            </ul>
          ) : (
            <EmptyState onReset={() => setParams({})} />
          )}
        </section>
        <SupportHelp />
      </div>
    </div>
  );
}
