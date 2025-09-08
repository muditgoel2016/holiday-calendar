package com.holidaycalendar.api.model.response;

import com.holidaycalendar.api.model.Holiday;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class HolidayResponse {
    private List<Holiday> holidays;
}
