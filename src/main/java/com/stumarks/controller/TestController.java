package com.stumarks.controller;

import com.stumarks.model.Result;
import com.stumarks.service.TestService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/tests")
public class TestController {

    @Autowired
    private TestService testService;

    @PostMapping
    public ResponseEntity<?> createTest(@RequestParam String testNumber,
                                        @RequestParam String testName,
                                        @RequestParam LocalDate testDate) {
        try {
            Test test = testService.createTest(testNumber, testName, testDate);
            return new ResponseEntity<>(test, HttpStatus.CREATED);
        } catch (RuntimeException e) {
            if (e.getMessage().startsWith("409")) {
                return ResponseEntity.status(HttpStatus.CONFLICT).body(e.getMessage());
            }
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(e.getMessage());
        }
    }

    @PostMapping("/marks")
    public ResponseEntity<?> addMark(@RequestParam Long testId,
                                     @RequestParam String rollNumber,
                                     @RequestParam String subjectName,
                                     @RequestParam double mark) {
        try {
            SubjectMark subjectMark = testService.addMark(testId, rollNumber, subjectName, mark);
            Result result = new Result();
            result.setTestId(subjectMark.getTest().getId());
            result.setTestNumber(subjectMark.getTest().getTestNumber());
            result.setTestName(subjectMark.getTest().getTestName());
            result.setRollNumber(subjectMark.getStudent().getRollNumber());
            result.setStudentName(subjectMark.getStudent().getName());
            result.setSubjectName(subjectMark.getSubject().getName());
            result.setMark(subjectMark.getMark());
            result.setPercentage(subjectMark.getPercentage());
            result.setGrade(subjectMark.getGrade());
            return new ResponseEntity<>(result, HttpStatus.CREATED);
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(e.getMessage());
        }
    }

    @GetMapping("/{testNumber}/results")
    public ResponseEntity<List<Result>> getResultsByTest(@PathVariable String testNumber) {
        List<Result> results = testService.getResultsByTest(testNumber);
        return new ResponseEntity<>(results, HttpStatus.OK);
    }

    @GetMapping("/{studentId}/analytics")
    public ResponseEntity<Analytics> getAnalytics(@PathVariable Long studentId) {
        Analytics analytics = testService.getAnalyticsForStudent(studentId);
        return new ResponseEntity<>(analytics, HttpStatus.OK);
    }
}