package com.LB.LibraryManagement.Services;


import com.LB.LibraryManagement.Entities.User;
import com.LB.LibraryManagement.Repo.UserRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CustomUserDetailsService implements UserDetailsService {
    @Autowired
    private UserRepo userRepo;

    @Override
    public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
        User user = userRepo.findByUsername(username);
        if (user == null) throw new UsernameNotFoundException("User not found: " + username);
        // Convert your role to the correct authority string (ROLE_ADMIN or ROLE_USER)
        return new org.springframework.security.core.userdetails.User(
                user.getUsername(),
                user.getPassword(), // bcrypt hash from DB
                List.of(new SimpleGrantedAuthority("ROLE_" + user.getRole())) // authority must start with ROLE_
        );
    }
}
