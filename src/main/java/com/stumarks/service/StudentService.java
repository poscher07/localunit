package com.stumarks.service;

import com.stumarks.model.Student;
import com.stumarks.model.User;
import com.stumarks.repository.StudentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class StudentService {

    @Autowired
    private StudentRepository studentRepository;

    @Autowired
    private AuthService authService;

    @Transactional
    public Student createStudent(String rollNumber, String name, Long teacherId) {
        User teacher = authService.getUserById(teacherId);
        if (teacher == null) {
            throw new RuntimeException("Teacher not found");
        }

        // Check for duplicate roll number only (names can duplicate)
        if (studentRepository.existsByRollNumber(rollNumber)) {
            throw new RuntimeException("409 Conflict: Exact duplicate roll number");
        }

        Student student = new Student();
        student.setRollNumber(rollNumber);
        student.setName(name);
        student.setTeacher(teacher);
        // Allow duplicate names - only roll number check is enforced
        return studentRepository.save(student);
    }

    public List<Student> getSortedStudents() {
        return studentRepository.findAllByOrderByRollNumberAsc();
    }
}