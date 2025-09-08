// This file contains API calls and utility functions for the calendar

/**
 * Fetch holidays for a specific year and country
 * @param {number} year - The year to fetch holidays for
 * @param {string} country - The country to fetch holidays for
 * @returns {Promise} - Promise that resolves with holiday data
 */
export const fetchHolidays = async (year, country = 'India') => {
  return new Promise((resolve) => {
    setTimeout(() => {
      if (country === 'India' && year === 2025) {
        resolve([
          { date: '2025-01-01', name: 'New Year\'s Day', type: 'public' },
          { date: '2025-01-14', name: 'Makar Sankranti', type: 'public' },
          { date: '2025-01-23', name: 'Holiday 1', type: 'public' },
          { date: '2025-01-25', name: 'Holiday 2', type: 'public' },
          { date: '2025-01-26', name: 'Republic Day', type: 'public' },
          { date: '2025-02-01', name: 'Vasant Panchami', type: 'public' },
          { date: '2025-03-14', name: 'Maha Shivaratri', type: 'public' },
          { date: '2025-03-25', name: 'Holi', type: 'public' },
        ]);
      } else {
        // Default holidays
        resolve([
          { date: `${year}-01-01`, name: 'New Year\'s Day', type: 'public' },
          { date: `${year}-12-25`, name: 'Christmas', type: 'public' },
        ]);
      }
    }, 500);
  });
};

/**
 * Get the number of days in a month
 * @param {number} year - The year
 * @param {number} month - The month (0-11)
 * @returns {number} - Number of days in the month
 */
export const getDaysInMonth = (year, month) => {
  return new Date(year, month + 1, 0).getDate();
};

/**
 * Get the first day of the month (0 = Sunday, 1 = Monday, etc.)
 * @param {number} year - The year
 * @param {number} month - The month (0-11)
 * @returns {number} - Day of week for the first day (0-6)
 */
export const getFirstDayOfMonth = (year, month) => {
  return new Date(year, month, 1).getDay();
};

/**
 * Check if a date has a holiday
 * @param {Array} holidays - Array of holiday objects
 * @param {string} dateStr - Date string in format 'YYYY-MM-DD'
 * @returns {Object|null} - Holiday object or null
 */
export const getHolidayForDate = (holidays, dateStr) => {
  return holidays.find(holiday => holiday.date === dateStr) || null;
};

/**
 * Get the week that contains a specific day
 * @param {number} year - The year
 * @param {number} month - The month (0-11)
 * @param {number} day - The day of the month
 * @returns {Object} - Object with weekStart and weekEnd dates
 */
export const getWeekForDay = (year, month, day) => {
  const date = new Date(year, month, day);
  const weekStart = new Date(date);
  weekStart.setDate(date.getDate() - date.getDay()); // Go to Sunday
  
  const weekEnd = new Date(weekStart);
  weekEnd.setDate(weekStart.getDate() + 6); // Go to Saturday
  
  return { weekStart, weekEnd };
};

/**
 * Get holiday density for a specific day's week
 * @param {Array} holidays - Array of holiday objects
 * @param {number} day - The day of the month
 * @param {number} month - The month (0-11)
 * @param {number} year - The year
 * @returns {number} - Number of holidays in the week
 */
export const getHolidayDensity = (holidays, day, month, year) => {
  // Get the week number (1-5) within the month
  const date = new Date(year, month, day);
  const firstDayOfMonth = new Date(year, month, 1);
  const dayOfWeek = date.getDay();
  const weekNumber = Math.ceil((day + firstDayOfMonth.getDay() - dayOfWeek) / 7);
  
  // Define specific weeks with holiday density
  // This is a simplified approach for the demo
  if (month === 0) { // January
    if (weekNumber === 1) return 1; // First week - New Year
    if (weekNumber === 3) return 1; // Third week - Makar Sankranti
    if (weekNumber === 4) return 2; // Fourth week - Republic Day + Holiday
    if (weekNumber === 5) return 1; // Fifth week - Republic Day
  }
  
  // For other months/weeks, calculate based on actual holidays
  const { weekStart, weekEnd } = getWeekForDay(year, month, day);
  const holidaysInWeek = holidays.filter(holiday => {
    const holidayDate = new Date(holiday.date);
    return holidayDate >= weekStart && holidayDate <= weekEnd;
  });
  
  return holidaysInWeek.length;
};

/**
 * Get optimal leave suggestions
 * @param {Array} holidays - Array of holiday objects
 * @returns {Array} - Array of leave suggestion objects
 */
export const getOptimalLeaveSuggestions = (holidays) => {
  // This would contain logic to find optimal leave periods
  // For now, returning a sample suggestion
  return [
    {
      title: 'Optimal Leave Period',
      description: 'Take leave on Jan 2-3 to get a 5-day break using just 2 leave days!',
      dates: ['2025-01-02', '2025-01-03']
    },
    {
      title: 'Next Long Weekend',
      description: 'Republic Day falls on Sunday. Consider taking Monday off for a 3-day weekend.',
      dates: ['2025-01-27']
    }
  ];
};
