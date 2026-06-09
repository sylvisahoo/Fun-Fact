import { useState, useEffect, useCallback } from 'react';
import { facts } from './data/facts';

function App() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [direction, setDirection] = useState(null); // 'next' | 'prev' | null

  const totalFacts = facts.length;

  const handleNext = useCallback(() => {
    if (currentIndex < totalFacts - 1 && !isTransitioning) {
      setIsTransitioning(true);
      setDirection('next');
      setTimeout(() => {
        setCurrentIndex((prevIndex) => prevIndex + 1);
        setIsTransitioning(false);
        setDirection(null);
      }, 400);
    }
  }, [currentIndex, isTransitioning, totalFacts]);

  const handlePrev = useCallback(() => {
    if (currentIndex > 0 && !isTransitioning) {
      setIsTransitioning(true);
      setDirection('prev');
      setTimeout(() => {
        setCurrentIndex((prevIndex) => prevIndex - 1);
        setIsTransitioning(false);
        setDirection(null);
      }, 400);
    }
  }, [currentIndex, isTransitioning]);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'ArrowRight' || event.key === 'Right') {
        handleNext();
      } else if (event.key === 'ArrowLeft' || event.key === 'Left') {
        handlePrev();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [handleNext, handlePrev]);

  return (
    <div className="app-container">
      <header className="app-header">
        <h1 className="app-title">Fun Factor</h1>
        <p className="app-subtitle">Daily dose of interesting facts</p>
      </header>

      <main className="card-stack-container">
        {totalFacts > 0 ? (
          Array.from({ length: totalFacts }).map((_, i) => {
            const isVisible = i >= currentIndex - 1 && i <= currentIndex + 3;
            if (!isVisible) return null;

            let cardClass = "";
            let zIndex = 0;

            if (isTransitioning) {
              if (direction === 'next') {
                if (i === currentIndex) {
                  cardClass = "card-hidden swap-out-next";
                  zIndex = 4;
                } else if (i === currentIndex + 1) {
                  cardClass = "card-active";
                  zIndex = 3;
                } else if (i === currentIndex + 2) {
                  cardClass = "card-stacked-1";
                  zIndex = 2;
                } else if (i === currentIndex + 3) {
                  cardClass = "card-stacked-2";
                  zIndex = 1;
                } else {
                  cardClass = "card-hidden";
                  zIndex = 0;
                }
              } else if (direction === 'prev') {
                if (i === currentIndex - 1) {
                  cardClass = "card-active";
                  zIndex = 3;
                } else if (i === currentIndex) {
                  cardClass = "card-stacked-1";
                  zIndex = 2;
                } else if (i === currentIndex + 1) {
                  cardClass = "card-stacked-2";
                  zIndex = 1;
                } else {
                  cardClass = "card-hidden";
                  zIndex = 0;
                }
              }
            } else {
              if (i === currentIndex) {
                cardClass = "card-active";
                zIndex = 3;
              } else if (i === currentIndex + 1) {
                cardClass = "card-stacked-1";
                zIndex = 2;
              } else if (i === currentIndex + 2) {
                cardClass = "card-stacked-2";
                zIndex = 1;
              } else if (i === currentIndex - 1) {
                cardClass = "card-hidden swap-in-prev";
                zIndex = 0;
              } else {
                cardClass = "card-hidden";
                zIndex = 0;
              }
            }

            const cardProgress = ((i + 1) / totalFacts) * 100;

            return (
              <div
                key={i}
                className={`fact-card ${cardClass}`}
                style={{ zIndex }}
                role="region"
                aria-live={i === currentIndex ? "polite" : "off"}
                aria-label={`Fun Fact Card ${i + 1}`}
              >
                <div className="progress-bar-container">
                  <div 
                    className="progress-bar-fill" 
                    style={{ width: `${cardProgress}%` }}
                    role="progressbar"
                    aria-valuenow={i + 1}
                    aria-valuemin="1"
                    aria-valuemax={totalFacts}
                  />
                </div>

                <span className="quote-icon" aria-hidden="true">“</span>

                <div className="fact-content-wrapper">
                  <p className="fact-text">{facts[i]}</p>
                </div>

                <div className="fact-badge">
                  FACT {i + 1} OF {totalFacts}
                </div>
              </div>
            );
          })
        ) : (
          <div 
            className="fact-card card-active"
            role="region"
            aria-live="polite"
            aria-label="No facts available"
          >
            <span className="quote-icon" aria-hidden="true">“</span>
            <div className="fact-content-wrapper">
              <p className="fact-text">No facts available at the moment.</p>
            </div>
          </div>
        )}
      </main>

      <div className="navigation-container">
        <button
          id="prev-btn"
          className="nav-button"
          onClick={handlePrev}
          disabled={currentIndex === 0 || totalFacts === 0}
          aria-label="Previous fun fact"
        >
          <span>←</span> Previous
        </button>
        <button
          id="next-btn"
          className="nav-button nav-button-primary"
          onClick={handleNext}
          disabled={currentIndex === totalFacts - 1 || totalFacts === 0}
          aria-label="Next fun fact"
        >
          Next <span>→</span>
        </button>
      </div>

      <div className="keyboard-hint">
        <span>Tip: Use</span>
        <kbd className="key-badge">←</kbd>
        <span>and</span>
        <kbd className="key-badge">→</kbd>
        <span>arrow keys to navigate</span>
      </div>
    </div>
  );
}

export default App;
