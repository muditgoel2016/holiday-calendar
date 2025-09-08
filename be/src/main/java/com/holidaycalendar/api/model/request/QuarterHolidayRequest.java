package com.holidaycalendar.api.model.request;

import lombok.Data;

@Data
public class QuarterHolidayRequest {
    private int year;
    private int quarter; // 1-4
    private String countryCode;
}
