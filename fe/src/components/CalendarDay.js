import React from 'react';
import './CalendarDay.css';

const CalendarDay = ({ day, holiday, holidayDensity, empty = false }) => {
  if (empty) {
    return <div className="calendar-day calendar-day--empty"></div>;
  }
  
  let densityClass = '';
  if (holidayDensity === 1) {
    densityClass = 'calendar-day--light-green';
  } else if (holidayDensity > 1) {
    densityClass = 'calendar-day--dark-green';
  }
  
  return (
    <div className={`calendar-day ${densityClass}`}>
      <div className="calendar-day__number">{day}</div>
      {holiday && (
        <div className="calendar-day__holiday-pill">{holiday.name}</div>
      )}
    </div>
  );
};

export default CalendarDay;
