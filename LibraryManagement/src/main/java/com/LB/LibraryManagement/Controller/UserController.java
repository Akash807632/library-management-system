package com.LB.LibraryManagement.Controller;

import com.LB.LibraryManagement.Entities.User;
import com.LB.LibraryManagement.Services.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/users")
public class UserController {
    @Autowired private UserService userService;
    @Autowired private PasswordEncoder passwordEncoder;

    // Get all users (admin only, secured via SecurityConfig)
    @GetMapping
    public List<User> getUsers() {
        return userService.getAllUsers();
    }

    // Standard user creation (admin use in most cases, NOT open registration)
    @PostMapping
    public User addUser(@RequestBody User user) {
        user.setPassword(passwordEncoder.encode(user.getPassword()));
        return userService.addUser(user);
    }

    // Dedicated registration endpoint, open for all
    @PostMapping("/register")
    public User register(@RequestBody User user) {
        user.setPassword(passwordEncoder.encode(user.getPassword()));
        return userService.addUser(user);
    }

    // Example: Get user by ID (optional, add if needed)
    @GetMapping("/{id}")
    public Optional<User> getUser(@PathVariable Long id) {
        return userService.getUserById(id);
    }
}
