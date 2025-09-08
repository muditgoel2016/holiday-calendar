package com.holidaycalendar.api.model.request;

import lombok.Data;

@Data
public class YearHolidayRequest {
    private int year;
    private String countryCode;
}
