package com.holidaycalendar.api.model;

import lombok.Data;
import java.util.List;

@Data
public class CalendarificHoliday {
    private String name;
    private String description;
    private CalendarificDate date;
    private List<String> type;
}
