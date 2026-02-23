package com.lightcrm.controller;

import com.lightcrm.model.Role;
import com.lightcrm.model.User;
import com.lightcrm.service.UserService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.text.Normalizer;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/users")
public class UserController {
    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    // List users - only SADMIN
    @GetMapping
    @PreAuthorize("hasRole('SADMIN')")
    public ResponseEntity<List<User>> list() {
        return ResponseEntity.ok(userService.listAll());
    }

    // Create user by providing firstName, lastName, password and role (USER or ADMIN)
    @PostMapping
    @PreAuthorize("hasRole('SADMIN')")
    public ResponseEntity<?> create(@RequestBody Map<String, String> body) {
        String first = body.getOrDefault("firstName", "").trim();
        String last = body.getOrDefault("lastName", "").trim();
        String rawPassword = body.getOrDefault("password", "");
        String roleStr = body.getOrDefault("role", "USER");

        if (first.isEmpty() || last.isEmpty() || rawPassword.isEmpty()) {
            return ResponseEntity.badRequest().body(Map.of("error", "missing_fields"));
        }

        Role role;
        try { role = Role.valueOf(roleStr); } catch (Exception e) { role = Role.USER; }

        String base = sanitizeForUsername(first) + "." + sanitizeForUsername(last);
        String candidate;
        int suffix = 0;
        do {
            candidate = base + (suffix == 0 ? "" : String.valueOf(suffix)) + "@lcrm.com";
            suffix++;
        } while (userService.findByUsername(candidate) != null);

        User created = userService.createUser(candidate, rawPassword, role, first, last);
        Map<String, Object> resp = new HashMap<>();
        resp.put("id", created.getId());
        resp.put("username", created.getUsername());
        resp.put("role", created.getRole());
        resp.put("firstName", created.getFirstName());
        resp.put("lastName", created.getLastName());
        return ResponseEntity.ok(resp);
    }

    private String sanitizeForUsername(String s) {
        // lowercase, remove diacritics, allow letters/numbers/dot
        String n = Normalizer.normalize(s.toLowerCase(), Normalizer.Form.NFD).replaceAll("\\p{M}", "");
        n = n.replaceAll("[^a-z0-9]", "");
        if (n.isEmpty()) n = "user";
        return n;
    }
}
