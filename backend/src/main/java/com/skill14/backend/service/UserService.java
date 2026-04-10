package com.skill14.backend.service;

import com.skill14.backend.dto.LoginRequest;
import com.skill14.backend.dto.RegisterRequest;
import com.skill14.backend.dto.UserProfileResponse;
import com.skill14.backend.model.User;
import com.skill14.backend.repository.UserRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

@Service
public class UserService {

    private final UserRepository repository;

    public UserService(UserRepository repository) {
        this.repository = repository;
    }

    public UserProfileResponse register(RegisterRequest request) {
        if (repository.existsByUsername(request.getUsername())) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Username already exists");
        }

        String fullName = request.getFullName();
        if (fullName == null || fullName.isBlank()) {
            fullName = request.getUsername();
        }

        User user = repository.save(request.getUsername(), request.getEmail(), fullName, request.getPassword());
        return new UserProfileResponse(user.getId(), user.getUsername(), user.getEmail(), user.getFullName());
    }

    public UserProfileResponse login(LoginRequest request) {
        User user = repository.findByUsername(request.getUsername())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Invalid credentials"));

        if (!user.getPassword().equals(request.getPassword())) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Invalid credentials");
        }

        return new UserProfileResponse(user.getId(), user.getUsername(), user.getEmail(), user.getFullName());
    }

    public UserProfileResponse getProfile(long id) {
        User user = repository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "User not found"));

        return new UserProfileResponse(user.getId(), user.getUsername(), user.getEmail(), user.getFullName());
    }
}
