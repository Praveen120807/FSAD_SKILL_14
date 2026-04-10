package com.skill14.backend.repository;

import com.skill14.backend.model.User;
import org.springframework.stereotype.Repository;

import java.util.Collection;
import java.util.Map;
import java.util.Optional;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicLong;

@Repository
public class UserRepository {

    private final Map<Long, User> usersById = new ConcurrentHashMap<>();
    private final Map<String, User> usersByUsername = new ConcurrentHashMap<>();
    private final AtomicLong sequence = new AtomicLong(1);

    public User save(String username, String email, String fullName, String password) {
        long id = sequence.getAndIncrement();
        User user = new User(id, username, email, fullName, password);
        usersById.put(id, user);
        usersByUsername.put(username.toLowerCase(), user);
        return user;
    }

    public Optional<User> findByUsername(String username) {
        return Optional.ofNullable(usersByUsername.get(username.toLowerCase()));
    }

    public Optional<User> findById(long id) {
        return Optional.ofNullable(usersById.get(id));
    }

    public boolean existsByUsername(String username) {
        return usersByUsername.containsKey(username.toLowerCase());
    }

    public Collection<User> findAll() {
        return usersById.values();
    }
}
