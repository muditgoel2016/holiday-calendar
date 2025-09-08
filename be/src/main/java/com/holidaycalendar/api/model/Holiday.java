package com.holidaycalendar.api.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class Holiday {
    private String id;
    private String name;
    private String date;
    private String type;
}
