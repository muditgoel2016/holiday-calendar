package com.holidaycalendar.api.controller;

import com.holidaycalendar.api.model.request.MonthHolidayRequest;
import com.holidaycalendar.api.model.request.QuarterHolidayRequest;
import com.holidaycalendar.api.model.response.SuggestionResponse;
import com.holidaycalendar.api.service.HolidayService;
import com.holidaycalendar.api.service.SuggestionService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/suggestions")
public class SuggestionController {

    @Autowired
    private SuggestionService suggestionService;
    
    @Autowired
    private HolidayService holidayService;
    
    @PostMapping("/month")
    public SuggestionResponse getSuggestionsForMonth(@RequestBody MonthHolidayRequest request) {
        var holidayResponse = holidayService.getHolidaysForMonth(request);
        
        return suggestionService.getSuggestionsForMonth(
            request.getYear(), 
            request.getMonth(), 
            request.getCountryCode(),
            holidayResponse.getHolidays()
        );
    }
    
    @PostMapping("/quarter")
    public SuggestionResponse getSuggestionsForQuarter(@RequestBody QuarterHolidayRequest request) {
        var holidayResponse = holidayService.getHolidaysForQuarter(request);
        
        return suggestionService.getSuggestionsForQuarter(
            request.getYear(), 
            request.getQuarter(), 
            request.getCountryCode(),
            holidayResponse.getHolidays()
        );
    }
}
