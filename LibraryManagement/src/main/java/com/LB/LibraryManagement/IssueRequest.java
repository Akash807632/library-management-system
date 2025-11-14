package com.LB.LibraryManagement;

import lombok.Data;

import java.time.LocalDate;

@Data
class IssueRequest {
    private Long userId;
    private Long bookId;
    private LocalDate issueDate;
    private LocalDate returnDate;
}
