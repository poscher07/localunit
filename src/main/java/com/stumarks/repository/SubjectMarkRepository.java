package com.stumarks.repository;

import com.stumarks.model.SubjectMark;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface SubjectMarkRepository extends JpaRepository<SubjectMark, Long> {

    @Query("SELECT sm FROM SubjectMark sm WHERE sm.student = :student AND sm.test = :test")
    List<SubjectMark> findByStudentAndTest(Student student, Test test);

    SubjectMark findByStudentRollNumberAndTestTestNumber(String rollNumber, String testNumber);

    List<SubjectMark> findByStudentOrderByTestTestDateDesc(Student student);
}