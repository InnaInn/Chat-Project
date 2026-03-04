import React, { useState, useEffect, useRef } from 'react';
import './Randomizer.css';
import ArrayProvider from './RandomizerItemProvider';
import randomLight from '../../img/randomLight.svg';
import randomDark from '../../img/randomDark.svg';
import repeatLight from '../../img/repeatLight.svg';
import repeatDark from '../../img/repeatDark.svg';
import closeLight from '../../img/closeLigth.svg';
import closeDark from '../../img/closeDark.svg';

const Randomizer = ({ language, translations, isLightTheme }) => {
    const [result, setResult] = useState(null);
    const [showResult, setShowResult] = useState(false);
    const [lastClickTime, setLastClickTime] = useState(null);
    const [timeText, setTimeText] = useState('');
    const items = ArrayProvider.getArrayByKey("Horror");
    const modalRef = useRef(null);

    const texts = translations[language]?.randomizer || {};

    const getTimeAgo = (clickTime) => {
        const now = new Date();
        const seconds = Math.floor((now - clickTime) / 1000);

        if (language === 'ru') {
            return `${seconds} ${texts.secondsAgo || 'секунд назад'}`;
        } else {
            return `${seconds} ${texts.secondsAgo || 'seconds ago'}`;
        }
    };

    useEffect(() => {
        let timer;
        let firstTimer;

        if (showResult && lastClickTime) {
            setTimeText(texts.justNow || (language === 'ru' ? 'только что' : 'just now'));
            firstTimer = setTimeout(() => {
                setTimeText(getTimeAgo(lastClickTime));

                timer = setInterval(() => {
                    setTimeText(getTimeAgo(lastClickTime));
                }, 1000);
            }, 1000);
        }

        return () => {
            if (firstTimer) clearTimeout(firstTimer);
            if (timer) clearInterval(timer);
        };
    }, [showResult, lastClickTime, language, texts]);

    const handleRandomize = () => {
        const randomIndex = Math.floor(Math.random() * items.length);
        const randomItem = items[randomIndex];

        setResult({
            index: randomIndex,
            item: randomItem
        });

        const now = new Date();
        setLastClickTime(now);

        setShowResult(true);
        document.body.style.overflow = 'hidden';
    };

    const handleClose = () => {
        setShowResult(false);
        document.body.style.overflow = 'auto';
    };

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (showResult && modalRef.current && !modalRef.current.contains(event.target)) {
                handleClose();
            }
        };

        if (showResult) {
            document.addEventListener('mousedown', handleClickOutside);
            document.addEventListener('touchstart', handleClickOutside);
        }

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
            document.removeEventListener('touchstart', handleClickOutside);
        };
    }, [showResult]);

    useEffect(() => {
        return () => {
            document.body.style.overflow = 'auto';
        };
    }, []);

    const isImageUrl = (str) => {
        if (typeof str !== 'string') return false;
        return str.match(/\.(jpeg|jpg|gif|png|svg|webp)$/i) ||
            str.startsWith('data:image') ||
            str.startsWith('http');
    };

    return (
        <div className="randomizerContainer">
            <button
                className="randomizerButton desktopOnly"
                onClick={handleRandomize}
            >
                {texts.buttonText || "Random roll"}
            </button>
            <button
                className="randomizerIcon mobileOnly"
                onClick={handleRandomize}
                title={texts.buttonText || "Random roll"}
            >
                <img
                    src={isLightTheme ? randomLight : randomDark}
                    alt="random"
                />
            </button>

            {showResult && <div className="modalOverlay" onClick={handleClose} />}

            {showResult && result !== null && (
                <div className="compactResultWindow" ref={modalRef}>
                    <div className="compactResultLeft">
                        <div className="compact-result-content">
                            {isImageUrl(result.item) ? (
                                <div className="compact-image-container">
                                    <img
                                        src={result.item}
                                        alt={texts.resultAlt || "Результат"}
                                        className="compactResultImage"
                                        onError={(e) => {
                                            e.target.onerror = null;
                                            e.target.style.display = 'none';
                                            e.target.parentElement.innerHTML =
                                                `<div class="compactTextResult">${result.item}</div>`;
                                        }}
                                    />
                                </div>
                            ) : (
                                <div className="compactTextResult" title={result.item}>
                                    {result.item}
                                </div>
                            )}
                        </div>

                        {lastClickTime && (
                            <div className="timeText">
                                {timeText}
                            </div>
                        )}
                    </div>

                    <div className="compactResultActions">
                        <button
                            className="compactRerollBtn"
                            onClick={handleRandomize}
                            title={texts.newRandomTitle || "Новый бросок"}
                        >
                            <img
                                src={isLightTheme ? repeatLight : repeatDark}
                                alt="reroll"
                                style={{
                                    width: '18px',
                                    height: '18px',
                                    display: 'block'
                                }}
                            />
                        </button>

                        <button
                            className="compactCloseBtn"
                            onClick={handleClose}
                            title={texts.closeTitle || "Закрыть"}
                        >
                            <img
                                src={isLightTheme ? closeLight : closeDark}
                                alt="close"
                                style={{
                                    width: '18px',
                                    height: '18px',
                                    display: 'block'
                                }}
                            />
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Randomizer;