package com.LB.LibraryManagement.Controller;

import com.LB.LibraryManagement.Entities.Book;
import com.LB.LibraryManagement.Services.BookService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/books")
public class BookController {
    @Autowired private BookService bookService;
    @GetMapping public List<Book> getBooks() { return bookService.getAllBooks(); }
    @PostMapping public Book addBook(@RequestBody Book book) { return bookService.addBook(book); }
    @PutMapping("/{id}") public Book updateBook(@PathVariable Long id, @RequestBody Book book) {
        return bookService.updateBook(id, book);
    }
    @DeleteMapping("/{id}") public void deleteBook(@PathVariable Long id){ bookService.deleteBook(id);}
}
