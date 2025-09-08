package com.holidaycalendar.api.model;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Data;

@Data
public class CalendarificCountry {
    @JsonProperty("country_name")
    private String countryName;
    @JsonProperty("iso-3166")
    private String iso3166;
}
