package com.LB.LibraryManagement.Services;

import com.LB.LibraryManagement.Entities.Book;
import com.LB.LibraryManagement.Entities.Fine;
import com.LB.LibraryManagement.Entities.Transaction;
import com.LB.LibraryManagement.Entities.User;
import com.LB.LibraryManagement.Repo.BookRepo;
import com.LB.LibraryManagement.Repo.FineRepo;
import com.LB.LibraryManagement.Repo.TransactionRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.temporal.ChronoUnit;
import java.util.List;

@Service
public class TransactionService {
    @Autowired private TransactionRepo transactionRepo;
    @Autowired private BookRepo bookRepo;
    @Autowired private FineRepo fineRepo;

    public List<Transaction> getAllTransactions() { return transactionRepo.findAll(); }

    public Transaction issueBook(Long userId, Long bookId, LocalDate issueDate, LocalDate returnDate) {
        Book book = bookRepo.findById(bookId).orElseThrow();
        if (!book.getAvailable()) throw new RuntimeException("Book not available");
        Transaction tx = new Transaction();
        tx.setUser(new User(userId, "", "", User.Role.USER)); // Simplified: fetch the user properly
        tx.setBook(book);
        tx.setIssueDate(issueDate);
        tx.setReturnDate(returnDate);
        tx.setReturned(false);
        tx.setFinePaid(false);
        book.setAvailable(false);
        bookRepo.save(book);
        return transactionRepo.save(tx);
    }

    public Transaction returnBook(Long txId, LocalDate actualReturnDate) {
        Transaction tx = transactionRepo.findById(txId).orElseThrow();
        Book book = tx.getBook();
        tx.setReturned(true);
        book.setAvailable(true);
        bookRepo.save(book);
        // Fine calculation if overdue
        if (actualReturnDate.isAfter(tx.getReturnDate())) {
            long overdueDays = ChronoUnit.DAYS.between(tx.getReturnDate(), actualReturnDate);
            double fineAmt = overdueDays * 10; // example: Rs. 10 per day
            Fine fine = new Fine();
            fine.setTransaction(tx);
            fine.setAmount(fineAmt);
            fineRepo.save(fine);
        }
        return transactionRepo.save(tx);
    }
}

