package com.eduplat.service;

import com.eduplat.dto.CourseDto;
import com.eduplat.model.Course;
import com.eduplat.model.User;
import com.eduplat.repository.CourseRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;

@Service
public class CourseService {

    private final CourseRepository courseRepository;
    private final UserService userService;

    public CourseService(CourseRepository courseRepository, UserService userService) {
        this.courseRepository = courseRepository;
        this.userService = userService;
    }

    public List<CourseDto> getAllCourses() {
        return courseRepository.findAll().stream()
                .map(this::toDto)
                .toList();
    }

    public CourseDto getCourseById(Long id) {
        Course course = courseRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Course not found"));
        return toDto(course);
    }

    public List<CourseDto> getTutorCourses() {
        User tutor = userService.getCurrentUser();
        return courseRepository.findByTutor(tutor).stream()
                .map(this::toDto)
                .toList();
    }

    @Transactional
    public CourseDto createCourse(CourseDto dto) {
        User tutor = userService.getCurrentUser();

        Course course = new Course();
        course.setTitle(dto.getTitle());
        course.setDescription(dto.getDescription());
        course.setCategory(dto.getCategory());
        course.setTutor(tutor);

        return toDto(courseRepository.save(course));
    }

    @Transactional
    public CourseDto updateCourse(Long id, CourseDto dto) {
        User tutor = userService.getCurrentUser();
        Course course = courseRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Course not found"));

        if (!course.getTutor().getId().equals(tutor.getId())) {
            throw new RuntimeException("Not authorized to update this course");
        }

        course.setTitle(dto.getTitle());
        course.setDescription(dto.getDescription());
        course.setCategory(dto.getCategory());

        return toDto(courseRepository.save(course));
    }

    @Transactional
    public void deleteCourse(Long id) {
        User tutor = userService.getCurrentUser();
        Course course = courseRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Course not found"));

        if (!course.getTutor().getId().equals(tutor.getId())) {
            throw new RuntimeException("Not authorized to delete this course");
        }

        courseRepository.delete(course);
    }

    private CourseDto toDto(Course course) {
        return new CourseDto(
                course.getId(),
                course.getTitle(),
                course.getDescription(),
                course.getCategory(),
                course.getTutor().getId(),
                course.getTutor().getFullName()
        );
    }
}
