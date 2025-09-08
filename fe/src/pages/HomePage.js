import React, { useState, useEffect } from 'react';
import Header from '../components/Header';
import BigCalendarContainer from '../containers/BigCalendarContainer';
import { fetchHolidays } from '../services/calendarService';
import './HomePage.css';

const HomePage = () => {
  const [, setHolidays] = useState([]);
  const [year] = useState(2025);
  const [country] = useState('India');
  
  useEffect(() => {
    const loadHolidays = async () => {
      try {
        const holidayData = await fetchHolidays(year, country);
        setHolidays(holidayData);
      } catch (error) {
        console.error('Error fetching holidays:', error);
      }
    };
    
    loadHolidays();
  }, [year, country]);
  
  return (
    <div className="home-page">
      <Header />
      <BigCalendarContainer />
    </div>
  );
};

export default HomePage;
