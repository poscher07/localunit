package com.stumarks.model;

import lombok.Data;
import lombok.AllArgsConstructor;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class Analytics {
    private Long studentId;
    private double overallPercentage;
    private String overallGrade; // Weak < 50%, Average 50-74%, Good >= 75%
    private String perTest breakdown;
    private String overallTrend; // Improving, Declining, Stable, No Trend
}