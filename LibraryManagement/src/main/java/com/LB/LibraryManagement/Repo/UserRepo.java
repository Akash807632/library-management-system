package com.LB.LibraryManagement.Repo;

import com.LB.LibraryManagement.Entities.User;
import org.springframework.data.jpa.repository.JpaRepository;

public interface UserRepo extends  JpaRepository<User, Long> {  User findByUsername(String username);}