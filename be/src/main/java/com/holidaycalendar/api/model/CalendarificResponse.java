package com.holidaycalendar.api.model;

import lombok.Data;
import java.util.List;

@Data
public class CalendarificResponse {
    private Meta meta;
    private CalendarificResponseData response;

    @Data
    public static class Meta {
        private int code;
    }

    @Data
    public static class CalendarificResponseData {
        private List<CalendarificHoliday> holidays;
    }
}
