package com.lightcrm.service;

import com.lightcrm.model.Role;
import com.lightcrm.model.User;
import com.lightcrm.repository.UserRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class UserService {
    private final UserRepository repo;
    private final PasswordEncoder encoder;

    public UserService(UserRepository repo, PasswordEncoder encoder) {
        this.repo = repo;
        this.encoder = encoder;
    }

    public User createUser(String username, String rawPassword, Role role) {
        User u = new User(username, encoder.encode(rawPassword), role);
        return repo.save(u);
    }

    public User createUser(String username, String rawPassword, Role role, String firstName, String lastName) {
        User u = new User(username, encoder.encode(rawPassword), role, firstName, lastName);
        return repo.save(u);
    }

    public User findByUsername(String username) {
        return repo.findByUsername(username).orElse(null);
    }

    public List<User> listAll() { return repo.findAll(); }
}
