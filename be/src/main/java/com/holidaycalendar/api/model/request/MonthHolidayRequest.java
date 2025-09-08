package com.holidaycalendar.api.model.request;

import lombok.Data;

@Data
public class MonthHolidayRequest {
    private int year;
    private int month; // 1-12
    private String countryCode;
}
