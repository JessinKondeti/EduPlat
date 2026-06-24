package com.eduplat.dto;

public class DashboardDto {

    private int enrolledCount;
    private int completedCount;
    private int inProgressCount;
    private int notStartedCount;

    public DashboardDto(int enrolledCount, int completedCount, int inProgressCount, int notStartedCount) {
        this.enrolledCount = enrolledCount;
        this.completedCount = completedCount;
        this.inProgressCount = inProgressCount;
        this.notStartedCount = notStartedCount;
    }

    public int getEnrolledCount() {
        return enrolledCount;
    }

    public void setEnrolledCount(int enrolledCount) {
        this.enrolledCount = enrolledCount;
    }

    public int getCompletedCount() {
        return completedCount;
    }

    public void setCompletedCount(int completedCount) {
        this.completedCount = completedCount;
    }

    public int getInProgressCount() {
        return inProgressCount;
    }

    public void setInProgressCount(int inProgressCount) {
        this.inProgressCount = inProgressCount;
    }

    public int getNotStartedCount() {
        return notStartedCount;
    }

    public void setNotStartedCount(int notStartedCount) {
        this.notStartedCount = notStartedCount;
    }
}
