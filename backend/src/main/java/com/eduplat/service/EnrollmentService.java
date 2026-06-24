package com.eduplat.service;

import com.eduplat.dto.DashboardDto;
import com.eduplat.dto.EnrollmentDto;
import com.eduplat.model.Course;
import com.eduplat.model.CourseStatus;
import com.eduplat.model.Enrollment;
import com.eduplat.model.User;
import com.eduplat.repository.CourseRepository;
import com.eduplat.repository.EnrollmentRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.time.LocalDateTime;
import java.util.List;

@Service
public class EnrollmentService {

    private final EnrollmentRepository enrollmentRepository;
    private final CourseRepository courseRepository;
    private final UserService userService;

    public EnrollmentService(EnrollmentRepository enrollmentRepository,
                             CourseRepository courseRepository,
                             UserService userService) {
        this.enrollmentRepository = enrollmentRepository;
        this.courseRepository = courseRepository;
        this.userService = userService;
    }

    public List<EnrollmentDto> getStudentEnrollments() {
        User student = userService.getCurrentUser();
        return enrollmentRepository.findByStudent(student).stream()
                .map(this::toDto)
                .toList();
    }

    public DashboardDto getDashboardStats() {
        User student = userService.getCurrentUser();
        List<Enrollment> enrollments = enrollmentRepository.findByStudent(student);

        int completed = enrollments.stream()
                .filter(e -> e.getStatus() == CourseStatus.COMPLETED)
                .mapToInt(e -> 1).sum();
        int inProgress = enrollments.stream()
                .filter(e -> e.getStatus() == CourseStatus.IN_PROGRESS)
                .mapToInt(e -> 1).sum();
        int notStarted = enrollments.stream()
                .filter(e -> e.getStatus() == CourseStatus.NOT_STARTED)
                .mapToInt(e -> 1).sum();

        return new DashboardDto(enrollments.size(), completed, inProgress, notStarted);
    }

    @Transactional
    public EnrollmentDto enrollInCourse(Long courseId) {
        User student = userService.getCurrentUser();
        Course course = courseRepository.findById(courseId)
                .orElseThrow(() -> new RuntimeException("Course not found"));

        if (enrollmentRepository.existsByStudentAndCourseId(student, courseId)) {
            throw new RuntimeException("Already enrolled in this course");
        }

        Enrollment enrollment = new Enrollment();
        enrollment.setStudent(student);
        enrollment.setCourse(course);
        enrollment.setStatus(CourseStatus.NOT_STARTED);
        enrollment.setProgressPercent(0);

        return toDto(enrollmentRepository.save(enrollment));
    }

    @Transactional
    public EnrollmentDto updateProgress(Long enrollmentId, Integer progressPercent) {
        User student = userService.getCurrentUser();
        Enrollment enrollment = enrollmentRepository.findById(enrollmentId)
                .orElseThrow(() -> new RuntimeException("Enrollment not found"));

        if (!enrollment.getStudent().getId().equals(student.getId())) {
            throw new RuntimeException("Not authorized");
        }

        enrollment.setProgressPercent(progressPercent);

        if (progressPercent >= 100) {
            enrollment.setStatus(CourseStatus.COMPLETED);
            enrollment.setCompletedAt(LocalDateTime.now());
        } else if (progressPercent > 0) {
            enrollment.setStatus(CourseStatus.IN_PROGRESS);
        }

        return toDto(enrollmentRepository.save(enrollment));
    }

    private EnrollmentDto toDto(Enrollment enrollment) {
        return new EnrollmentDto(
                enrollment.getId(),
                enrollment.getCourse().getId(),
                enrollment.getCourse().getTitle(),
                enrollment.getCourse().getCategory(),
                enrollment.getStatus(),
                enrollment.getProgressPercent(),
                enrollment.getEnrolledAt() != null ? enrollment.getEnrolledAt().toString() : null,
                enrollment.getCompletedAt() != null ? enrollment.getCompletedAt().toString() : null
        );
    }
}
