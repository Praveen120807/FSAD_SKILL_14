package com.skill14.backend.dto;

public class UserProfileResponse {

    private long id;
    private String username;
    private String email;
    private String fullName;

    public UserProfileResponse(long id, String username, String email, String fullName) {
        this.id = id;
        this.username = username;
        this.email = email;
        this.fullName = fullName;
    }

    public long getId() {
        return id;
    }

    public String getUsername() {
        return username;
    }

    public String getEmail() {
        return email;
    }

    public String getFullName() {
        return fullName;
    }
}
