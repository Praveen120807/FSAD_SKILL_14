package com.skill14.backend.model;

public class User {

    private final long id;
    private final String username;
    private final String email;
    private final String fullName;
    private final String password;

    public User(long id, String username, String email, String fullName, String password) {
        this.id = id;
        this.username = username;
        this.email = email;
        this.fullName = fullName;
        this.password = password;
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

    public String getPassword() {
        return password;
    }
}
