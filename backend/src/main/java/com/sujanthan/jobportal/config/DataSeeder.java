package com.sujanthan.jobportal.config;

import com.sujanthan.jobportal.model.*;
import com.sujanthan.jobportal.repository.JobRepository;
import com.sujanthan.jobportal.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

// Seeds a demo company and sample jobs on first run. Demo login: hr@techsolutions.lk / demo1234
@Component
public class DataSeeder implements CommandLineRunner {

    private final UserRepository userRepository;
    private final JobRepository jobRepository;
    private final PasswordEncoder passwordEncoder;

    public DataSeeder(UserRepository userRepository, JobRepository jobRepository,
                      PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.jobRepository = jobRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(String... args) {
        if (jobRepository.count() > 0) return;

        AppUser company = userRepository.save(new AppUser(
                "Nimal Perera", "hr@techsolutions.lk",
                passwordEncoder.encode("demo1234"), Role.COMPANY, "TechSolutions LK"));

        jobRepository.save(new JobPost("Junior Java Developer", "TechSolutions LK", "Colombo",
                "Full-time", "LKR 150,000 - 220,000",
                "We are looking for a junior Java developer who knows Spring Boot, REST APIs and MySQL/PostgreSQL. You will work with our backend team on client projects. Fresh graduates with good projects are welcome to apply.", company));

        jobRepository.save(new JobPost("React Frontend Developer", "TechSolutions LK", "Remote",
                "Remote", "LKR 180,000 - 260,000",
                "Build responsive web interfaces with React and Tailwind CSS. You should be comfortable with REST APIs, Git and component-based design.", company));

        jobRepository.save(new JobPost("Software Engineering Intern", "TechSolutions LK", "Kandy",
                "Internship", "LKR 40,000 - 60,000",
                "6-month internship for BICT / Computer Science undergraduates. You will learn Spring Boot, React and how a real software team works with Git and code reviews.", company));

        jobRepository.save(new JobPost("Full Stack Developer (Spring Boot + React)", "TechSolutions LK", "Colombo",
                "Full-time", "LKR 280,000 - 380,000",
                "Own features end to end: Spring Boot APIs, PostgreSQL, JWT security and a React frontend. 2+ years of experience preferred.", company));

        jobRepository.save(new JobPost("QA Engineer", "TechSolutions LK", "Negombo",
                "Full-time", "LKR 120,000 - 180,000",
                "Manual and API testing for web applications. Experience with Postman and writing clear bug reports is important.", company));

        jobRepository.save(new JobPost("DevOps Engineer", "TechSolutions LK", "Remote",
                "Remote", "LKR 320,000 - 450,000",
                "Docker, CI/CD pipelines and cloud deployment for Spring Boot services. AWS or Azure experience is a plus.", company));
    }
}
