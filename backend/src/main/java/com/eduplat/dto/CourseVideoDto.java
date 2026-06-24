package com.eduplat.dto;

public class CourseVideoDto {

    private Long id;
    private String title;
    private String videoUrl;
    private String description;
    private Integer durationMinutes;
    private Long courseId;

    public CourseVideoDto(Long id, String title, String videoUrl, String description,
                          Integer durationMinutes, Long courseId) {
        this.id = id;
        this.title = title;
        this.videoUrl = videoUrl;
        this.description = description;
        this.durationMinutes = durationMinutes;
        this.courseId = courseId;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getVideoUrl() {
        return videoUrl;
    }

    public void setVideoUrl(String videoUrl) {
        this.videoUrl = videoUrl;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public Integer getDurationMinutes() {
        return durationMinutes;
    }

    public void setDurationMinutes(Integer durationMinutes) {
        this.durationMinutes = durationMinutes;
    }

    public Long getCourseId() {
        return courseId;
    }

    public void setCourseId(Long courseId) {
        this.courseId = courseId;
    }
}
