package com.eduplat.service;

import com.eduplat.dto.CourseVideoDto;
import com.eduplat.model.Course;
import com.eduplat.model.CourseVideo;
import com.eduplat.model.User;
import com.eduplat.repository.CourseRepository;
import com.eduplat.repository.CourseVideoRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;

@Service
public class CourseVideoService {

    private final CourseVideoRepository videoRepository;
    private final CourseRepository courseRepository;
    private final UserService userService;

    public CourseVideoService(CourseVideoRepository videoRepository,
                              CourseRepository courseRepository,
                              UserService userService) {
        this.videoRepository = videoRepository;
        this.courseRepository = courseRepository;
        this.userService = userService;
    }

    public List<CourseVideoDto> getVideosByCourse(Long courseId) {
        Course course = courseRepository.findById(courseId)
                .orElseThrow(() -> new RuntimeException("Course not found"));

        return videoRepository.findByCourse(course).stream()
                .map(this::toDto)
                .toList();
    }

    @Transactional
    public CourseVideoDto createVideo(CourseVideoDto dto) {
        User tutor = userService.getCurrentUser();
        Course course = courseRepository.findById(dto.getCourseId())
                .orElseThrow(() -> new RuntimeException("Course not found"));

        if (!course.getTutor().getId().equals(tutor.getId())) {
            throw new RuntimeException("Not authorized to add videos to this course");
        }

        CourseVideo video = new CourseVideo();
        video.setTitle(dto.getTitle());
        video.setVideoUrl(dto.getVideoUrl());
        video.setDescription(dto.getDescription());
        video.setDurationMinutes(dto.getDurationMinutes());
        video.setCourse(course);

        return toDto(videoRepository.save(video));
    }

    @Transactional
    public CourseVideoDto updateVideo(Long id, CourseVideoDto dto) {
        User tutor = userService.getCurrentUser();
        CourseVideo video = videoRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Video not found"));

        if (!video.getCourse().getTutor().getId().equals(tutor.getId())) {
            throw new RuntimeException("Not authorized to update this video");
        }

        video.setTitle(dto.getTitle());
        video.setVideoUrl(dto.getVideoUrl());
        video.setDescription(dto.getDescription());
        video.setDurationMinutes(dto.getDurationMinutes());

        return toDto(videoRepository.save(video));
    }

    @Transactional
    public void deleteVideo(Long id) {
        User tutor = userService.getCurrentUser();
        CourseVideo video = videoRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Video not found"));

        if (!video.getCourse().getTutor().getId().equals(tutor.getId())) {
            throw new RuntimeException("Not authorized to delete this video");
        }

        videoRepository.delete(video);
    }

    private CourseVideoDto toDto(CourseVideo video) {
        return new CourseVideoDto(
                video.getId(),
                video.getTitle(),
                video.getVideoUrl(),
                video.getDescription(),
                video.getDurationMinutes(),
                video.getCourse().getId()
        );
    }
}
