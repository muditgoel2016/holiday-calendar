import React, { useState, useEffect, useCallback } from 'react';
import MonthView from '../components/MonthView';
import QuarterView from '../components/QuarterView';
import CalendarToolbar from '../components/CalendarToolbar';
import SmartSuggestions from '../components/SmartSuggestions';
// import { fetchHolidays } from '../services/calendarService'; // Not used currently
import './BigCalendarContainer.css';

const BigCalendarContainer = () => {
  const [holidays, setHolidays] = useState([]);
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState('month');
  const [currentDate, setCurrentDate] = useState(new Date());
  const [country, setCountry] = useState('US'); 
  
  useEffect(() => {
    const fetchHolidaysDynamic = async () => {
      setLoading(true);
      let url = '';
      let body = {};
      if (view === 'month') {
        url = `${process.env.REACT_APP_API_BASE_URL}/api/holidays/month`;
        body = {
          year: currentDate.getFullYear(),
          month: currentDate.getMonth() + 1,
          countryCode: country
        };
      } else if (view === 'quarter') {
        url = `${process.env.REACT_APP_API_BASE_URL}/api/holidays/quarter`;
        body = {
          year: currentDate.getFullYear(),
          quarter: Math.floor(currentDate.getMonth() / 3) + 1,
          countryCode: country
        };
      }
      try {
        const response = await fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(body)
        });
        const data = await response.json();
        setHolidays(data.holidays || []);
      } catch (error) {
        setHolidays([]);
      }
      setLoading(false);
    };
    fetchHolidaysDynamic();
  }, [view, country, currentDate]);
  
  const handleViewChange = useCallback((newView) => {
    setView(newView);
  }, []);
  
  const handleDateChange = useCallback((date) => {
    setCurrentDate(date);
  }, []);
  
  
  const handleNavigate = useCallback((action) => {
    const newDate = new Date(currentDate);
    
    if (action === 'PREV') {
      newDate.setMonth(newDate.getMonth() - 1);
    } else if (action === 'NEXT') {
      newDate.setMonth(newDate.getMonth() + 1);
    } else if (action === 'prev-quarter') {
      newDate.setMonth(newDate.getMonth() - 3);
    } else if (action === 'next-quarter') {
      newDate.setMonth(newDate.getMonth() + 3);
    } else if (action === 'TODAY') {
      return setCurrentDate(new Date());
    } else if (typeof action === 'object' && action instanceof Date) {
      return setCurrentDate(action);
    }
    
    setCurrentDate(newDate);
  }, [currentDate]);
  
  const handleToday = useCallback(() => {
    setCurrentDate(new Date());
  }, []);
  
  const handleCountryChange = useCallback((newCountry) => {
    setCountry(newCountry);
  }, []);
  
  return (
    <div className="calendar-container">
      {loading ? (
        <div className="calendar-container__loading">Loading calendar...</div>
      ) : (
        <>
          <CalendarToolbar
            view={view}
            onViewChange={handleViewChange}
            currentDate={currentDate}
            onNavigate={handleNavigate}
            onToday={handleToday}
            isQuarterly={view === 'quarter'}
            country={country}
            onCountryChange={handleCountryChange}
          />
          
          {view === 'month' ? (
            <MonthView 
              holidays={holidays} 
              view={view} 
              onViewChange={handleViewChange}
              onDateChange={handleDateChange}
              currentDate={currentDate}
            />
          ) : (
            <QuarterView 
              holidays={holidays} 
              date={currentDate}
            />
          )}
          
          <SmartSuggestions 
            country={country}
            currentDate={currentDate}
            view={view}
          />
        </>
      )}
    </div>
  );
};

export default BigCalendarContainer;
