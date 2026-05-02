import { useMemo, useState } from 'react';
import termsData from './data/terms.json';
import additionalTermsData from './data/additionalTerms.json';
import additionalTerms2Data from './data/additionalTerms2.json';
import { categories } from './data/categories';
import { categoryVisuals, getTermVisual } from './data/visuals';
import type { AstronomyTerm, Category } from './types';

const terms = [
  ...termsData,
  ...additionalTermsData,
  ...additionalTerms2Data,
] as AstronomyTerm[];
const allCategory = '전체';
type CategoryFilter = Category | typeof allCategory;

const categoryTone: Record<Category, string> = {
  '태양계와 천체': 'tone-solar',
  '별과 항성진화': 'tone-star',
  '은하와 성간물질': 'tone-galaxy',
  우주론: 'tone-cosmos',
  관측천문학: 'tone-observe',
  '천체물리 기본 개념': 'tone-physics',
};

function normalize(value: string) {
  return value.trim().toLocaleLowerCase('ko-KR');
}

function matchesTerm(term: AstronomyTerm, query: string) {
  if (!query) return true;

  const haystack = [
    term.koName,
    term.enName,
    term.category,
    term.shortDefinition,
    ...term.aliases,
    ...term.tags,
  ]
    .join(' ')
    .toLocaleLowerCase('ko-KR');

  return haystack.includes(query);
}

function App() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<CategoryFilter>(allCategory);
  const [selectedId, setSelectedId] = useState(terms[0]?.id ?? '');

  const termsById = useMemo(
    () => new Map(terms.map((term) => [term.id, term])),
    [],
  );

  const filteredTerms = useMemo(() => {
    const normalizedQuery = normalize(query);
    return terms
      .filter((term) => category === allCategory || term.category === category)
      .filter((term) => matchesTerm(term, normalizedQuery));
  }, [category, query]);

  const selectedTerm =
    termsById.get(selectedId) ?? filteredTerms[0] ?? terms[0] ?? null;

  const categoryCounts = useMemo(() => {
    return categories.map((item) => ({
      name: item,
      count: terms.filter((term) => term.category === item).length,
    }));
  }, []);

  const featuredTerms = useMemo(
    () =>
      terms
        .filter((term) => term.difficulty === '심화')
        .slice(0, 8),
    [],
  );

  const selectedVisual = selectedTerm ? getTermVisual(selectedTerm) : null;

  const selectTerm = (term: AstronomyTerm) => {
    setSelectedId(term.id);
  };

  return (
    <main className="app-shell">
      <section className="control-panel">
        <div className="brand-row">
          <div>
            <p className="eyebrow">Advanced Astronomy Dictionary</p>
            <h1>천문학 심화 사전</h1>
          </div>
          <div className="term-count" aria-label="수록 용어 수">
            <strong>{terms.length}</strong>
            <span>terms</span>
          </div>
        </div>

        <div className="search-row">
          <label className="search-field">
            <span>검색</span>
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="적색편이, redshift, CMB..."
            />
          </label>
        </div>

        <div className="category-strip" aria-label="분야 필터">
          <button
            className={category === allCategory ? 'active' : ''}
            onClick={() => setCategory(allCategory)}
            type="button"
          >
            전체 <span>{terms.length}</span>
          </button>
          {categoryCounts.map((item) => (
            <button
              className={category === item.name ? 'active' : ''}
              onClick={() => setCategory(item.name)}
              type="button"
              key={item.name}
            >
              {item.name} <span>{item.count}</span>
            </button>
          ))}
        </div>

        <div className="category-map" aria-label="분야 보기">
          {categoryCounts.map((item) => (
            <button
              className={`category-cell ${categoryTone[item.name]}`}
              onClick={() => setCategory(item.name)}
              type="button"
              key={item.name}
            >
              <span>{item.name}</span>
              <strong>{item.count}</strong>
            </button>
          ))}
        </div>

        <div className="visual-gallery" aria-label="분야별 대표 사진">
          {categories.map((item) => {
            const visual = categoryVisuals[item];

            return (
              <button
                type="button"
                className={category === item ? 'active' : ''}
                onClick={() => setCategory(item)}
                key={item}
              >
                <img src={visual.imageUrl} alt={visual.alt} loading="lazy" />
                <span>
                  <strong>{item}</strong>
                  <small>{visual.title}</small>
                </span>
              </button>
            );
          })}
        </div>
      </section>

      <section className="workspace">
        <aside className="term-list" aria-label="용어 목록">
          <div className="section-heading">
            <h2>용어 목록</h2>
            <span>{filteredTerms.length}</span>
          </div>
          {filteredTerms.length > 0 ? (
            <div className="term-stack">
              {filteredTerms.map((term) => (
                <button
                  className={`term-card ${
                    selectedTerm?.id === term.id ? 'selected' : ''
                  }`}
                  onClick={() => selectTerm(term)}
                  type="button"
                  key={term.id}
                >
                  <span className={`category-dot ${categoryTone[term.category]}`} />
                  <span className="term-card-copy">
                    <strong>{term.koName}</strong>
                    <em>{term.enName}</em>
                    <small>{term.shortDefinition}</small>
                  </span>
                  <span className="difficulty">{term.difficulty}</span>
                </button>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <strong>검색 결과가 없습니다.</strong>
              <span>다른 한국어, 영어, 별칭으로 다시 찾아보세요.</span>
            </div>
          )}
        </aside>

        <article className="detail-panel">
          {selectedTerm ? (
            <>
              <div className="detail-topline">
                <span className={`category-pill ${categoryTone[selectedTerm.category]}`}>
                  {selectedTerm.category}
                </span>
                <span className="difficulty-pill">{selectedTerm.difficulty}</span>
              </div>

              <header className="detail-header">
                <h2>{selectedTerm.koName}</h2>
                <p>{selectedTerm.enName}</p>
              </header>

              {selectedVisual ? (
                <figure className="visual-reference">
                  <img src={selectedVisual.imageUrl} alt={selectedVisual.alt} />
                  <figcaption>
                    <strong>{selectedVisual.title}</strong>
                    <span>{selectedVisual.credit}</span>
                    {selectedVisual.sourceUrl ? (
                      <a href={selectedVisual.sourceUrl} target="_blank" rel="noreferrer">
                        출처 보기
                      </a>
                    ) : (
                      <span>개념도</span>
                    )}
                  </figcaption>
                </figure>
              ) : null}

              <section className="definition-block">
                <h3>정의</h3>
                <p>{selectedTerm.shortDefinition}</p>
              </section>

              <section className="definition-block deep">
                <h3>심화 설명</h3>
                <p>{selectedTerm.deepExplanation}</p>
              </section>

              <section className="meta-grid">
                <div>
                  <h3>별칭</h3>
                  <div className="chip-row">
                    {selectedTerm.aliases.map((alias) => (
                      <span key={alias}>{alias}</span>
                    ))}
                  </div>
                </div>
                <div>
                  <h3>태그</h3>
                  <div className="chip-row">
                    {selectedTerm.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                </div>
              </section>

              <section className="related-block">
                <h3>관련 용어</h3>
                <div className="related-grid">
                  {selectedTerm.relatedTermIds.map((id) => {
                    const related = termsById.get(id);
                    if (!related) return null;

                    return (
                      <button
                        type="button"
                        onClick={() => selectTerm(related)}
                        key={id}
                      >
                        <strong>{related.koName}</strong>
                        <span>{related.enName}</span>
                      </button>
                    );
                  })}
                </div>
              </section>
            </>
          ) : (
            <div className="empty-state">
              <strong>선택된 용어가 없습니다.</strong>
              <span>왼쪽 목록에서 용어를 선택하세요.</span>
            </div>
          )}
        </article>

        <aside className="featured-panel" aria-label="핵심 심화 용어">
          <div className="section-heading">
            <h2>심화 핵심</h2>
            <span>{featuredTerms.length}</span>
          </div>
          <div className="featured-stack">
            {featuredTerms.map((term) => (
              <button type="button" onClick={() => selectTerm(term)} key={term.id}>
                <span className={`category-dot ${categoryTone[term.category]}`} />
                <strong>{term.koName}</strong>
                <small>{term.enName}</small>
              </button>
            ))}
          </div>
        </aside>
      </section>
    </main>
  );
}

export default App;
