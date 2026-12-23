package com.sujanthan.jobportal.service;

import com.sujanthan.jobportal.dto.ApplicationDtos.*;
import com.sujanthan.jobportal.model.AppUser;
import com.sujanthan.jobportal.model.JobApplication;
import com.sujanthan.jobportal.model.JobPost;
import com.sujanthan.jobportal.repository.ApplicationRepository;
import com.sujanthan.jobportal.repository.JobRepository;
import com.sujanthan.jobportal.repository.UserRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
public class ApplicationService {

    private final ApplicationRepository applicationRepository;
    private final JobRepository jobRepository;
    private final UserRepository userRepository;

    public ApplicationService(ApplicationRepository applicationRepository,
                              JobRepository jobRepository, UserRepository userRepository) {
        this.applicationRepository = applicationRepository;
        this.jobRepository = jobRepository;
        this.userRepository = userRepository;
    }

    public ApplicationResponse apply(Long jobId, ApplyRequest request, String candidateEmail) {
        if (applicationRepository.existsByJobIdAndCandidateEmail(jobId, candidateEmail)) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "You already applied for this job");
        }
        JobPost job = jobRepository.findById(jobId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Job not found"));
        AppUser candidate = userRepository.findByEmail(candidateEmail)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED, "User not found"));
        JobApplication saved = applicationRepository.save(
                new JobApplication(job, candidate, request.coverLetter()));
        return ApplicationResponse.from(saved);
    }

    public List<ApplicationResponse> myApplications(String candidateEmail) {
        return applicationRepository.findByCandidateEmailOrderByAppliedAtDesc(candidateEmail)
                .stream().map(ApplicationResponse::from).toList();
    }

    public List<ApplicationResponse> applicationsForMyJobs(String companyEmail) {
        return applicationRepository.findByJobPostedByEmailOrderByAppliedAtDesc(companyEmail)
                .stream().map(ApplicationResponse::from).toList();
    }
}
