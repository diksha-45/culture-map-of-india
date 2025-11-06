package com.example.demo.Auth;

import org.springframework.stereotype.Service;

import java.util.*;

@Service
public class AuthService {
    private final Map<String, AuthUser> usersByEmail = new HashMap<>();
    private final Map<String, String> sessions = new HashMap<>(); // token -> email

    public synchronized AuthUser signup(String name, String email, String password) {
        if (usersByEmail.containsKey(email)) {
            throw new IllegalArgumentException("Email already exists");
        }
        AuthUser u = new AuthUser();
        u.setId(UUID.randomUUID().toString());
        u.setName(name);
        u.setEmail(email);
        u.setPassword(password);
        usersByEmail.put(email, u);
        return u;
    }

    public synchronized String login(String email, String password) {
        AuthUser u = usersByEmail.get(email);
        if (u == null || !Objects.equals(u.getPassword(), password)) {
            throw new IllegalArgumentException("Invalid credentials");
        }
        String token = UUID.randomUUID().toString();
        sessions.put(token, email);
        return token;
    }

    public Optional<AuthUser> getUserByToken(String token) {
        String email = sessions.get(token);
        if (email == null) return Optional.empty();
        return Optional.ofNullable(usersByEmail.get(email));
    }
}


