package com.eduplat.repository;

import com.eduplat.model.MockTest;
import org.springframework.data.jpa.repository.JpaRepository;

public interface MockTestRepository extends JpaRepository<MockTest, Long> {
}
