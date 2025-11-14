package com.LB.LibraryManagement.Repo;

import com.LB.LibraryManagement.Entities.Fine;
import com.LB.LibraryManagement.Entities.Transaction;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface FineRepo extends JpaRepository<Fine, Long> { Optional<Fine> findByTransaction(Transaction transaction); }