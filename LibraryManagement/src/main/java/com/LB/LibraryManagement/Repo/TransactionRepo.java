package com.LB.LibraryManagement.Repo;

import com.LB.LibraryManagement.Entities.Transaction;
import org.springframework.data.jpa.repository.JpaRepository;

public interface TransactionRepo  extends JpaRepository<Transaction, Long> { }
