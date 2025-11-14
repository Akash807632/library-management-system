package com.LB.LibraryManagement.Services;

import com.LB.LibraryManagement.Entities.Book;
import com.LB.LibraryManagement.Repo.BookRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class BookService {
    @Autowired private BookRepo bookRepo;
    public List<Book> getAllBooks() { return bookRepo.findAll(); }
    public Book getBookById(Long id) { return bookRepo.findById(id).orElse(null);}
    public Book addBook(Book book) { return bookRepo.save(book); }
    public Book updateBook(Long id, Book book) {
        book.setId(id); return bookRepo.save(book);
    }
    public void deleteBook(Long id){ bookRepo.deleteById(id);}
}

