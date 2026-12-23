package com.sujanthan.jobportal.controller;

import com.sujanthan.jobportal.dto.ApplicationDtos.*;
import com.sujanthan.jobportal.service.ApplicationService;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/applications")
public class ApplicationController {

    private final ApplicationService applicationService;

    public ApplicationController(ApplicationService applicationService) {
        this.applicationService = applicationService;
    }

    @PostMapping("/{jobId}")
    public ApplicationResponse apply(@PathVariable Long jobId,
                                     @RequestBody ApplyRequest request,
                                     Authentication auth) {
        return applicationService.apply(jobId, request, auth.getName());
    }

    @GetMapping("/my")
    public List<ApplicationResponse> myApplications(Authentication auth) {
        return applicationService.myApplications(auth.getName());
    }

    @GetMapping("/company")
    public List<ApplicationResponse> companyApplications(Authentication auth) {
        return applicationService.applicationsForMyJobs(auth.getName());
    }
}
