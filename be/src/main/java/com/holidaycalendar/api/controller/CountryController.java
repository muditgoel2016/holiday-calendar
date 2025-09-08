package com.holidaycalendar.api.controller;

import com.holidaycalendar.api.model.Country;
import com.holidaycalendar.api.service.CountryService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/countries")
public class CountryController {
    
    @Autowired
    private CountryService countryService;
    
    @GetMapping
    public Map<String, List<Country>> getCountries() {
        return Map.of("countries", countryService.getSupportedCountries());
    }
}
