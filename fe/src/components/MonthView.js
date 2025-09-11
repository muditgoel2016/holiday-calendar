import React, { useState, useCallback, useEffect } from 'react';
import { Calendar, momentLocalizer } from 'react-big-calendar';
import moment from 'moment';
import 'react-big-calendar/lib/css/react-big-calendar.css';
import './MonthView.css';
import ColorGuide from './ColorGuide';

const localizer = momentLocalizer(moment);

const MonthView = ({ holidays = [], view = 'month', onViewChange, currentDate, onDateChange }) => {
  const [date, setDate] = useState(currentDate || new Date());
  
  useEffect(() => {
    if (currentDate) {
      setDate(currentDate);
    }
  }, [currentDate]);
  
const holidayEvents = holidays.map(holiday => {
  const dateOnly = holiday.date.split('T')[0]; // Extract date part only
  return {
    id: holiday.id,
    title: holiday.name,
    start: new Date(dateOnly),
    end: new Date(dateOnly),
    allDay: true,
    resource: holiday.type || 'holiday'
  };
});
  const handleNavigate = useCallback(newDate => {
    setDate(newDate);
    if (onDateChange) {
      onDateChange(newDate);
    }
  }, [onDateChange]);

  const EventComponent = ({ event }) => (
    <div className={`holiday-event holiday-event--${event.resource}`}>
      {event.title}
    </div>
  );

  const EmptyToolbar = () => {
    return null;
  };

  const dayPropGetter = (date) => {
    const weekStart = moment(date).startOf('week');
    const weekEnd = moment(date).endOf('week');
  const holidaysInWeek = holidays.filter(h => {
    const dateOnly = h.date.split('T')[0]; // Extract date part only
    const holidayDate = moment(dateOnly);
    return holidayDate.isSameOrAfter(weekStart, 'day') && holidayDate.isSameOrBefore(weekEnd, 'day');
  });
const uniqueHolidaysInWeek = holidaysInWeek.filter((holiday, index, arr) => 
    arr.findIndex(h => new Date(h.date).toDateString() === new Date(holiday.date).toDateString()) === index
);
    let className = '';
    for (let holiday of uniqueHolidaysInWeek) {
      if (holiday.type === 'public') {
        className = 'calendar-day--red';
        break;
      }
    }
    if (uniqueHolidaysInWeek.length === 1) {
      className = 'calendar-day--light-green';
    } else if (uniqueHolidaysInWeek.length > 1) {
      className = 'calendar-day--dark-green';
    }
    return {
      className
    };
  };

  return (
    <div className="holiday-calendar">
      <Calendar
        localizer={localizer}
        events={holidayEvents}
        startAccessor="start"
        endAccessor="end"
        style={{ height: 750 }}
        date={date}
        onNavigate={handleNavigate}
        views={['month']}
        components={{
          event: EventComponent,
          toolbar: EmptyToolbar
        }}
        dayPropGetter={dayPropGetter}
      />
      <ColorGuide />
    </div>
  );
};

export default MonthView;
