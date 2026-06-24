package com.eduplat.controller;

import com.eduplat.dto.DashboardDto;
import com.eduplat.dto.EnrollmentDto;
import com.eduplat.service.EnrollmentService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/enrollments")
public class EnrollmentController {

    private final EnrollmentService enrollmentService;

    public EnrollmentController(EnrollmentService enrollmentService) {
        this.enrollmentService = enrollmentService;
    }

    @GetMapping
    @PreAuthorize("hasRole('STUDENT')")
    public ResponseEntity<List<EnrollmentDto>> getMyEnrollments() {
        return ResponseEntity.ok(enrollmentService.getStudentEnrollments());
    }

    @GetMapping("/dashboard")
    @PreAuthorize("hasRole('STUDENT')")
    public ResponseEntity<DashboardDto> getDashboard() {
        return ResponseEntity.ok(enrollmentService.getDashboardStats());
    }

    @PostMapping("/course/{courseId}")
    @PreAuthorize("hasRole('STUDENT')")
    public ResponseEntity<EnrollmentDto> enroll(@PathVariable Long courseId) {
        return ResponseEntity.ok(enrollmentService.enrollInCourse(courseId));
    }

    @PatchMapping("/{id}/progress")
    @PreAuthorize("hasRole('STUDENT')")
    public ResponseEntity<EnrollmentDto> updateProgress(@PathVariable Long id,
                                                        @RequestBody Map<String, Integer> body) {
        Integer progress = body.get("progressPercent");
        return ResponseEntity.ok(enrollmentService.updateProgress(id, progress));
    }
}
