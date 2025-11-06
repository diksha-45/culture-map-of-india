package com.example.demo.Auth;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = {"http://localhost:3000", "http://localhost:3001", "http://localhost:3002"})
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/signup")
    public ResponseEntity<?> signup(@RequestBody Map<String, String> body) {
        try {
            AuthUser user = authService.signup(body.get("name"), body.get("email"), body.get("password"));
            Map<String, Object> res = new HashMap<>();
            res.put("user", mask(user));
            return ResponseEntity.ok(res);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Map<String, String> body) {
        try {
            String token = authService.login(body.get("email"), body.get("password"));
            AuthUser user = authService.getUserByToken(token).orElse(null);
            Map<String, Object> res = new HashMap<>();
            res.put("token", token);
            res.put("user", mask(user));
            return ResponseEntity.ok(res);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.status(401).body(Map.of("error", e.getMessage()));
        }
    }

    private Map<String, Object> mask(AuthUser u) {
        if (u == null) return null;
        return Map.of(
                "id", u.getId(),
                "name", u.getName(),
                "email", u.getEmail()
        );
    }
}


