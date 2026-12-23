package com.sujanthan.jobportal.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "job_posts")
public class JobPost {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String title;
    private String companyName;
    private String location;
    private String jobType;
    private String salaryRange;

    @Column(length = 3000)
    private String description;

    private LocalDateTime postedAt = LocalDateTime.now();

    @ManyToOne
    @JoinColumn(name = "posted_by")
    private AppUser postedBy;

    public JobPost() {
    }

    public JobPost(String title, String companyName, String location, String jobType,
                   String salaryRange, String description, AppUser postedBy) {
        this.title = title;
        this.companyName = companyName;
        this.location = location;
        this.jobType = jobType;
        this.salaryRange = salaryRange;
        this.description = description;
        this.postedBy = postedBy;
    }

    public Long getId() { return id; }
    public String getTitle() { return title; }
    public String getCompanyName() { return companyName; }
    public String getLocation() { return location; }
    public String getJobType() { return jobType; }
    public String getSalaryRange() { return salaryRange; }
    public String getDescription() { return description; }
    public LocalDateTime getPostedAt() { return postedAt; }
    public AppUser getPostedBy() { return postedBy; }
}
