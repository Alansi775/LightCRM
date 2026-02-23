package com.lightcrm.controller;

import com.lightcrm.model.Role;
import com.lightcrm.model.User;
import com.lightcrm.security.JwtUtil;
import com.lightcrm.service.UserService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/auth")
public class AuthController {
    private final UserService userService;
    private final JwtUtil jwtUtil;
    private final org.springframework.security.crypto.password.PasswordEncoder passwordEncoder;

    public AuthController(UserService userService, JwtUtil jwtUtil, org.springframework.security.crypto.password.PasswordEncoder passwordEncoder) {
        this.userService = userService;
        this.jwtUtil = jwtUtil;
        this.passwordEncoder = passwordEncoder;
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Map<String, String> body) {
        String u = body.get("username");
        String p = body.get("password");
        User user = userService.findByUsername(u);
        if (user == null) return ResponseEntity.status(401).body(Map.of("error","invalid"));
        if (!passwordEncoder.matches(p, user.getPassword())) return ResponseEntity.status(401).body(Map.of("error","invalid"));

        String token = jwtUtil.generateToken(user.getUsername(), user.getRole().name(), 60 * 24, user.getFirstName(), user.getLastName());
        return ResponseEntity.ok(Map.of("token", token));
    }

    // Register endpoint that can be used by SADMIN (server must validate role)
    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody Map<String, String> body, Authentication auth) {
        // only allow SADMIN (or later extend to check)
        if (auth == null || auth.getAuthorities().stream().noneMatch(a -> a.getAuthority().equals("ROLE_SADMIN"))) {
            return ResponseEntity.status(403).build();
        }
        String username = body.get("username");
        String password = body.get("password");
        String role = body.getOrDefault("role","USER");
        User created = userService.createUser(username, password, Role.valueOf(role));
        return ResponseEntity.ok(Map.of("id", created.getId()));
    }
}
