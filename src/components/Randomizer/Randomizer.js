import React, { useState } from 'react';
import './Randomizer.css';
import ArrayProvider from './RandomizerItemProvider';

const Randomizer = ({  }) => {
    const [result, setResult] = useState(null);
    const [showResult, setShowResult] = useState(false);
    const items = ArrayProvider.getArrayByKey("Horror");

    const handleRandomize = () => {

        const randomIndex = Math.floor(Math.random() * items.length);
        const randomItem = items[randomIndex];

        setResult({
            index: randomIndex,
            item: randomItem
        });
        setShowResult(true);
    };

    const isImageUrl = (str) => {
        if (typeof str !== 'string') return false;
        return str.match(/\.(jpeg|jpg|gif|png|svg|webp)$/i) ||
            str.startsWith('data:image') ||
            str.startsWith('http');
    };

    return (
        <div className="randomizer-container">
            <button
                className="randomizer-button"
                onClick={handleRandomize}
            >
                ↻ Случайный выбор
            </button>

            {showResult && result !== null && (
                <div className="compact-result-window">
                    <div className="compact-result-left">
                        <div className="compact-result-content">
                            {isImageUrl(result.item) ? (
                                <div className="compact-image-container">
                                    <img
                                        src={result.item}
                                        alt="Результат"
                                        className="compact-result-image"
                                        onError={(e) => {
                                            e.target.onerror = null;
                                            e.target.style.display = 'none';
                                            e.target.parentElement.innerHTML =
                                                `<div class="compact-text-result">${result.item}</div>`;
                                        }}
                                    />
                                </div>
                            ) : (
                                <div className="compact-text-result" title={result.item}>
                                    {result.item}
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="compact-result-actions">
                        <button
                            className="compact-reroll-btn"
                            onClick={handleRandomize}
                            title="Новый случайный выбор"
                        >
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                                <path
                                    d="M20 12C20 16.4183 16.4183 20 12 20C7.58172 20 4 16.4183 4 12C4 7.58172 7.58172 4 12 4C15.001 4 17.6357 5.63336 19 8"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                />
                                <path
                                    d="M20 8L16 4V8H20Z"
                                    fill="currentColor"
                                />
                            </svg>
                        </button>

                        <button
                            className="compact-close-btn"
                            onClick={() => setShowResult(false)}
                            title="Закрыть"
                        >
                            ×
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Randomizer;