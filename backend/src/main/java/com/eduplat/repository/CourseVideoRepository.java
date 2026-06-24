package com.eduplat.repository;

import com.eduplat.model.Course;
import com.eduplat.model.CourseVideo;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface CourseVideoRepository extends JpaRepository<CourseVideo, Long> {
    List<CourseVideo> findByCourse(Course course);
}
