package com.holidaycalendar.api.service;

import com.holidaycalendar.api.model.Country;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import com.holidaycalendar.api.model.CalendarificCountriesResponse;
import com.holidaycalendar.api.model.CalendarificCountry;

@Service
public class CountryService {
    
    private final WebClient webClient;
    private final String apiKey;
    private final String calendarificBaseUrl;
    private final String nagerDateBaseUrl;
    
    public CountryService(
            @org.springframework.beans.factory.annotation.Value("${calendarific.api.key}") String apiKey,
            @org.springframework.beans.factory.annotation.Value("${calendarific.api.url}") String calendarificBaseUrl,
            @org.springframework.beans.factory.annotation.Value("${nagerdate.api.url}") String nagerDateBaseUrl) {
        this.apiKey = apiKey;
        this.calendarificBaseUrl = calendarificBaseUrl;
        this.nagerDateBaseUrl = nagerDateBaseUrl;
        this.webClient = WebClient.builder().build();
    }

    @org.springframework.cache.annotation.Cacheable("countries")
    public List<Country> getSupportedCountries() {
        try {
            String url = String.format("%s/countries?api_key=%s", calendarificBaseUrl, apiKey);
            CalendarificCountriesResponse response = webClient.get()
                    .uri(url)
                    .retrieve()
                    .bodyToMono(CalendarificCountriesResponse.class)
                    .block();
            if (response != null && response.getResponse() != null && response.getResponse().getCountries() != null) {
                List<Country> countries = new ArrayList<>();
                for (CalendarificCountry calCountry : response.getResponse().getCountries()) {
                    countries.add(new Country(calCountry.getIso3166(), calCountry.getCountryName()));
                }
                return countries;
            }
        } catch (Exception e) {
            System.err.println("Error fetching countries from Calendarific: " + e.getMessage());
        }
        return new ArrayList<>();
    }
    
    private List<Country> getMockCountries() {
        List<Country> countries = new ArrayList<>();
        countries.add(new Country("USA", "United States"));
        countries.add(new Country("UK", "United Kingdom"));
        countries.add(new Country("DE", "Germany"));
        countries.add(new Country("FR", "France"));
        countries.add(new Country("IT", "Italy"));
        countries.add(new Country("ES", "Spain"));
        countries.add(new Country("JP", "Japan"));
        countries.add(new Country("CN", "China"));
        countries.add(new Country("IN", "India"));
        countries.add(new Country("BR", "Brazil"));
        return countries;
    }
    
    private List<Country> fetchCountriesFromApi() {
        try {
            return webClient.get()
                    .uri(nagerDateBaseUrl + "/AvailableCountries")
                    .retrieve()
                    .bodyToMono(Country[].class)
                    .map(Arrays::asList)
                    .block();
        } catch (Exception e) {
            System.err.println("Error fetching countries: " + e.getMessage());
            return new ArrayList<>();
        }
    }
}
