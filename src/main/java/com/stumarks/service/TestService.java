package com.stumarks.service;

import com.stumarks.model.Result;
import com.stumarks.model.Student;
import com.stumarks.model.SubjectMark;
import com.stumarks.model.Test;
import com.stumarks.model.User;
import com.stumarks.repository.ResultRepository;
import com.stumarks.repository.StudentRepository;
import com.stumarks.repository.SubjectMarkRepository;
import com.stumarks.repository.TestRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class TestService {

    @Autowired
    private TestRepository testRepository;

    @Autowired
    private SubjectMarkRepository subjectMarkRepository;

    @Autowired
    private StudentRepository studentRepository;

    @Autowired
    private ResultRepository resultRepository;

    @Transactional
    public Test createTest(String testNumber, String testName, LocalDate testDate) {
        // Check for duplicate test number
        if (testRepository.existsByTestNumber(testNumber)) {
            throw new RuntimeException("409 Conflict: Exact duplicate test number");
        }

        Test test = new Test();
        test.setTestNumber(testNumber);
        test.setTestName(testName);
        test.setTestDate(testDate);
        return testRepository.save(test);
    }

    @Transactional
    public SubjectMark addMark(Long testId, String rollNumber, String subjectName, double mark) {
        Test test = testRepository.findById(testId).orElseThrow(() -> new RuntimeException("Test not found"));
        Student student = studentRepository.findByRollNumber(rollNumber).orElseThrow(() -> new RuntimeException("Student not found"));

        // Check if subject exists, otherwise create it
        Subject subject = test.getSubjectMarks().stream()
                .map(SubjectMark::getSubject)
                .flatMap(s -> subjectName.equals(s.getName()) ? java.util.Optional.of(s) : java.util.Optional.empty())
                .orElseGet(() -> {
                    Subject newSubject = new Subject();
                    newSubject.setName(subjectName);
                    return newSubject;
                });

        // Calculate percentage and grade
        double percentage = mark;
        String grade;
        if (percentage < 50) {
            grade = "Weak";
        } else if (percentage < 75) {
            grade = "Average";
        } else {
            grade = "Good";
        }

        // Check if subject mark already exists for this student-test combination
        SubjectMark existingMark = subjectMarkRepository.findByStudentAndTestAndStudent_RollNumberAndTest_TestNumber(
                student, test, rollNumber, test.getTestNumber());

        if (existingMark != null) {
            // Update existing mark
            existingMark.setMark(mark);
            existingMark.setPercentage(percentage);
            existingMark.setGrade(grade);
            existingMark.setSubject(newSubject);
            return subjectMarkRepository.save(existingMark);
        }

        SubjectMark subjectMark = new SubjectMark();
        subjectMark.setMark(mark);
        subjectMark.setPercentage(percentage);
        subjectMark.setGrade(grade);
        subjectMark.setStudent(student);
        subjectMark.setTest(test);
        subjectMark.setSubject(newSubject);

        return subjectMarkRepository.save(subjectMark);
    }

    public List<Result> getResultsByTest(String testNumber) {
        Test test = testRepository.findByTestNumber(testNumber).orElseThrow(() -> new RuntimeException("Test not found"));
        return resultRepository.findByTestTestNumber(testNumber);
    }

    public Analytics getAnalyticsForStudent(Long studentId) {
        Student student = studentRepository.findById(studentId).orElseThrow();
        List<SubjectMark> marks = subjectMarkRepository.findByStudent(student);

        if (marks.isEmpty()) {
            return new Analytics(studentId, 0.0, "No Data", 0.0, "No Trend");
        }

        double totalPercentage = marks.stream().mapToDouble(SubjectMark::getPercentage).average().orElse(0.0);
        String overallTrend = determineTrend(marks);

        return new Analytics(studentId, totalPercentage, calculateOverallGrade(totalPercentage), perTestAnalytics(marks), overallTrend);
    }

    private String calculateOverallGrade(double percentage) {
        if (percentage < 50) return "Weak";
        if (percentage < 75) return "Average";
        return "Good";
    }

    private String determineTrend(List<SubjectMark> marks) {
        if (marks.size() < 2) return "Insufficient Data";
        // Simple trend based on first half vs second half performance
        int size = marks.size();
        double firstHalf = marks.subList(0, size / 2).stream().mapToDouble(SubjectMark::getPercentage).average().orElse(0);
        double secondHalf = marks.subList(size / 2, size).stream().mapToDouble(SubjectMark::getPercentage).average().orElse(0);
        if (secondHalf > firstHalf + 10) return "Improving";
        if (secondHalf < firstHalf - 10) return "Declining";
        return "Stable";
    }

    private String perTestAnalytics(List<SubjectMark> marks) {
        return marks.stream()
                .map(m -> String.format("Test: %s - %.1f%% (%s)", m.getTest().getTestName(), m.getPercentage(), m.getGrade()))
                .collect(java.util.stream.Collectors.joining(", "));
    }
}