package com.team.courseenrollment.controller;

import com.team.courseenrollment.model.Course;
import com.team.courseenrollment.model.Enrollment;
import com.team.courseenrollment.service.CourseService;
import com.team.courseenrollment.service.EnrollmentService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/courses")
@RequiredArgsConstructor
public class CourseController {

    private final CourseService courseService;
    private final EnrollmentService enrollmentService;

    @GetMapping
    public ResponseEntity<List<Course>> getAllCourses() {
        return ResponseEntity.ok(courseService.getAllCourses());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Course> getCourseById(@PathVariable Long id) {
        return ResponseEntity.ok(courseService.getCourseById(id));
    }

    @GetMapping("/{id}/students")
    public ResponseEntity<List<Enrollment>> getStudentsByCourse(@PathVariable Long id) {
        return ResponseEntity.ok(enrollmentService.getStudentsByCourse(id));
    }
}
