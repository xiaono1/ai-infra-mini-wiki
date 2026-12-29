import { useEffect, useMemo, useState, type CSSProperties } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, BookOpen, Check, Clock, RotateCcw } from 'lucide-react';
import { READING_PATHS } from '../data/paths';
import { ALL_TERMS, TERM_MAP } from '../data/terms';
import { CATEGORY_MAP } from '../data/categories';
import { getReadTerms } from '../data/progress';

const READ_STORAGE_KEY = 'ai-infra-mini-wiki:read-terms:v1';

export function PathsPage() {
  const location = useLocation();
  const [readTerms, setReadTerms] = useState<Set<string>>(() => getReadTerms());
  const [activePathId, setActivePathId] = useState<string>(() => {
    const hashId = location.hash.replace(/^#/, '');
    if (hashId && READING_PATHS.some((p) => p.id === hashId)) {
      return hashId;
    }
    return READING_PATHS[0]?.id ?? '';
  });

  useEffect(() => {
    const syncReadProgress = () => setReadTerms(getReadTerms());
    window.addEventListener('focus', syncReadProgress);
    window.addEventListener('storage', syncReadProgress);
    return () => {
      window.removeEventListener('focus', syncReadProgress);
      window.removeEventListener('storage', syncReadProgress);
    };
  }, []);

  useEffect(() => {
    const hashId = location.hash.replace(/^#/, '');
    if (!hashId) return;
    const target = document.getElementById(hashId);
    if (target) {
      setActivePathId(hashId);
      requestAnimationFrame(() => {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }
  }, [location.hash]);

  const pathStats = useMemo(() => {
    const uniqueSlugs = new Set<string>();
    const perPath = READING_PATHS.map((path) => {
      let totalMinutes = 0;
      let readCount = 0;
      let firstUnreadIndex = -1;

      path.steps.forEach((step, index) => {
        uniqueSlugs.add(step.slug);
        const term = TERM_MAP[step.slug];
        if (term) {
          totalMinutes += term.readingMinutes;
        }
        if (readTerms.has(step.slug)) {
          readCount += 1;
        } else if (firstUnreadIndex === -1) {
          firstUnreadIndex = index;
        }
      });

      const isComplete = readCount === path.steps.length && path.steps.length > 0;
      const nextIndex = firstUnreadIndex === -1 ? 0 : firstUnreadIndex;
      const nextSlug = path.steps[nextIndex]?.slug ?? path.steps[0]?.slug ?? '';
      const progressPercent =
        path.steps.length > 0 ? Math.round((readCount / path.steps.length) * 100) : 0;

      return {
        path,
        totalMinutes,
        readCount,
        isComplete,
        nextIndex,
        nextSlug,
        progressPercent,
      };
    });

    let uniqueReadCount = 0;
    uniqueSlugs.forEach((slug) => {
      if (readTerms.has(slug)) uniqueReadCount += 1;
    });

    return {
      perPath,
      uniqueTermCount: uniqueSlugs.size,
      uniqueReadCount,
    };
  }, [readTerms]);

  const handleJumpToPath = (pathId: string) => {
    setActivePathId(pathId);
    const el = document.getElementById(pathId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleResetProgress = () => {
    try {
      window.localStorage.removeItem(READ_STORAGE_KEY);
    } catch {
      // Ignore storage errors in restricted environments
    }
    setReadTerms(new Set());
  };

  return (
    <div className="container paths-page">
      {/* Editorial Hero */}
      <section className="hero-section paths-hero">
        <div className="hero-eyebrow">
          <span>READING PATHS · 专题阅读路线</span>
        </div>
        <h1 className="hero-title paths-title">专题阅读路线</h1>
        <p className="hero-subtitle paths-subtitle">
          将全站 {ALL_TERMS.length} 个 AI Infra 词条编织为 {READING_PATHS.length}{' '}
          条循序渐进的专题脉络。不必零散查词，按路线从第一性原理串联起推理请求流、硬件协同架构、万卡训练墙与解码加速的完整心智模型。
        </p>

        <div
          className="paths-hero-meta"
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 16,
            marginTop: 28,
          }}
        >
          <div className="hero-stats">
            <span className="hero-stat-item">
              <strong>{READING_PATHS.length}</strong> 条专题路线
            </span>
            <span className="hero-stat-item">
              <strong>{pathStats.uniqueTermCount}</strong> 篇串联词条
            </span>
            <span className="hero-stat-item">
              <strong>
                {pathStats.uniqueReadCount}/{pathStats.uniqueTermCount}
              </strong>{' '}
              路线词条已读
            </span>
          </div>

          {readTerms.size > 0 && (
            <button
              type="button"
              className="paths-reset-btn"
              onClick={handleResetProgress}
            >
              <RotateCcw size={13} strokeWidth={1.8} />
              重置阅读进度
            </button>
          )}
        </div>
      </section>

      {/* Interactive Path Switcher / Jump Pills */}
      <nav className="paths-jump-nav" aria-label="快速跳转专题路线">
        <div
          className="paths-jump-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: 12,
          }}
        >
          {pathStats.perPath.map(({ path, readCount, isComplete }) => {
            const isActive = activePathId === path.id;
            return (
              <button
                key={path.id}
                type="button"
                className={`paths-jump-pill ${isActive ? 'active' : ''} ${
                  isComplete ? 'is-complete' : ''
                }`}
                style={{ '--path-accent': path.accentColor } as CSSProperties}
                onClick={() => handleJumpToPath(path.id)}
              >
                <span className="paths-jump-top">
                  <span
                    className="paths-jump-num"
                    style={{ color: path.accentColor }}
                  >
                    {path.number}
                  </span>
                  <span className="paths-jump-progress">
                    {isComplete ? (
                      <>
                        <Check size={12} strokeWidth={2.2} />
                        已完成
                      </>
                    ) : (
                      `${readCount}/${path.steps.length} 已读`
                    )}
                  </span>
                </span>
                <span className="paths-jump-title">{path.title}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Reading Path Sections */}
      <div className="paths-list">
        {pathStats.perPath.map(
          ({
            path,
            totalMinutes,
            readCount,
            isComplete,
            nextIndex,
            nextSlug,
            progressPercent,
          }) => {
            const ctaLabel =
              readCount === 0
                ? '从第 1 步开始阅读'
                : isComplete
                  ? '重新从第 1 步温习'
                  : `继续阅读第 ${nextIndex + 1} 步`;

            return (
              <section
                key={path.id}
                id={path.id}
                className="paths-section"
                style={
                  {
                    '--path-accent': path.accentColor,
                    scrollMarginTop: 84,
                  } as CSSProperties
                }
              >
                {/* Path Header Card */}
                <div className="paths-card-header">
                  <div
                    className="paths-card-top"
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 12,
                    }}
                  >
                    <div
                      className="paths-card-eyebrow"
                      style={{
                        display: 'inline-flex',
                        flexWrap: 'wrap',
                        alignItems: 'center',
                        gap: 8,
                      }}
                    >
                      <span
                        className="paths-card-number"
                        style={{ color: path.accentColor }}
                      >
                        PATH {path.number}
                      </span>
                      <span className="paths-card-sep" aria-hidden="true">
                        ·
                      </span>
                      <span className="paths-card-en">{path.enTitle}</span>
                    </div>
                    <span className="paths-audience-tag">{path.audience}</span>
                  </div>

                  <h2 className="paths-card-title">{path.title}</h2>
                  <p className="paths-card-desc">{path.description}</p>

                  <div
                    className="paths-card-footer"
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 16,
                    }}
                  >
                    <div
                      className="paths-card-metrics"
                      style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        alignItems: 'center',
                        gap: 18,
                      }}
                    >
                      <span
                        className="paths-metric-item"
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 6,
                        }}
                      >
                        <BookOpen size={14} strokeWidth={1.7} />
                        {path.steps.length} 步词条
                      </span>
                      <span
                        className="paths-metric-item"
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 6,
                        }}
                      >
                        <Clock size={14} strokeWidth={1.7} />
                        约 {totalMinutes} 分钟
                      </span>
                      <div
                        className="paths-progress-wrap"
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 10,
                        }}
                      >
                        <span className="paths-progress-text">
                          {readCount}/{path.steps.length} 已读
                        </span>
                        <div
                          className="paths-progress-track"
                          role="progressbar"
                          aria-valuenow={readCount}
                          aria-valuemin={0}
                          aria-valuemax={path.steps.length}
                          aria-label={`${path.title}阅读进度`}
                          style={{
                            width: 108,
                            height: 4,
                            borderRadius: 999,
                            overflow: 'hidden',
                            backgroundColor: 'var(--border-hairline)',
                          }}
                        >
                          <div
                            className="paths-progress-fill"
                            style={{
                              height: '100%',
                              borderRadius: 999,
                              width: `${progressPercent}%`,
                              backgroundColor: path.accentColor,
                            }}
                          />
                        </div>
                      </div>
                    </div>

                    <Link
                      to={`/term/${nextSlug}?path=${path.id}`}
                      className="paths-cta"
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 8,
                      }}
                    >
                      <span>{ctaLabel}</span>
                      <ArrowRight size={15} strokeWidth={1.8} />
                    </Link>
                  </div>
                </div>

                {/* Numbered Vertical Timeline */}
                <ol
                  className="paths-timeline"
                  style={{ listStyle: 'none', margin: 0, padding: 0 }}
                >
                  {path.steps.map((step, index) => {
                    const term = TERM_MAP[step.slug];
                    if (!term) return null;
                    const category = CATEGORY_MAP[term.category];
                    const isRead = readTerms.has(step.slug);
                    const isLast = index === path.steps.length - 1;
                    const stepNumber = String(index + 1).padStart(2, '0');

                    return (
                      <li
                        key={`${path.id}-${step.slug}`}
                        className="paths-step-item"
                      >
                        <Link
                          to={`/term/${step.slug}?path=${path.id}`}
                          className={`paths-step ${isRead ? 'is-read' : ''}`}
                          style={{
                            display: 'grid',
                            gridTemplateColumns: '32px minmax(0, 1fr)',
                            gap: 16,
                          }}
                        >
                          <div
                            className="paths-step-rail"
                            aria-hidden="true"
                            style={{
                              display: 'flex',
                              flexDirection: 'column',
                              alignItems: 'center',
                            }}
                          >
                            <span className="paths-step-node">
                              {isRead ? (
                                <Check size={13} strokeWidth={2.4} />
                              ) : (
                                stepNumber
                              )}
                            </span>
                            {!isLast && <span className="paths-step-line" />}
                          </div>

                          <div className="paths-step-body">
                            <div
                              className="paths-step-head"
                              style={{
                                display: 'flex',
                                flexWrap: 'wrap',
                                alignItems: 'baseline',
                                justifyContent: 'space-between',
                                gap: 12,
                              }}
                            >
                              <div
                                className="paths-step-titles"
                                style={{
                                  display: 'flex',
                                  flexWrap: 'wrap',
                                  alignItems: 'baseline',
                                  gap: 10,
                                }}
                              >
                                <span className="paths-step-title">
                                  {term.title}
                                </span>
                                {term.zhTitle && (
                                  <span className="paths-step-zh">
                                    {term.zhTitle}
                                  </span>
                                )}
                              </div>

                              <div
                                className="paths-step-meta"
                                style={{
                                  display: 'inline-flex',
                                  flexWrap: 'wrap',
                                  alignItems: 'center',
                                  gap: 12,
                                }}
                              >
                                {category && (
                                  <span
                                    className="paths-step-cat"
                                    style={{
                                      display: 'inline-flex',
                                      alignItems: 'center',
                                      gap: 6,
                                    }}
                                  >
                                    <span
                                      className="pill-dot"
                                      style={{
                                        backgroundColor: category.accentColor,
                                      }}
                                    />
                                    {category.shortName}
                                  </span>
                                )}
                                <span className="paths-step-time">
                                  {term.readingMinutes} min
                                </span>
                                {isRead && (
                                  <span className="paths-step-read-tag">
                                    已读
                                  </span>
                                )}
                                <span
                                  className="paths-step-arrow"
                                  aria-hidden="true"
                                >
                                  <ArrowRight size={15} strokeWidth={1.6} />
                                </span>
                              </div>
                            </div>

                            <p className="paths-step-note">{step.note}</p>
                          </div>
                        </Link>
                      </li>
                    );
                  })}
                </ol>
              </section>
            );
          }
        )}
      </div>
    </div>
  );
}
