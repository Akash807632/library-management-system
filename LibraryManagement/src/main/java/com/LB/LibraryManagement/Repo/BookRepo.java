package com.LB.LibraryManagement.Repo;

import com.LB.LibraryManagement.Entities.Book;
import org.springframework.data.jpa.repository.JpaRepository;

public interface BookRepo extends JpaRepository<Book, Long> { }
