package com.stumarks.controller;

import com.stumarks.model.Student;
import com.stumarks.service.StudentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/students")
public class StudentController {

    @Autowired
    private StudentService studentService;

    @PostMapping
    public ResponseEntity<?> createStudent(@RequestParam String rollNumber,
                                           @RequestParam String name,
                                           @RequestParam Long teacherId) {
        try {
            Student student = studentService.createStudent(rollNumber, name, teacherId);
            return new ResponseEntity<>(student, HttpStatus.CREATED);
        } catch (RuntimeException e) {
            if (e.getMessage().startsWith("409")) {
                return ResponseEntity.status(HttpStatus.CONFLICT).body(e.getMessage());
            }
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(e.getMessage());
        }
    }

    @GetMapping("/sorted")
    public ResponseEntity<List<Student>> getSortedStudents() {
        List<Student> students = studentService.getSortedStudents();
        return new ResponseEntity<>(students, HttpStatus.OK);
    }
}