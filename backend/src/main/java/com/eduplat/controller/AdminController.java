package com.eduplat.controller;

import com.eduplat.dto.UserDto;
import com.eduplat.model.Role;
import com.eduplat.service.AdminService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/admin")
@PreAuthorize("hasRole('ADMIN')")
public class AdminController {

    private final AdminService adminService;

    public AdminController(AdminService adminService) {
        this.adminService = adminService;
    }

    @GetMapping("/students")
    public ResponseEntity<List<UserDto>> getStudents() {
        return ResponseEntity.ok(adminService.getStudents());
    }

    @GetMapping("/tutors")
    public ResponseEntity<List<UserDto>> getTutors() {
        return ResponseEntity.ok(adminService.getTutors());
    }

    @PostMapping("/users")
    public ResponseEntity<UserDto> createUser(@RequestBody Map<String, String> body) {
        UserDto dto = new UserDto(null, body.get("email"), body.get("fullName"),
                Role.valueOf(body.get("role")), true);
        return ResponseEntity.ok(adminService.createUser(dto, body.get("password")));
    }

    @DeleteMapping("/users/{id}")
    public ResponseEntity<Void> deleteUser(@PathVariable Long id) {
        adminService.deleteUser(id);
        return ResponseEntity.noContent().build();
    }
}
