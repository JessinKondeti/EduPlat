package com.eduplat.repository;

import com.eduplat.model.Enrollment;
import com.eduplat.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface EnrollmentRepository extends JpaRepository<Enrollment, Long> {
    List<Enrollment> findByStudent(User student);
    Optional<Enrollment> findByStudentAndCourseId(User student, Long courseId);
    boolean existsByStudentAndCourseId(User student, Long courseId);
}
