package com.eduplat.repository;

import com.eduplat.model.Course;
import com.eduplat.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface CourseRepository extends JpaRepository<Course, Long> {
    List<Course> findByTutor(User tutor);
}
