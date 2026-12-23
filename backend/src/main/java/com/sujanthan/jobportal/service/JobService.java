package com.sujanthan.jobportal.service;

import com.sujanthan.jobportal.dto.JobDtos.*;
import com.sujanthan.jobportal.model.AppUser;
import com.sujanthan.jobportal.model.JobPost;
import com.sujanthan.jobportal.repository.JobRepository;
import com.sujanthan.jobportal.repository.UserRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
public class JobService {

    private final JobRepository jobRepository;
    private final UserRepository userRepository;

    public JobService(JobRepository jobRepository, UserRepository userRepository) {
        this.jobRepository = jobRepository;
        this.userRepository = userRepository;
    }

    public List<JobResponse> getAllJobs(String keyword, String location) {
        String k = keyword == null ? "" : keyword.trim();
        String l = location == null ? "" : location.trim();
        return jobRepository.search(k, l).stream().map(JobResponse::from).toList();
    }

    public JobResponse getJobById(Long id) {
        JobPost job = jobRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Job not found"));
        return JobResponse.from(job);
    }

    public JobResponse createJob(JobRequest request, String companyEmail) {
        AppUser company = userRepository.findByEmail(companyEmail)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED, "User not found"));
        String companyName = company.getCompanyName() != null && !company.getCompanyName().isBlank()
                ? company.getCompanyName() : company.getName();
        JobPost job = new JobPost(request.title(), companyName, request.location(),
                request.jobType(), request.salaryRange(), request.description(), company);
        return JobResponse.from(jobRepository.save(job));
    }

    public List<JobResponse> getMyJobs(String companyEmail) {
        return jobRepository.findByPostedByEmailOrderByPostedAtDesc(companyEmail)
                .stream().map(JobResponse::from).toList();
    }
}
