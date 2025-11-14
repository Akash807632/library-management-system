package com.LB.LibraryManagement.Controller;

import com.LB.LibraryManagement.Entities.Transaction;
import com.LB.LibraryManagement.Services.TransactionService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/transactions")
public class TransactionController {
    @Autowired private TransactionService transactionService;
    @GetMapping public List<Transaction> getTransactions() { return transactionService.getAllTransactions(); }
    @PostMapping("/issue")
    public Transaction issueBook(@RequestBody IssueRequest req) {
        return transactionService.issueBook(req.getUserId(), req.getBookId(), req.getIssueDate(), req.getReturnDate());
    }
    @PostMapping("/return/{id}")
    public Transaction returnBook(@PathVariable Long id, @RequestParam LocalDate actualReturnDate) {
        return transactionService.returnBook(id, actualReturnDate);
    }
}

