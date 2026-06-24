package com.eduplat.controller;

import com.eduplat.dto.CourseVideoDto;
import com.eduplat.service.CourseVideoService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/videos")
public class CourseVideoController {

    private final CourseVideoService videoService;

    public CourseVideoController(CourseVideoService videoService) {
        this.videoService = videoService;
    }

    @GetMapping("/course/{courseId}")
    public ResponseEntity<List<CourseVideoDto>> getVideosByCourse(@PathVariable Long courseId) {
        return ResponseEntity.ok(videoService.getVideosByCourse(courseId));
    }

    @PostMapping
    @PreAuthorize("hasRole('TUTOR')")
    public ResponseEntity<CourseVideoDto> createVideo(@RequestBody CourseVideoDto dto) {
        return ResponseEntity.ok(videoService.createVideo(dto));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('TUTOR')")
    public ResponseEntity<CourseVideoDto> updateVideo(@PathVariable Long id, @RequestBody CourseVideoDto dto) {
        return ResponseEntity.ok(videoService.updateVideo(id, dto));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('TUTOR')")
    public ResponseEntity<Void> deleteVideo(@PathVariable Long id) {
        videoService.deleteVideo(id);
        return ResponseEntity.noContent().build();
    }
}
