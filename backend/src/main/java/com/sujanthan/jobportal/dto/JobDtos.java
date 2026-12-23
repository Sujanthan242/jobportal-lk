package com.sujanthan.jobportal.dto;

import com.sujanthan.jobportal.model.JobPost;
import java.time.LocalDateTime;

public class JobDtos {

    public record JobRequest(
            String title,
            String location,
            String jobType,
            String salaryRange,
            String description) {
    }

    public record JobResponse(
            Long id, String title, String companyName, String location,
            String jobType, String salaryRange, String description, LocalDateTime postedAt) {

        public static JobResponse from(JobPost job) {
            return new JobResponse(job.getId(), job.getTitle(), job.getCompanyName(),
                    job.getLocation(), job.getJobType(), job.getSalaryRange(),
                    job.getDescription(), job.getPostedAt());
        }
    }
}
