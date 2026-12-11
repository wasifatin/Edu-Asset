package com.examsphere.service;

import com.examsphere.exception.AuthorizationException;
import com.examsphere.exception.InvalidApplicationException;
import com.examsphere.model.ApplicationRequest;
import com.examsphere.model.User;
import com.examsphere.storage.FileStorageService;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

/**
 * Service managing student grievances, recheck requests, examination retake submissions,
 * and administrative approval workflows.
 *
 * @author EduAsset Team
 * @version 1.0
 */
public class ApplicationService {

    private static ApplicationService instance;

    private final FileStorageService storage;
    private final List<ApplicationRequest> applications;

    private ApplicationService() {
        this.storage = FileStorageService.getInstance();
        this.applications = new ArrayList<>(storage.loadApplications());
        if (this.applications.isEmpty()) {
            seedInitialApplications();
        }
    }

    public static synchronized ApplicationService getInstance() {
        if (instance == null) {
            instance = new ApplicationService();
        }
        return instance;
    }

    public synchronized void resetToSampleData() {
        this.applications.clear();
        seedInitialApplications();
    }

    private void seedInitialApplications() {
        ApplicationRequest a1 = new ApplicationRequest("APP-2026-001", "252-15-869", "RECHECK",
                "CSE223", "Requesting script verification for CSE223 Midterm Q3 marking.");
        a1.setStatus("APPROVED");
        a1.setSubmissionDate("2026-11-28");
        a1.setAdminComments("Verified by Controller — +2 marks added.");

        ApplicationRequest a2 = new ApplicationRequest("APP-2026-002", "252-15-035", "MISSING_MARKS",
                "CSE222", "Lab Report 4 evaluation marks were missing on initial draft sheet.");
        a2.setStatus("UNDER_REVIEW");
        a2.setSubmissionDate("2026-11-30");
        a2.setAdminComments("Forwarded to course teacher Pranto Protim Choudhury.");

        ApplicationRequest a3 = new ApplicationRequest("APP-2026-003", "252-15-070", "RECHECK",
                "CSE221", "Requesting review of Quiz 2 average calculation.");
        a3.setStatus("PENDING");
        a3.setSubmissionDate("2026-12-01");
        a3.setAdminComments("Awaiting review by Examination Committee.");

        ApplicationRequest a4 = new ApplicationRequest("APP-2026-004", "252-15-170", "RETAKE",
                "CSE221", "Applying for supplementary retake assessment due to documented medical absence.");
        a4.setStatus("PENDING");
        a4.setSubmissionDate("2026-12-02");
        a4.setAdminComments("Medical certificate attached; pending approval.");

        applications.add(a1);
        applications.add(a2);
        applications.add(a3);
        applications.add(a4);
        storage.saveApplications(applications);
    }

    public synchronized void submitApplication(ApplicationRequest app) throws InvalidApplicationException {
        if (app == null) {
            throw new InvalidApplicationException("Application details cannot be null.");
        }
        if (app.getStudentId() == null || app.getStudentId().trim().isEmpty()) {
            throw new InvalidApplicationException("Student ID is required to submit an application.");
        }
        if (app.getDescription() == null || app.getDescription().trim().isEmpty()) {
            throw new InvalidApplicationException("Application description/reason cannot be blank.");
        }

        if (app.getApplicationId() == null || app.getApplicationId().trim().isEmpty()) {
            app.setApplicationId("APP-" + System.currentTimeMillis() % 100000);
        }
        app.setStatus("PENDING");
        app.setSubmissionDate(LocalDate.now().toString());
        app.setLastUpdated(LocalDate.now().toString());

        applications.add(app);
        storage.saveApplications(applications);
    }

    public synchronized void updateApplicationStatus(String appId, String status, String comments)
            throws AuthorizationException {
        User current = AuthService.getInstance().getCurrentUser();
        if (current == null || ("STUDENT".equalsIgnoreCase(current.getRole()))) {
            throw new AuthorizationException("Only administrative staff or coordinators can update application statuses.");
        }

        ApplicationRequest app = getApplicationById(appId);
        if (app != null) {
            app.setStatus(status);
            if (comments != null && !comments.trim().isEmpty()) {
                app.setAdminComments(comments);
            }
            app.setLastUpdated(LocalDate.now().toString());
            storage.saveApplications(applications);
        }
    }

    public synchronized ApplicationRequest getApplicationById(String appId) {
        if (appId == null) return null;
        for (ApplicationRequest a : applications) {
            if (a.getApplicationId().equalsIgnoreCase(appId.trim())) {
                return a;
            }
        }
        return null;
    }

    public synchronized List<ApplicationRequest> getAllApplications() {
        return new ArrayList<>(applications);
    }

    public synchronized List<ApplicationRequest> getApplicationsByStudent(String studentId) {
        if (studentId == null) return new ArrayList<>();
        return applications.stream()
                .filter(a -> studentId.equalsIgnoreCase(a.getStudentId()))
                .collect(Collectors.toList());
    }

    public synchronized List<ApplicationRequest> getApplicationsByStatus(String status) {
        if (status == null || "ALL".equalsIgnoreCase(status)) return getAllApplications();
        return applications.stream()
                .filter(a -> status.equalsIgnoreCase(a.getStatus()))
                .collect(Collectors.toList());
    }

    public synchronized List<ApplicationRequest> getPendingApplications() {
        return applications.stream()
                .filter(a -> "PENDING".equalsIgnoreCase(a.getStatus()) || "UNDER_REVIEW".equalsIgnoreCase(a.getStatus()))
                .collect(Collectors.toList());
    }
}

