package com.LB.LibraryManagement.Entities;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Book {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String name;
    private String author;
    private String serialNo;
    private Boolean available = true;
    @Enumerated(EnumType.STRING)
    private Type type; // BOOK or MOVIE

    public enum Type {BOOK, MOVIE}
}
