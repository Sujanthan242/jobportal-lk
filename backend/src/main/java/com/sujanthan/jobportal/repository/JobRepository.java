package com.sujanthan.jobportal.repository;

import com.sujanthan.jobportal.model.JobPost;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.util.List;

public interface JobRepository extends JpaRepository<JobPost, Long> {

    List<JobPost> findAllByOrderByPostedAtDesc();

    // search by keyword (title or company) and location, both optional
    @Query("SELECT j FROM JobPost j WHERE " +
           "(:keyword = '' OR LOWER(j.title) LIKE LOWER(CONCAT('%', :keyword, '%')) " +
           " OR LOWER(j.companyName) LIKE LOWER(CONCAT('%', :keyword, '%'))) AND " +
           "(:location = '' OR LOWER(j.location) LIKE LOWER(CONCAT('%', :location, '%'))) " +
           "ORDER BY j.postedAt DESC")
    List<JobPost> search(@Param("keyword") String keyword, @Param("location") String location);

    List<JobPost> findByPostedByEmailOrderByPostedAtDesc(String email);
}
