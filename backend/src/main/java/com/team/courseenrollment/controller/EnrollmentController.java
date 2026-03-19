package com.team.courseenrollment.controller;

import com.team.courseenrollment.model.Enrollment;
import com.team.courseenrollment.service.EnrollmentService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/enrollments")
@RequiredArgsConstructor
public class EnrollmentController {

    private final EnrollmentService enrollmentService;

    @PostMapping
    public ResponseEntity<Enrollment> enroll(
            @RequestBody Map<String, Long> body,
            @RequestAttribute("userId") Long userId) {
        Long courseId = body.get("courseId");
        return ResponseEntity.ok(enrollmentService.enroll(userId, courseId));
    }

    @GetMapping("/my")
    public ResponseEntity<List<Enrollment>> getMyEnrollments(
            @RequestAttribute("userId") Long userId) {
        return ResponseEntity.ok(enrollmentService.getMyEnrollments(userId));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<String> unenroll(
            @PathVariable Long id,
            @RequestAttribute("userId") Long userId) {
        enrollmentService.unenroll(id, userId);
        return ResponseEntity.ok("Unenrolled successfully");
    }
}
