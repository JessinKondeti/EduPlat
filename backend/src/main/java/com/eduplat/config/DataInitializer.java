package com.eduplat.config;

import com.eduplat.model.*;
import com.eduplat.repository.*;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
public class DataInitializer implements CommandLineRunner {

    private final UserRepository userRepository;
    private final CourseRepository courseRepository;
    private final CourseVideoRepository videoRepository;
    private final MockTestRepository mockTestRepository;
    private final MockInterviewRepository mockInterviewRepository;
    private final PasswordEncoder passwordEncoder;

    public DataInitializer(UserRepository userRepository, CourseRepository courseRepository,
                           CourseVideoRepository videoRepository,
                           MockTestRepository mockTestRepository,
                           MockInterviewRepository mockInterviewRepository,
                           PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.courseRepository = courseRepository;
        this.videoRepository = videoRepository;
        this.mockTestRepository = mockTestRepository;
        this.mockInterviewRepository = mockInterviewRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(String... args) {
        if (userRepository.count() > 0) {
            return;
        }

        User admin = createUser("admin@eduplat.com", "Admin User", Role.ADMIN);
        User tutor = createUser("tutor@eduplat.com", "John Tutor", Role.TUTOR);
        User student = createUser("student@eduplat.com", "Jane Student", Role.STUDENT);

        Course javaCourse = new Course();
        javaCourse.setTitle("Java Programming Masterclass");
        javaCourse.setDescription("Learn Java from basics to advanced concepts including OOP, collections, and Spring Boot.");
        javaCourse.setCategory("Programming");
        javaCourse.setTutor(tutor);
        javaCourse = courseRepository.save(javaCourse);

        Course reactCourse = new Course();
        reactCourse.setTitle("React.js Full Course");
        reactCourse.setDescription("Build modern web applications with React, hooks, and state management.");
        reactCourse.setCategory("Web Development");
        reactCourse.setTutor(tutor);
        reactCourse = courseRepository.save(reactCourse);

        CourseVideo video1 = new CourseVideo();
        video1.setTitle("Introduction to Java");
        video1.setVideoUrl("https://www.youtube.com/embed/eIrMbAQSU34");
        video1.setDescription("Getting started with Java programming");
        video1.setDurationMinutes(45);
        video1.setCourse(javaCourse);
        videoRepository.save(video1);

        CourseVideo video2 = new CourseVideo();
        video2.setTitle("React Components & Props");
        video2.setVideoUrl("https://www.youtube.com/embed/SqcY0GlETPk");
        video2.setDescription("Understanding React components");
        video2.setDurationMinutes(30);
        video2.setCourse(reactCourse);
        videoRepository.save(video2);

        MockTest test1 = new MockTest();
        test1.setTitle("Java Fundamentals Quiz");
        test1.setDescription("Test your knowledge of Java basics, OOP, and collections.");
        test1.setCategory("Programming");
        test1.setDurationMinutes(60);
        test1.setTotalQuestions(50);
        test1.setDifficulty("Medium");
        mockTestRepository.save(test1);

        MockTest test2 = new MockTest();
        test2.setTitle("React.js Assessment");
        test2.setDescription("Evaluate your React skills with hooks, state, and routing.");
        test2.setCategory("Web Development");
        test2.setDurationMinutes(45);
        test2.setTotalQuestions(40);
        test2.setDifficulty("Hard");
        mockTestRepository.save(test2);

        MockInterview interview1 = new MockInterview();
        interview1.setTitle("Frontend Developer Interview");
        interview1.setDescription("Practice common frontend interview questions on HTML, CSS, JS, and React.");
        interview1.setCategory("Web Development");
        interview1.setDurationMinutes(45);
        interview1.setDifficulty("Medium");
        mockInterviewRepository.save(interview1);

        MockInterview interview2 = new MockInterview();
        interview2.setTitle("Backend Java Interview");
        interview2.setDescription("Practice Spring Boot, REST APIs, and database design questions.");
        interview2.setCategory("Programming");
        interview2.setDurationMinutes(60);
        interview2.setDifficulty("Hard");
        mockInterviewRepository.save(interview2);
    }

    private User createUser(String email, String fullName, Role role) {
        User user = new User();
        user.setEmail(email);
        user.setPassword(passwordEncoder.encode("password123"));
        user.setFullName(fullName);
        user.setRole(role);
        user.setActive(true);
        return userRepository.save(user);
    }
}
