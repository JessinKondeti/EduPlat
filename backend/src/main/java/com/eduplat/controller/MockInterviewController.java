package com.eduplat.controller;

import com.eduplat.model.MockInterview;
import com.eduplat.repository.MockInterviewRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/mock-interviews")
public class MockInterviewController {

    private final MockInterviewRepository mockInterviewRepository;

    public MockInterviewController(MockInterviewRepository mockInterviewRepository) {
        this.mockInterviewRepository = mockInterviewRepository;
    }

    @GetMapping
    public ResponseEntity<List<MockInterview>> getAll() {
        return ResponseEntity.ok(mockInterviewRepository.findAll());
    }

    @GetMapping("/{id}")
    public ResponseEntity<MockInterview> getById(@PathVariable Long id) {
        return mockInterviewRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
}
