import React from 'react';
import moment from 'moment';
import './MonthView.css';
import './QuarterView.css';
import ColorGuide from './ColorGuide';

const QuarterView = ({ holidays = [], date = new Date() }) => {
  const getQuarterMonths = (date) => {
    const currentMonth = date.getMonth();
    const quarterStartMonth = Math.floor(currentMonth / 3) * 3;
    
    return [0, 1, 2].map(offset => {
      const month = quarterStartMonth + offset;
      const year = date.getFullYear();
      return { month, year, date: new Date(year, month, 1) };
    });
  };

  const formatMonth = (month) => {
    const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 
                       'July', 'August', 'September', 'October', 'November', 'December'];
    return monthNames[month];
  };

  const formatQuarter = (date) => {
    const quarter = Math.floor(date.getMonth() / 3) + 1;
    return `Q${quarter} ${date.getFullYear()}`;
  };
  
  const getDaysInMonth = (year, month) => {
    return new Date(year, month + 1, 0).getDate();
  };
  
  const getFirstDayOfMonth = (year, month) => {
    return new Date(year, month, 1).getDay();
  };
  
  const getHolidaysForDate = (year, month, day) => {
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    return holidays.filter(holiday => holiday.date.startsWith(dateStr));
  };
  
  const generateMonthCalendar = (year, month) => {
    const daysInMonth = getDaysInMonth(year, month);
    const firstDay = getFirstDayOfMonth(year, month);
    const days = [];
    
    const weekdays = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
    weekdays.forEach(day => {
      days.push(
        <div key={`weekday-${day}`} className="quarter-view__weekday">{day}</div>
      );
    });
    
    for (let i = 0; i < firstDay; i++) {
      days.push(
        <div key={`empty-${i}`} className="quarter-view__day quarter-view__day--empty"></div>
      );
    }
    
    for (let i = 1; i <= daysInMonth; i++) {
      const dateObj = moment({ year, month, day: i });
      const weekStart = dateObj.clone().startOf('week');
      const weekEnd = dateObj.clone().endOf('week');
      const holidaysInWeek = holidays.filter(h => {
        const holidayDate = moment(h.date);
        return holidayDate.isSameOrAfter(weekStart, 'day') && holidayDate.isSameOrBefore(weekEnd, 'day');
      });
      const dayHolidays = getHolidaysForDate(year, month, i);
      let dayClass = "quarter-view__day";
      // Check if this is today
      const today = new Date();
      const isToday = today.getDate() === i && 
                     today.getMonth() === month && 
                     today.getFullYear() === year;
      if (isToday) {
        dayClass += " quarter-view__day--today";
      }
      if (holidaysInWeek.length === 1) {
        dayClass += " quarter-view__day--light-green";
      } else if (holidaysInWeek.length > 1) {
        dayClass += " quarter-view__day--dark-green";
      }
      days.push(
        <div key={`day-${i}`} className={dayClass}>
          <div className="quarter-view__day-number">{i}</div>
          {dayHolidays.map((holiday, index) => (
            <div key={`holiday-${index}`} className="quarter-view__holiday">
              {holiday.name}
            </div>
          ))}
        </div>
      );
    }
    
    const totalCells = 42; // 6 rows of 7 days
    const remainingCells = totalCells - (firstDay + daysInMonth);
    
    for (let i = 0; i < remainingCells; i++) {
      days.push(
        <div key={`empty-end-${i}`} className="quarter-view__day quarter-view__day--empty"></div>
      );
    }
    
    return days;
  };

  const quarterMonths = getQuarterMonths(date);

  return (
    <div className="quarter-view">
      <h3 className="quarter-view__title">{formatQuarter(date)}</h3>
      <div className="quarter-view__months">
        {quarterMonths.map((monthData, index) => (
          <div key={index} className="quarter-view__month">
            <h4 className="quarter-view__month-title">{formatMonth(monthData.month)}</h4>
            <div className="quarter-view__grid">
              {generateMonthCalendar(monthData.year, monthData.month)}
            </div>
          </div>
        ))}
      </div>
      <ColorGuide />
    </div>
  );
};

export default QuarterView;
