package com.holidaycalendar.api.model;

import java.util.Arrays;
import java.util.List;

public class SuggestionCategory {
    private String key;
    private String label;
    private String definition;
    private String example;

    public SuggestionCategory(String key, String label, String definition, String example) {
        this.key = key;
        this.label = label;
        this.definition = definition;
        this.example = example;
    }

    public String getKey() { return key; }
    public String getLabel() { return label; }
    public String getDefinition() { return definition; }
    public String getExample() { return example; }

    public static List<SuggestionCategory> getAllCategories() {
        return Arrays.asList(
            new SuggestionCategory(
                "bridge_opportunity",
                "Bridge Opportunity",
                "A holiday that falls on a Tuesday or Thursday, creating a bridge if the user takes leave on Monday or Friday, resulting in a 4-day break.",
                "Holiday: Thursday, Aug 15. Suggestion: Take leave on Friday, Aug 16 for a 4-day break (Aug 15–18)."
            ),
            new SuggestionCategory(
                "long_weekend",
                "Long Weekend",
                "A holiday that falls on a Friday or Monday, creating a 3-day weekend without taking any leave.",
                "Holiday: Monday, Jan 26. Suggestion: Enjoy a long weekend from Jan 25–27!"
            ),
            new SuggestionCategory(
                "optimal_period",
                "Optimal Period (Best Vacation Slot)",
                "A week or period where, by combining holidays and a minimal number of leave days, the user can maximize consecutive days off.",
                "Holidays: Wed, Jan 1 and Fri, Jan 3. Suggestion: Take leave on Jan 2 and Jan 4–5 for a 5-day break (Jan 1–5)."
            ),
            new SuggestionCategory(
                "planning_tip",
                "Planning Tip (Holiday Density)",
                "A month or quarter with the highest number of holidays, ideal for vacation planning.",
                "January has 5 holidays. Best month for vacation planning this quarter!"
            ),
            new SuggestionCategory(
                "smart_alert",
                "Smart Alert",
                "An upcoming holiday or weekend that could be leveraged for time off, with a call to action.",
                "Republic Day (Jan 26) is on Sunday. Consider taking Monday off for an extended weekend."
            ),
            new SuggestionCategory(
                "back_to_back",
                "Back-to-Back Holidays",
                "Two or more holidays falling on consecutive days.",
                "Thursday, Dec 25 and Friday, Dec 26 are both holidays—enjoy a 4-day weekend!"
            ),
            new SuggestionCategory(
                "sparse_holidays",
                "Sparse Holidays",
                "Months with no or only one holiday (alert user to plan accordingly).",
                "February has only one holiday. Plan your vacations in other months for longer breaks."
            )
        );
    }
}
