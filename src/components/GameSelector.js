import React, { useState, useEffect } from "react";

function GameSelector({ language, translations, onSelectGame }) {
  const options = translations[language].gameOptions;
  const [selectedGame, setSelectedGame] = useState(null);
  const [showList, setShowList] = useState(false);

  const STORAGE_KEY = 'selectedGame';

  useEffect(() => {
    const savedGame = localStorage.getItem(STORAGE_KEY);

    if (savedGame) {
      try {
        const parsedGame = JSON.parse(savedGame);
        const gameExists = options.some(opt => opt.collectionType === parsedGame.collectionType);

        if (gameExists) {
          setSelectedGame(parsedGame);
          onSelectGame(parsedGame);
        }
      } catch (error) {
        console.error('Ошибка при загрузке игры:', error);
      }
    }
  }, []);

  useEffect(() => {
    const savedGame = localStorage.getItem(STORAGE_KEY);

    if (savedGame) {
      try {
        const parsedGame = JSON.parse(savedGame);
        const gameExists = options.some(opt => opt.collectionType === parsedGame.collectionType);

        if (gameExists) {
          setSelectedGame(parsedGame);
          onSelectGame(parsedGame);
        } else {
          setSelectedGame(null);
          onSelectGame(null);
        }
      } catch (error) {
        setSelectedGame(null);
        onSelectGame(null);
      }
    } else {
      setSelectedGame(null);
      onSelectGame(null);
    }
  }, [language, options, onSelectGame]);

  const handleSelect = (option) => {
    setSelectedGame(option);
    setShowList(false);
    onSelectGame(option);

    localStorage.setItem(STORAGE_KEY, JSON.stringify(option));
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (!event.target.closest('.gameList')) {
        setShowList(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="gameList">
      <div
        className="gameInput"
        onClick={() => setShowList(!showList)}
        style={{
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}
      >
        <span>
          {selectedGame ? selectedGame.uiName : translations[language].gamePlaceholder}
        </span>
        <span style={{
          fontSize: '12px',
          opacity: 0.7,
          transform: showList ? 'rotate(180deg)' : 'none',
          transition: 'transform 0.3s ease'
        }}>
          ▼
        </span>
      </div>

      {showList && (
        <ul className="dropdownList">
          {options.map((option) => (
            <li
              key={option.collectionType}
              collection-type={option.collectionType}
              className="dropdownItem"
              onClick={() => handleSelect(option)}
              style={{
                backgroundColor: selectedGame?.collectionType === option.collectionType
                  ? 'var(--language-btn-bg)'
                  : 'transparent',
                color: selectedGame?.collectionType === option.collectionType
                  ? 'var(--language-btn-color)'
                  : 'var(--text-color)'
              }}
            >
              {option.uiName}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default GameSelector;