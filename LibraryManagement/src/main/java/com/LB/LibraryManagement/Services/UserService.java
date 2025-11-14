package com.LB.LibraryManagement.Services;

import com.LB.LibraryManagement.Entities.User;
import com.LB.LibraryManagement.Repo.UserRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class UserService {
    @Autowired
    private UserRepo userRepo;
    public List<User> getAllUsers() { return userRepo.findAll(); }
    public User addUser(User user) {
        // Hash password with BCrypt here
        return userRepo.save(user);
    }
    public Optional<User> getUserById(Long id) {
        return userRepo.findById(id);
    }
    // Auth, role operations, etc.
}
