package com.holidaycalendar.api.model.response;

import java.util.List;
import java.util.Map;

public class SuggestionResponse {
    private List<Map<String, Object>> suggestions;

    public SuggestionResponse(List<Map<String, Object>> suggestions) {
        this.suggestions = suggestions;
    }

    public List<Map<String, Object>> getSuggestions() {
        return suggestions;
    }

    public void setSuggestions(List<Map<String, Object>> suggestions) {
        this.suggestions = suggestions;
    }
}
