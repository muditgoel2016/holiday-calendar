package com.holidaycalendar.api.service;

import com.holidaycalendar.api.model.Holiday;
import com.holidaycalendar.api.model.SuggestionCategory;
import com.holidaycalendar.api.model.response.SuggestionResponse;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;
import org.springframework.http.*;

import java.time.DayOfWeek;
import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.*;

import com.fasterxml.jackson.databind.ObjectMapper;

@Service
public class SuggestionService {

    @Value("${openai.api.key:}")
    private String openaiApiKey;
    
    @Value("${openai.api.url:https://api.openai.com/v1/chat/completions}")
    private String openaiApiUrl;
    
    @Value("${openai.model:gpt-4}")
    private String openaiModel;
    
    private final RestTemplate restTemplate;
    
    public SuggestionService() {
        this.restTemplate = new RestTemplate();
    }
    
    public SuggestionResponse getSuggestionsForMonth(int year, int month, String countryCode, List<Holiday> holidays) {
        String formattedHolidays = formatHolidaysForPrompt(holidays);
        
        LocalDate firstDayOfMonth = LocalDate.of(year, month, 1);
        String weekends = getWeekendsForMonth(firstDayOfMonth);
        
        String prompt = buildPrompt(formattedHolidays, weekends, countryCode, year, month);
        
        String llmResponse = callLlmApi(prompt);
        
        List<Map<String, Object>> suggestions = parseLlmResponse(llmResponse);
        
        return new SuggestionResponse(suggestions);
    }
    
    public SuggestionResponse getSuggestionsForQuarter(int year, int quarter, String countryCode, List<Holiday> holidays) {
        int startMonth = (quarter - 1) * 3 + 1;
        
        String formattedHolidays = formatHolidaysForPrompt(holidays);
        
        String weekends = getWeekendsForQuarter(year, startMonth);
        
        String prompt = buildPromptForQuarter(formattedHolidays, weekends, countryCode, year, quarter);
        
        String llmResponse = callLlmApi(prompt);
        
        List<Map<String, Object>> suggestions = parseLlmResponse(llmResponse);
        
        return new SuggestionResponse(suggestions);
    }
    
    private String formatHolidaysForPrompt(List<Holiday> holidays) {
        StringBuilder sb = new StringBuilder();
        DateTimeFormatter outputFormatter = DateTimeFormatter.ofPattern("yyyy-MM-dd");
        
        for (Holiday holiday : holidays) {
            try {
                LocalDate date;
                String dateStr = holiday.getDate();
                
                if (dateStr.contains("T")) {
                    dateStr = dateStr.substring(0, dateStr.indexOf("T"));
                }
                
                date = LocalDate.parse(dateStr);
                DayOfWeek dayOfWeek = date.getDayOfWeek();
                
                sb.append("- ")
                  .append(holiday.getName())
                  .append(" on ")
                  .append(date.format(outputFormatter))
                  .append(" (")
                  .append(dayOfWeek)
                  .append(")\n");
            } catch (Exception e) {
                sb.append("- ")
                  .append(holiday.getName())
                  .append("\n");
            }
        }
        
        return sb.toString();
    }
    
    private String getWeekendsForMonth(LocalDate firstDayOfMonth) {
        StringBuilder sb = new StringBuilder();
        LocalDate date = firstDayOfMonth;
        
        while (date.getMonth() == firstDayOfMonth.getMonth()) {
            if (date.getDayOfWeek() == DayOfWeek.SATURDAY || date.getDayOfWeek() == DayOfWeek.SUNDAY) {
                sb.append("- Weekend: ")
                  .append(date.format(DateTimeFormatter.ISO_LOCAL_DATE))
                  .append(" (")
                  .append(date.getDayOfWeek())
                  .append(")\n");
            }
            date = date.plusDays(1);
        }
        
        return sb.toString();
    }
    
    private String getWeekendsForQuarter(int year, int startMonth) {
        StringBuilder sb = new StringBuilder();
        
        for (int month = startMonth; month < startMonth + 3; month++) {
            LocalDate firstDayOfMonth = LocalDate.of(year, month, 1);
            sb.append(getWeekendsForMonth(firstDayOfMonth));
        }
        
        return sb.toString();
    }
    
    private String buildPrompt(String holidays, String weekends, String countryCode, int year, int month) {
        return "You are an expert travel and holiday assistant.\n\n" +
               "Given the following public holidays and weekends for " + countryCode + " in " + 
               LocalDate.of(year, month, 1).getMonth() + " " + year + ":\n\n" +
               "HOLIDAYS:\n" + holidays + "\n" +
               "WEEKENDS:\n" + weekends + "\n\n" +
               "Analyze the calendar and identify opportunities for fun vacations, short trips, or optimal leave periods. " +
               "Use the following categories to classify each suggestion:\n\n" +
               "- Bridge Opportunity: When a holiday falls on Tuesday or Thursday, suggest taking a leave on Monday or Friday for a 4-day break.\n" +
               "- Long Weekend: When a holiday falls on Friday or Monday, highlight the 3-day weekend.\n" +
               "- Optimal Period: Find weeks where, by using a small number of leave days with holidays and weekends, the user can maximize consecutive days off.\n" +
               "- Planning Tip (Holiday Density): Highlight months or quarters with the highest number of holidays.\n" +
               "- Smart Alert: Notify about upcoming holidays or weekends that can be leveraged for time off.\n" +
               "- Back-to-Back Holidays: Identify consecutive holidays for longer breaks.\n" +
               "- Sparse Holidays: Alert when there are few or no holidays in a month.\n\n" +
               "For each suggestion:\n" +
               "- Use a friendly, concise tone.\n" +
               "- Include the relevant dates, the category label, and a short actionable plan.\n" +
               "- Factor in the country, month, season, and typical activities or travel styles for that country.\n" +
               "- Format each suggestion as a JSON object with:\n" +
               "  - category (from the list above)\n" +
               "  - title (short headline)\n" +
               "  - suggestion (1-2 sentence actionable advice)\n" +
               "  - dates (array of date strings or ranges)\n" +
               "  - cta (call to action, e.g., \"Apply Leave\", \"View Details\", \"Set Reminder\")\n\n" +
               "Return a JSON array of suggestions.";
    }
    
    private String buildPromptForQuarter(String holidays, String weekends, String countryCode, int year, int quarter) {
        return "You are an expert travel and holiday assistant.\n\n" +
               "Given the following public holidays and weekends for " + countryCode + " in Q" + quarter + " " + year + ":\n\n" +
               "HOLIDAYS:\n" + holidays + "\n" +
               "WEEKENDS:\n" + weekends + "\n\n" +
               "Analyze the calendar and identify opportunities for fun vacations, short trips, or optimal leave periods. " +
               "Use the following categories to classify each suggestion:\n\n" +
               "- Bridge Opportunity: When a holiday falls on Tuesday or Thursday, suggest taking a leave on Monday or Friday for a 4-day break.\n" +
               "- Long Weekend: When a holiday falls on Friday or Monday, highlight the 3-day weekend.\n" +
               "- Optimal Period: Find weeks where, by using a small number of leave days with holidays and weekends, the user can maximize consecutive days off.\n" +
               "- Planning Tip (Holiday Density): Highlight months or quarters with the highest number of holidays.\n" +
               "- Smart Alert: Notify about upcoming holidays or weekends that can be leveraged for time off.\n" +
               "- Back-to-Back Holidays: Identify consecutive holidays for longer breaks.\n" +
               "- Sparse Holidays: Alert when there are few or no holidays in a month.\n\n" +
               "For each suggestion:\n" +
               "- Use a friendly, concise tone.\n" +
               "- Include the relevant dates, the category label, and a short actionable plan.\n" +
               "- Factor in the country, month, season, and typical activities or travel styles for that country.\n" +
               "- Format each suggestion as a JSON object with:\n" +
               "  - category (from the list above)\n" +
               "  - title (short headline)\n" +
               "  - suggestion (1-2 sentence actionable advice)\n" +
               "  - dates (array of date strings or ranges)\n" +
               "  - cta (call to action, e.g., \"Apply Leave\", \"View Details\", \"Set Reminder\")\n\n" +
               "Return a JSON array of suggestions.";
    }
    
    private String callLlmApi(String prompt) {
        if (openaiApiKey == null || openaiApiKey.isEmpty() || openaiApiKey.startsWith("sk-your")) {
            return generateFallbackSuggestions(prompt);
        }
        
        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);
        headers.set("Authorization", "Bearer " + openaiApiKey);
        
        Map<String, Object> requestBody = new HashMap<>();
        requestBody.put("model", openaiModel);
        
        List<Map<String, String>> messages = new ArrayList<>();
        Map<String, String> systemMessage = new HashMap<>();
        systemMessage.put("role", "system");
        systemMessage.put("content", "You are a helpful assistant that generates JSON responses.");
        
        Map<String, String> userMessage = new HashMap<>();
        userMessage.put("role", "user");
        userMessage.put("content", prompt);
        
        messages.add(systemMessage);
        messages.add(userMessage);
        
        requestBody.put("messages", messages);
        requestBody.put("temperature", 0.2);
        
        HttpEntity<Map<String, Object>> entity = new HttpEntity<>(requestBody, headers);
        
        try {
            ResponseEntity<Map> response = restTemplate.exchange(
                openaiApiUrl,
                HttpMethod.POST,
                entity,
                Map.class
            );
            
            Map<String, Object> responseBody = response.getBody();
            List<Map<String, Object>> choices = (List<Map<String, Object>>) responseBody.get("choices");
            Map<String, Object> firstChoice = choices.get(0);
            Map<String, Object> message = (Map<String, Object>) firstChoice.get("message");
            String content = (String) message.get("content");
            
            return content;
        } catch (Exception e) {
            System.err.println("Error calling OpenAI API: " + e.getMessage());
            return generateFallbackSuggestions(prompt);
        }
    }
    
    /**
     * Generates fallback suggestions when the LLM API is unavailable
     */
    private String generateFallbackSuggestions(String prompt) {
        String country = "Unknown";
        if (prompt.contains("for ")) {
            country = prompt.substring(prompt.indexOf("for ") + 4);
            if (country.contains(" in")) {
                country = country.substring(0, country.indexOf(" in"));
            }
        }
        
        List<Map<String, Object>> suggestions = new ArrayList<>();
        
        Map<String, Object> bridgeSuggestion = new HashMap<>();
        bridgeSuggestion.put("category", "bridge_opportunity");
        bridgeSuggestion.put("title", "Long Weekend Alert!");
        bridgeSuggestion.put("suggestion", "Consider taking a day off to create a long weekend.");
        bridgeSuggestion.put("dates", Arrays.asList("2025-09-15", "2025-09-16"));
        bridgeSuggestion.put("cta", "Apply Leave");
        suggestions.add(bridgeSuggestion);
        
        // Add an optimal period suggestion
        Map<String, Object> optimalSuggestion = new HashMap<>();
        optimalSuggestion.put("category", "optimal_period");
        optimalSuggestion.put("title", "Best Vacation Slot");
        optimalSuggestion.put("suggestion", "This period has multiple holidays. Take a few days off for a longer break!");
        optimalSuggestion.put("dates", Arrays.asList("2025-09-20", "2025-09-27"));
        optimalSuggestion.put("cta", "View Details");
        suggestions.add(optimalSuggestion);
        
        // Add a planning tip
        Map<String, Object> planningSuggestion = new HashMap<>();
        planningSuggestion.put("category", "planning_tip");
        planningSuggestion.put("title", "Holiday Density");
        planningSuggestion.put("suggestion", "September has several holidays. Great month for vacation planning!");
        planningSuggestion.put("dates", Arrays.asList());
        planningSuggestion.put("cta", "See Calendar");
        suggestions.add(planningSuggestion);
        
        try {
            return new ObjectMapper().writeValueAsString(suggestions);
        } catch (Exception e) {
            return "[]"; // Return empty array if JSON serialization fails
        }
    }
    
    @SuppressWarnings("unchecked")
    private List<Map<String, Object>> parseLlmResponse(String llmResponse) {
        try {
            // Try to extract JSON from the response if it's wrapped in markdown code blocks
            if (llmResponse.contains("```json")) {
                llmResponse = llmResponse.substring(
                    llmResponse.indexOf("```json") + 7,
                    llmResponse.lastIndexOf("```")
                ).trim();
            } else if (llmResponse.contains("```")) {
                llmResponse = llmResponse.substring(
                    llmResponse.indexOf("```") + 3,
                    llmResponse.lastIndexOf("```")
                ).trim();
            }
            
            return new ObjectMapper().readValue(llmResponse, List.class);
        } catch (Exception e) {
            e.printStackTrace();
            return new ArrayList<>();
        }
    }
}
