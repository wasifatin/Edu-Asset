package com.examsphere.service;

/**
 * Coordinates initialization and full restoration of institutional demonstration datasets
 * across all EduAsset services.
 *
 * @author EduAsset Team
 * @version 1.0
 */
public final class SampleDataInitializer {

    private SampleDataInitializer() {
    }

    /**
     * Touches all core services on startup so any missing/empty storage files are
     * automatically populated with cohesive demonstration records.
     */
    public static void initializeAllIfEmpty() {
        AuthService.getInstance();
        StudentService.getInstance();
        CourseService.getInstance();
        SeatAllocationService.getInstance();
        ExamService.getInstance();
        AttendanceService.getInstance();
        MarksService.getInstance();
        ResultService.getInstance();
        ApplicationService.getInstance();
    }

    /**
     * Resets all persistent stores to the clean DIU Spring 2026 demonstration dataset.
     */
    public static void restoreAllSampleDatasets() {
        AuthService.getInstance().initializeDefaultUsers();
        CourseService.getInstance().resetToSampleData();
        SeatAllocationService.getInstance().resetToSampleData();
        ExamService.getInstance().resetToSampleData();
        AttendanceService.getInstance().resetToSampleData();
        MarksService.getInstance().resetToSampleData();
        ResultService.getInstance().resetToSampleData();
        ApplicationService.getInstance().resetToSampleData();
    }

    /**
     * Command-line entry point to regenerate clean sample binary files in ./data/.
     */
    public static void main(String[] args) {
        restoreAllSampleDatasets();
        System.out.println("Clean DIU demonstration sample datasets initialized in ./data/");
    }
}
