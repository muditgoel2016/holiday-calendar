import React from 'react';
import './Calendar.css';
import CalendarDay from './CalendarDay';
import { getDaysInMonth, getFirstDayOfMonth, getHolidayDensity } from '../services/calendarService';

const Calendar = ({ year = 2025, month = 0, holidays = [], view = 'monthly' }) => {
  const generateMonthCalendar = (year, month, holidays) => {
    const daysInMonth = getDaysInMonth(year, month);
    const firstDay = getFirstDayOfMonth(year, month);
    
    const days = [];
    
    for (let i = 0; i < firstDay; i++) {
      const prevMonth = month === 0 ? 11 : month - 1;
      const prevYear = month === 0 ? year - 1 : year;
      const daysInPrevMonth = getDaysInMonth(prevYear, prevMonth);
      const prevMonthDay = daysInPrevMonth - firstDay + i + 1;
      
      days.push(
        <CalendarDay 
          key={`prev-${month}-${i}`} 
          day={prevMonthDay} 
          empty={true} 
        />
      );
    }
    
    for (let day = 1; day <= daysInMonth; day++) {
      const date = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
      const holiday = holidays.find(h => h.date === date);
      const holidayDensity = getHolidayDensity(holidays, day, month, year);
      
      days.push(
        <CalendarDay 
          key={`day-${month}-${day}`} 
          day={day} 
          month={month}
          holiday={holiday} 
          holidayDensity={holidayDensity}
        />
      );
    }
    
    const totalCells = Math.ceil((firstDay + daysInMonth) / 7) * 7;
    const emptyCellsAtEnd = totalCells - (firstDay + daysInMonth);
    
    for (let i = 1; i <= emptyCellsAtEnd; i++) {
      days.push(
        <CalendarDay 
          key={`next-${month}-${i}`} 
          day={i} 
          empty={true} 
        />
      );
    }
    
    return days;
  };
  
  const formatMonth = (month, year) => {
    const date = new Date(year, month);
    return date.toLocaleString('default', { month: 'long', year: 'numeric' });
  };
  
  const formatQuarter = (month, year) => {
    const quarter = Math.floor(month / 3) + 1;
    return `Q${quarter} ${year}`;
  };
  
  let calendarContent;
  let monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  
  if (view === 'monthly') {
    calendarContent = (
      <div className="calendar__month">
        <h3 className="calendar__month-title">{formatMonth(month, year)}</h3>
        <div className="calendar__grid">
          <div className="calendar__weekday">Sun</div>
          <div className="calendar__weekday">Mon</div>
          <div className="calendar__weekday">Tue</div>
          <div className="calendar__weekday">Wed</div>
          <div className="calendar__weekday">Thu</div>
          <div className="calendar__weekday">Fri</div>
          <div className="calendar__weekday">Sat</div>
          
          {generateMonthCalendar(year, month, holidays)}
        </div>
      </div>
    );
  } else {
    const quarterStartMonth = Math.floor(month / 3) * 3;
    
    calendarContent = (
      <div className="calendar__quarter">
        <h3 className="calendar__quarter-title">{formatQuarter(month, year)}</h3>
        <div className="calendar__quarter-row">
          {[0, 1, 2].map(offset => {
            const currentMonth = quarterStartMonth + offset;
            return (
              <div className="calendar__month calendar__month--small" key={`month-${currentMonth}`}>
                <h3 className="calendar__month-title">{monthNames[currentMonth]}</h3>
                <div className="calendar__grid calendar__grid--small">
                  <div className="calendar__weekday">S</div>
                  <div className="calendar__weekday">M</div>
                  <div className="calendar__weekday">T</div>
                  <div className="calendar__weekday">W</div>
                  <div className="calendar__weekday">T</div>
                  <div className="calendar__weekday">F</div>
                  <div className="calendar__weekday">S</div>
                  
                  {generateMonthCalendar(year, currentMonth, holidays)}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }
  
  return (
    <div className="calendar">
      {calendarContent}
      
      {/* Legend */}
      <div className="calendar__legend">
        <span className="calendar__legend-title">Color Guide:</span>
        <div className="calendar__legend-item">
          <div className="calendar__legend-box calendar__legend-box--default"></div>
          <span className="calendar__legend-text">No holidays</span>
        </div>
        <div className="calendar__legend-item">
          <div className="calendar__legend-box calendar__legend-box--light-green"></div>
          <span className="calendar__legend-text">1 holiday in week</span>
        </div>
        <div className="calendar__legend-item">
          <div className="calendar__legend-box calendar__legend-box--dark-green"></div>
          <span className="calendar__legend-text">2+ holidays in week</span>
        </div>
      </div>
    </div>
  );
};

export default Calendar;
