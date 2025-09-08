import React, { useState } from 'react';
import './SuggestionPanel.css';
import { getOptimalLeaveSuggestions } from '../services/calendarService';

const SuggestionPanel = ({ holidays }) => {
  const [isVisible, setIsVisible] = useState(false);
  const suggestions = getOptimalLeaveSuggestions(holidays);

  const togglePanel = () => {
    setIsVisible(!isVisible);
  };

  return (
    <>
      {/* Floating Action Button */}
      <div className="suggestion-fab" onClick={togglePanel}>
        ✨
      </div>
      
      {/* AI Suggestions Panel */}
      <div className={`suggestion-panel ${isVisible ? 'suggestion-panel--show' : ''}`}>
        <div className="suggestion-panel__header">
          <div className="suggestion-panel__icon">✨</div>
          <div className="suggestion-panel__title">Smart Suggestions</div>
        </div>
        
        {suggestions.map((suggestion, index) => (
          <div className="suggestion-card" key={index}>
            <div className="suggestion-card__title">{suggestion.title}</div>
            <div className="suggestion-card__text">
              {suggestion.description}
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default SuggestionPanel;
