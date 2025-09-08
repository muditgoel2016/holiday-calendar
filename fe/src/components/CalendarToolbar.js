import React from 'react';
import './CalendarToolbar.css';

const CalendarToolbar = ({ 
  view, 
  onViewChange, 
  currentDate, 
  onNavigate, 
  onToday,
  isQuarterly = false,
  country = 'USA',
  onCountryChange
}) => {
  const handlePrev = () => {
    onNavigate(isQuarterly ? 'prev-quarter' : 'PREV');
  };

  const handleNext = () => {
    onNavigate(isQuarterly ? 'next-quarter' : 'NEXT');
  };

  const handleToday = () => {
    onToday();
  };

  const formatLabel = () => {
    if (isQuarterly) {
      const quarter = Math.floor(currentDate.getMonth() / 3) + 1;
      return `Q${quarter} ${currentDate.getFullYear()}`;
    } else {
      return new Intl.DateTimeFormat('en-US', { 
        month: 'long', 
        year: 'numeric' 
      }).format(currentDate);
    }
  };

  const [countries, setCountries] = React.useState([]);
  React.useEffect(() => {
    fetch(`${process.env.REACT_APP_API_BASE_URL}/api/countries`)
      .then(res => res.json())
      .then(data => {
        setCountries(data.countries || []);
      })
      .catch(() => setCountries([]));
  }, []);

  const handleCountryChange = (e) => {
    if (onCountryChange) {
      onCountryChange(e.target.value);
    }
  };

  return (
    <div className="calendar-toolbar">
      <div className="calendar-toolbar__left">
        <div className="calendar-toolbar__country-selector">
          <select 
            className="calendar-toolbar__country-select" 
            value={country} 
            onChange={handleCountryChange}
          >
            {countries.map(c => (
              <option key={c.code} value={c.code}>{c.name}</option>
            ))}
          </select>
        </div>
        <div className="calendar-toolbar__view-switcher">
          <button 
            className={`calendar-toolbar__view-btn ${view === 'month' ? 'calendar-toolbar__view-btn--active' : ''}`}
            onClick={() => onViewChange('month')}
          >
            Monthly
          </button>
          <button 
            className={`calendar-toolbar__view-btn ${view === 'quarter' ? 'calendar-toolbar__view-btn--active' : ''}`}
            onClick={() => onViewChange('quarter')}
          >
            Quarterly
          </button>
        </div>
      </div>
      <div className="calendar-toolbar__right">
        <div className="calendar-toolbar__month-nav">
          <button className="calendar-toolbar__nav-btn" onClick={handlePrev}>←</button>
          <div className="calendar-toolbar__label">{formatLabel()}</div>
          <button className="calendar-toolbar__nav-btn" onClick={handleNext}>→</button>
        </div>
        <button className="calendar-toolbar__today-btn" onClick={handleToday}>Today</button>
      </div>
    </div>
  );
};

export default CalendarToolbar;
