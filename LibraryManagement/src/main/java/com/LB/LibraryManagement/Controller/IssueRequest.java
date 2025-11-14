package com.LB.LibraryManagement.Controller;

import lombok.Data;

import java.time.LocalDate;

@Data
public class IssueRequest {
    private Long userId;
    private Long bookId;
    private LocalDate issueDate;
    private LocalDate returnDate;
}
