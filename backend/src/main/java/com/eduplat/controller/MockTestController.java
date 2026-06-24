package com.eduplat.controller;

import com.eduplat.model.MockInterview;
import com.eduplat.model.MockTest;
import com.eduplat.repository.MockInterviewRepository;
import com.eduplat.repository.MockTestRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/mock-tests")
public class MockTestController {

    private final MockTestRepository mockTestRepository;

    public MockTestController(MockTestRepository mockTestRepository) {
        this.mockTestRepository = mockTestRepository;
    }

    @GetMapping
    public ResponseEntity<List<MockTest>> getAll() {
        return ResponseEntity.ok(mockTestRepository.findAll());
    }

    @GetMapping("/{id}")
    public ResponseEntity<MockTest> getById(@PathVariable Long id) {
        return mockTestRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
}
