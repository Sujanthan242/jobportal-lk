package com.sujanthan.jobportal.repository;

import com.sujanthan.jobportal.model.JobApplication;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ApplicationRepository extends JpaRepository<JobApplication, Long> {
    List<JobApplication> findByCandidateEmailOrderByAppliedAtDesc(String email);
    List<JobApplication> findByJobPostedByEmailOrderByAppliedAtDesc(String email);
    boolean existsByJobIdAndCandidateEmail(Long jobId, String email);
}
