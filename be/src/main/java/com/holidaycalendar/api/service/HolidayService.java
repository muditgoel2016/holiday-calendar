package com.holidaycalendar.api.service;

import com.holidaycalendar.api.model.Holiday;
import com.holidaycalendar.api.model.request.MonthHolidayRequest;
import com.holidaycalendar.api.model.request.QuarterHolidayRequest;
import com.holidaycalendar.api.model.request.YearHolidayRequest;
import com.holidaycalendar.api.model.response.HolidayResponse;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;
import com.holidaycalendar.api.model.CalendarificResponse;
import com.holidaycalendar.api.model.CalendarificHoliday;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;

@Service
public class HolidayService {
    
    private final WebClient webClient;
    private final String apiKey;
    private final String baseUrl;
    
    public HolidayService(@org.springframework.beans.factory.annotation.Value("${calendarific.api.key}") String apiKey,
                          @org.springframework.beans.factory.annotation.Value("${calendarific.api.url}") String baseUrl) {
        this.apiKey = apiKey;
        this.baseUrl = baseUrl;
        this.webClient = WebClient.builder().build();
    }

    public HolidayResponse getHolidaysForMonth(MonthHolidayRequest request) {
        List<Holiday> holidays = fetchHolidaysFromCalendarific(request.getYear(), request.getCountryCode(), request.getMonth());
        return new HolidayResponse(holidays);
    }

    public HolidayResponse getHolidaysForQuarter(QuarterHolidayRequest request) {
        int startMonth = (request.getQuarter() - 1) * 3 + 1;
        List<Holiday> holidays = new ArrayList<>();
        for (int month = startMonth; month < startMonth + 3; month++) {
            holidays.addAll(fetchHolidaysFromCalendarific(request.getYear(), request.getCountryCode(), month));
        }
        return new HolidayResponse(holidays);
    }

    private List<Holiday> fetchHolidaysFromCalendarific(int year, String countryCode, int month) {
        try {
            String isoCountryCode = convertToIsoCountryCode(countryCode);
            String url = String.format("%s/holidays?api_key=%s&country=%s&year=%d&month=%d", baseUrl, apiKey, isoCountryCode, year, month);
            CalendarificResponse response = webClient.get()
                    .uri(url)
                    .retrieve()
                    .bodyToMono(CalendarificResponse.class)
                    .block();
            if (response != null && response.getResponse() != null && response.getResponse().getHolidays() != null) {
                List<Holiday> holidays = new ArrayList<>();
                for (CalendarificHoliday calHoliday : response.getResponse().getHolidays()) {
                    holidays.add(new Holiday(
                            null,
                            calHoliday.getName(),
                            calHoliday.getDate().getIso(),
                            calHoliday.getType() != null && !calHoliday.getType().isEmpty() ? calHoliday.getType().get(0) : ""
                    ));
                }
                return holidays;
            }
        } catch (Exception e) {
            System.err.println("Error fetching holidays from Calendarific: " + e.getMessage());
        }
        return new ArrayList<>();
    }
    
    private List<Holiday> getMockHolidays(int year, int month, String countryCode) {
        List<Holiday> holidays = new ArrayList<>();
        
        if ("USA".equalsIgnoreCase(countryCode)) {
            if (month == 1) {
                holidays.add(new Holiday("usa-" + year + "-01-01", "New Year's Day", year + "-01-01", "public"));
                holidays.add(new Holiday("usa-" + year + "-01-15", "Martin Luther King Jr. Day", year + "-01-15", "public"));
            } else if (month == 2) {
                holidays.add(new Holiday("usa-" + year + "-02-14", "Valentine's Day", year + "-02-14", "observance"));
                holidays.add(new Holiday("usa-" + year + "-02-19", "Presidents' Day", year + "-02-19", "public"));
            } else if (month == 7) {
                holidays.add(new Holiday("usa-" + year + "-07-04", "Independence Day", year + "-07-04", "public"));
            } else if (month == 12) {
                holidays.add(new Holiday("usa-" + year + "-12-25", "Christmas Day", year + "-12-25", "public"));
            }
        } else if ("UK".equalsIgnoreCase(countryCode)) {
            if (month == 1) {
                holidays.add(new Holiday("uk-" + year + "-01-01", "New Year's Day", year + "-01-01", "public"));
            } else if (month == 12) {
                holidays.add(new Holiday("uk-" + year + "-12-25", "Christmas Day", year + "-12-25", "public"));
                holidays.add(new Holiday("uk-" + year + "-12-26", "Boxing Day", year + "-12-26", "public"));
            }
        } else if ("DE".equalsIgnoreCase(countryCode)) {
            if (month == 1) {
                holidays.add(new Holiday("de-" + year + "-01-01", "Neujahr", year + "-01-01", "public"));
            } else if (month == 5) {
                holidays.add(new Holiday("de-" + year + "-05-01", "Tag der Arbeit", year + "-05-01", "public"));
            } else if (month == 10) {
                holidays.add(new Holiday("de-" + year + "-10-03", "Tag der Deutschen Einheit", year + "-10-03", "public"));
            } else if (month == 12) {
                holidays.add(new Holiday("de-" + year + "-12-25", "Weihnachten", year + "-12-25", "public"));
                holidays.add(new Holiday("de-" + year + "-12-26", "Zweiter Weihnachtsfeiertag", year + "-12-26", "public"));
            }
        }
        
        return holidays;
    }
    
    /**
     * Converts common country codes to ISO-3166 format required by Calendarific API
     * @param countryCode The country code to convert
     * @return ISO-3166 formatted country code
     */
    private String convertToIsoCountryCode(String countryCode) {
        if (countryCode == null) return "";
        
        // Map of common country codes to ISO-3166 format
        switch (countryCode.toUpperCase()) {
            case "USA": return "US";
            case "UK": return "GB"; // United Kingdom is GB in ISO-3166
            case "DE": return "DE"; // Already in ISO format
            case "FR": return "FR"; // Already in ISO format
            case "IT": return "IT"; // Already in ISO format
            case "ES": return "ES"; // Already in ISO format
            case "JP": return "JP"; // Already in ISO format
            case "CN": return "CN"; // Already in ISO format
            case "IN": return "IN"; // Already in ISO format
            case "BR": return "BR"; // Already in ISO format
            default: return countryCode; // Return as-is if not in our mapping
        }
    }
    
    private List<Holiday> fetchHolidaysFromApi(int year, String countryCode) {
        try {
            return webClient.get()
                    .uri("/PublicHolidays/{year}/{countryCode}", year, countryCode)
                    .retrieve()
                    .bodyToMono(Holiday[].class)
                    .map(Arrays::asList)
                    .block();
        } catch (Exception e) {
            // Log the error and return empty list
            System.err.println("Error fetching holidays: " + e.getMessage());
            return new ArrayList<>();
        }
    }
}
