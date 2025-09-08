package com.holidaycalendar.api.model;

import lombok.Data;
import java.util.List;

@Data
public class CalendarificCountriesResponse {
    private Meta meta;
    private CalendarificCountriesResponseData response;

    @Data
    public static class Meta {
        private int code;
    }

    @Data
    public static class CalendarificCountriesResponseData {
        private List<CalendarificCountry> countries;
    }
}
