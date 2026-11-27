import { useState, useCallback } from 'react';
import { EDITORIAL_LOOKS } from '../data/looks';
import { useOrbitAnimation } from '../hooks/useOrbitAnimation';
import './HeroSection.css';

/** Number of outfit cards on the orbit */
const CARD_COUNT = EDITORIAL_LOOKS.length;

export function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [bagCount, setBagCount] = useState(0);

  const activeLook = EDITORIAL_LOOKS[activeIndex];
  const totalCountLabel = String(CARD_COUNT).padStart(2, '0');
  const activeIndexLabel = String(activeLook.index).padStart(2, '0');

  /* ── Orbit animation & shared ellipse geometry ──────────── */
  const {
    heroRef,
    containerRef,
    svgRef,
    ellipseRef,
    cardRefs,
    onCardPointerEnter,
    onCardPointerLeave,
    setKeyboardPaused,
  } = useOrbitAnimation({
    itemCount: CARD_COUNT,
    durationMs: 30_000,
    direction: 'ccw',
    centerXRatio: 0.485,
    centerYRatio: 0.44,
    radiusXRatio: 0.275,
    radiusYRatio: 0.125,
    tiltDeg: -19,
    initialPhase: -Math.PI / 2,
    scaleFront: 1.08,
    scaleRear: 0.78,
    opacityFront: 1.0,
    opacityRear: 0.80,
    modelZIndex: 10,
  });

  /* ── Handlers ───────────────────────────────────────────── */
  const handleAddLookToBag = () => {
    setBagCount((prev) => prev + 1);
  };

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % CARD_COUNT);
  }, []);

  const handleCardSelect = useCallback((idx: number) => {
    setActiveIndex(idx);
  }, []);

  /* Pause orbit only on keyboard-initiated focus (:focus-visible) */
  const handleCardFocus = useCallback(
    (e: React.FocusEvent<HTMLButtonElement>) => {
      if (e.currentTarget.matches(':focus-visible')) {
        setKeyboardPaused(true);
      }
    },
    [setKeyboardPaused],
  );

  const handleCardBlur = useCallback(() => {
    setKeyboardPaused(false);
  }, [setKeyboardPaused]);

  return (
    <section ref={heroRef} className="serene-hero" aria-label="Featured Collection">
      <div className="serene-hero__grid">
        {/* Zone 1: Left Collection Information */}
        <div className="serene-hero__zone-left-info">
          <div className="serene-hero__collection-info" aria-label="Collection information">
            <div className="serene-hero__look-meta">
              <span className="serene-hero__look-number">
                LOOK {activeIndexLabel} / {totalCountLabel}
              </span>
              <span className="serene-hero__meta-sep" aria-hidden="true">
                ·
              </span>
              <span className="serene-hero__capsule">{activeLook.collection.capsule}</span>
            </div>

            <h1 className="serene-hero__title">{activeLook.name}</h1>
            <p className="serene-hero__description">{activeLook.collection.description}</p>

            <div className="serene-hero__summary">
              <div className="serene-hero__summary-item">
                <span className="serene-hero__summary-label">Total</span>
                <span className="serene-hero__summary-value">
                  {activeLook.collection.totalPrice}
                </span>
              </div>
              <span className="serene-hero__summary-divider" aria-hidden="true" />
              <div className="serene-hero__summary-item">
                <span className="serene-hero__summary-label">Ensemble</span>
                <span className="serene-hero__summary-value">
                  {activeLook.collection.products.length} pieces
                </span>
              </div>
            </div>

            <div className="serene-hero__button-group">
              <button
                type="button"
                className="serene-hero__bag-btn"
                onClick={handleAddLookToBag}
              >
                <span>Add to bag</span>
                {bagCount > 0 && (
                  <span className="serene-hero__bag-count">({bagCount})</span>
                )}
              </button>
              <button
                type="button"
                className="serene-hero__next-btn"
                onClick={handleNext}
              >
                <span>Next </span>
                <span className="icon-arrow">▶</span>
              </button>
            </div>
          </div>
        </div>

        {/* Zones 2, 3, 4: Orbital Stage */}
        <div className="serene-hero__orbital-stage">
          {/* Visible tilted ellipse line — synchronized in pixel coordinates by hook */}
          <svg
            ref={svgRef}
            className="serene-hero__orbit-svg"
            aria-hidden="true"
          >
            <ellipse
              ref={ellipseRef}
              className="serene-hero__orbit-path"
            />
          </svg>

          {/* Editorial Backdrop Headline */}
          <div className="serene-hero__backdrop-headline" aria-hidden="true">
            <span>One wardrobe.</span>
            <span>Six moods.</span>
          </div>

          {/* Zone 3: Central Fashion Model (middle stacking layer z-index: 10) */}
          <div className="serene-hero__model-zone">
            {EDITORIAL_LOOKS.map((look, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <img
                  key={look.id}
                  src={look.modelImage}
                  alt={`${look.name} — ${look.subtitle}`}
                  className={`serene-hero__model-img ${
                    isSelected ? 'serene-hero__model-img--active' : ''
                  }`}
                  aria-hidden={!isSelected}
                />
              );
            })}
          </div>

          {/* Zones 2 & 4: Animated Orbital Outfit Cards */}
          <div
            className="serene-hero__orbit-cards"
            ref={containerRef}
            role="listbox"
            aria-label="Select a look"
          >
            {EDITORIAL_LOOKS.map((look, idx) => {
              const isSelected = idx === activeIndex;
              const lookNum = String(look.index).padStart(2, '0');

              return (
                <div
                  key={look.id}
                  ref={(el) => {
                    cardRefs.current[idx] = el;
                  }}
                  className="orbit-card__wrapper"
                  onPointerEnter={onCardPointerEnter}
                  onPointerLeave={onCardPointerLeave}
                >
                  <button
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    onClick={() => handleCardSelect(idx)}
                    onFocus={handleCardFocus}
                    onBlur={handleCardBlur}
                    className={`orbit-card ${
                      isSelected ? 'orbit-card--active' : 'orbit-card--quiet'
                    }`}
                  >
                    <div className="orbit-card__header">
                      <span className="orbit-card__index">{lookNum}</span>
                      <span className="orbit-card__name">{look.name}</span>
                    </div>
                    <div className="orbit-card__media">
                      <img
                        src={look.outfitImage}
                        alt={`${look.name} outfit`}
                        className="orbit-card__img"
                      />
                    </div>
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Zone 5: Right Product Information (NOW WEARING) */}
        <div className="serene-hero__zone-right-info">
          <aside className="serene-hero__now-wearing" aria-label="Now wearing">
            <span className="serene-hero__panel-eyebrow">NOW WEARING</span>
            <h2 className="serene-hero__panel-title">{activeLook.name}</h2>
            <ul className="serene-hero__product-list">
              {activeLook.collection.products.map((product) => (
                <li key={product.name} className="serene-hero__product-item">
                  <span className="serene-hero__product-name">{product.name}</span>
                  <span className="serene-hero__product-price">{product.price}</span>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </div>
    </section>
  );
}
