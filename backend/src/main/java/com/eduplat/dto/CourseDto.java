package com.eduplat.dto;

public class CourseDto {

    private Long id;
    private String title;
    private String description;
    private String category;
    private Long tutorId;
    private String tutorName;

    public CourseDto(Long id, String title, String description, String category, Long tutorId, String tutorName) {
        this.id = id;
        this.title = title;
        this.description = description;
        this.category = category;
        this.tutorId = tutorId;
        this.tutorName = tutorName;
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

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }

    public Long getTutorId() {
        return tutorId;
    }

    public void setTutorId(Long tutorId) {
        this.tutorId = tutorId;
    }

    public String getTutorName() {
        return tutorName;
    }

    public void setTutorName(String tutorName) {
        this.tutorName = tutorName;
    }
}
