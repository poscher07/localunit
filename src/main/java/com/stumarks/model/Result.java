package com.stumarks.model;

import lombok.Data;
import lombok.AllArgsConstructor;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class Result {
    private Long testId;
    private String testNumber;
    private String testName;
    private String rollNumber;
    private String studentName;
    private String subjectName;
    private double mark;
    private double percentage;
    private String grade;
}