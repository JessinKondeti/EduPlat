package com.eduplat.service;

import com.eduplat.dto.UserDto;
import com.eduplat.model.Role;
import com.eduplat.model.User;
import com.eduplat.repository.UserRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;

@Service
public class AdminService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public AdminService(UserRepository userRepository, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    public List<UserDto> getStudents() {
        return userRepository.findByRole(Role.STUDENT).stream()
                .map(this::toDto)
                .toList();
    }

    public List<UserDto> getTutors() {
        return userRepository.findByRole(Role.TUTOR).stream()
                .map(this::toDto)
                .toList();
    }

    @Transactional
    public UserDto createUser(UserDto dto, String password) {
        if (userRepository.existsByEmail(dto.getEmail())) {
            throw new RuntimeException("Email already exists");
        }

        if (dto.getRole() == Role.ADMIN) {
            throw new RuntimeException("Cannot create admin users via this endpoint");
        }

        User user = new User();
        user.setEmail(dto.getEmail());
        user.setPassword(passwordEncoder.encode(password));
        user.setFullName(dto.getFullName());
        user.setRole(dto.getRole());
        user.setActive(true);

        return toDto(userRepository.save(user));
    }

    @Transactional
    public void deleteUser(Long id) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found"));

        if (user.getRole() == Role.ADMIN) {
            throw new RuntimeException("Cannot delete admin users");
        }

        userRepository.delete(user);
    }

    private UserDto toDto(User user) {
        return new UserDto(user.getId(), user.getEmail(), user.getFullName(), user.getRole(), user.isActive());
    }
}
