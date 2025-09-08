import React, { useState, useEffect, useCallback } from 'react';
import './SmartSuggestions.css';

const SmartSuggestions = ({ country, currentDate, view }) => {
  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const fetchSuggestions = useCallback(async () => {
    setLoading(true);
    try {
      let url = '';
      let body = {};
      
      if (view === 'month') {
        url = `${process.env.REACT_APP_API_BASE_URL}/api/suggestions/month`;
        body = {
          year: currentDate.getFullYear(),
          month: currentDate.getMonth() + 1,
          countryCode: country
        };
      } else if (view === 'quarter') {
        url = `${process.env.REACT_APP_API_BASE_URL}/api/suggestions/quarter`;
        body = {
          year: currentDate.getFullYear(),
          quarter: Math.floor(currentDate.getMonth() / 3) + 1,
          countryCode: country
        };
      }
      
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(body)
      });
      
      const data = await response.json();
      setSuggestions(data.suggestions || []);
    } catch (error) {
      console.error('Error fetching suggestions:', error);
      setSuggestions([]);
    } finally {
      setLoading(false);
    }
  }, [country, currentDate, view]);

  // Fetch suggestions when popup is opened or dependencies change
  useEffect(() => {
    if (isOpen) {
      fetchSuggestions();
    }
  }, [isOpen, fetchSuggestions]);
  
  const toggleSuggestions = () => {
    setIsOpen(!isOpen);
  };

  const getCategoryClass = (category) => {
    switch (category) {
      case 'bridge_opportunity':
        return 'suggestion-card--bridge';
      case 'long_weekend':
        return 'suggestion-card--long-weekend';
      case 'optimal_period':
        return 'suggestion-card--optimal';
      case 'planning_tip':
        return 'suggestion-card--planning';
      case 'smart_alert':
        return 'suggestion-card--alert';
      case 'back_to_back':
        return 'suggestion-card--back-to-back';
      case 'sparse_holidays':
        return 'suggestion-card--sparse';
      default:
        return '';
    }
  };

  const getCategoryLabel = (category) => {
    switch (category) {
      case 'bridge_opportunity':
        return 'BRIDGE OPPORTUNITY';
      case 'long_weekend':
        return 'LONG WEEKEND';
      case 'optimal_period':
        return 'OPTIMAL PERIOD';
      case 'planning_tip':
        return 'PLANNING TIP';
      case 'smart_alert':
        return 'SMART ALERT';
      case 'back_to_back':
        return 'BACK-TO-BACK HOLIDAYS';
      case 'sparse_holidays':
        return 'SPARSE HOLIDAYS';
      default:
        return category.toUpperCase().replace('_', ' ');
    }
  };

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'bridge_opportunity':
        return '🌉';
      case 'long_weekend':
        return '🏖️';
      case 'optimal_period':
        return '🎯';
      case 'planning_tip':
        return '📊';
      case 'smart_alert':
        return '🔔';
      case 'back_to_back':
        return '📅';
      case 'sparse_holidays':
        return '⚠️';
      default:
        return '💡';
    }
  };

  return (
    <div className="smart-suggestions-container">
      <button 
        className="smart-suggestions-button" 
        onClick={toggleSuggestions}
        aria-label="Smart Suggestions"
      >
        <span className="smart-suggestions-button-icon">✨</span>
      </button>
      
      {isOpen && (
        <div className="smart-suggestions-popup bottom-right">
          <div className="smart-suggestions-header">
            <div className="smart-suggestions-title">
              <div className="smart-suggestions-icon">🤖</div>
              <h2>Smart Suggestions</h2>
            </div>
            <button 
              className="smart-suggestions-close" 
              onClick={() => setIsOpen(false)}
              aria-label="Close"
            >
              ✕
            </button>
          </div>
          
          <div className="smart-suggestions-content">
            {loading ? (
              <div className="smart-suggestions-loading">
                <div className="spinner"></div>
                <p>Generating smart suggestions...</p>
              </div>
            ) : suggestions.length > 0 ? (
              suggestions.map((suggestion, index) => (
                <div 
                  key={index} 
                  className={`suggestion-card ${getCategoryClass(suggestion.category)}`}
                >
                  <div className="suggestion-category">
                    {getCategoryLabel(suggestion.category)}
                  </div>
                  
                  <div className="suggestion-title">
                    {getCategoryIcon(suggestion.category)} {suggestion.title}
                  </div>
                  
                  <div className="suggestion-text">
                    {suggestion.suggestion}
                  </div>
                  
                  {suggestion.cta && (
                    <button className="suggestion-cta">
                      {suggestion.cta}
                    </button>
                  )}
                </div>
              ))
            ) : (
              <div className="smart-suggestions-empty">
                <p>No suggestions available for this period.</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default SmartSuggestions;
