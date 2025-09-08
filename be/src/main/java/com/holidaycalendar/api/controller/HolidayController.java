package com.holidaycalendar.api.controller;

import com.holidaycalendar.api.model.Holiday;
import com.holidaycalendar.api.model.request.MonthHolidayRequest;
import com.holidaycalendar.api.model.request.QuarterHolidayRequest;
import com.holidaycalendar.api.model.request.YearHolidayRequest;
import com.holidaycalendar.api.model.response.HolidayResponse;
import com.holidaycalendar.api.service.HolidayService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.ArrayList;
import java.util.List;

@RestController
@RequestMapping("/api/holidays")
public class HolidayController {
    
    @Autowired
    private HolidayService holidayService;
    
    @PostMapping("/month")
    public HolidayResponse getHolidaysForMonth(@RequestBody MonthHolidayRequest request) {
        return holidayService.getHolidaysForMonth(request);
    }
    
    @PostMapping("/quarter")
    public HolidayResponse getHolidaysForQuarter(@RequestBody QuarterHolidayRequest request) {
        return holidayService.getHolidaysForQuarter(request);
    }
    
}
