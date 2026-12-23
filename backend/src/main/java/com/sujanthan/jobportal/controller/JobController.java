package com.sujanthan.jobportal.controller;

import com.sujanthan.jobportal.dto.JobDtos.*;
import com.sujanthan.jobportal.service.JobService;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/jobs")
public class JobController {

    private final JobService jobService;

    public JobController(JobService jobService) {
        this.jobService = jobService;
    }

    @GetMapping
    public List<JobResponse> getJobs(@RequestParam(required = false) String keyword,
                                     @RequestParam(required = false) String location) {
        return jobService.getAllJobs(keyword, location);
    }

    @GetMapping("/{id}")
    public JobResponse getJob(@PathVariable Long id) {
        return jobService.getJobById(id);
    }

    @PostMapping
    public JobResponse createJob(@RequestBody JobRequest request, Authentication auth) {
        return jobService.createJob(request, auth.getName());
    }

    @GetMapping("/my")
    public List<JobResponse> myJobs(Authentication auth) {
        return jobService.getMyJobs(auth.getName());
    }
}
