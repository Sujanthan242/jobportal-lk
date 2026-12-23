package com.sujanthan.jobportal.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "job_applications")
public class JobApplication {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "job_id")
    private JobPost job;

    @ManyToOne
    @JoinColumn(name = "candidate_id")
    private AppUser candidate;

    @Column(length = 2000)
    private String coverLetter;

    private String status = "APPLIED";
    private LocalDateTime appliedAt = LocalDateTime.now();

    public JobApplication() {
    }

    public JobApplication(JobPost job, AppUser candidate, String coverLetter) {
        this.job = job;
        this.candidate = candidate;
        this.coverLetter = coverLetter;
    }

    public Long getId() { return id; }
    public JobPost getJob() { return job; }
    public AppUser getCandidate() { return candidate; }
    public String getCoverLetter() { return coverLetter; }
    public String getStatus() { return status; }
    public LocalDateTime getAppliedAt() { return appliedAt; }
}
