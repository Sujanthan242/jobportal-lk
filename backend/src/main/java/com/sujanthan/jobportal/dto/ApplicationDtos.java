package com.sujanthan.jobportal.dto;

import com.sujanthan.jobportal.model.JobApplication;
import java.time.LocalDateTime;

public class ApplicationDtos {

    public record ApplyRequest(String coverLetter) {
    }

    public record ApplicationResponse(
            Long id, Long jobId, String jobTitle, String companyName,
            String candidateName, String candidateEmail,
            String coverLetter, String status, LocalDateTime appliedAt) {

        public static ApplicationResponse from(JobApplication app) {
            return new ApplicationResponse(app.getId(), app.getJob().getId(),
                    app.getJob().getTitle(), app.getJob().getCompanyName(),
                    app.getCandidate().getName(), app.getCandidate().getEmail(),
                    app.getCoverLetter(), app.getStatus(), app.getAppliedAt());
        }
    }
}
