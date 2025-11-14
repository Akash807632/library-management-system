package com.LB.LibraryManagement.Controller;

import com.LB.LibraryManagement.Entities.Fine;
import com.LB.LibraryManagement.Services.FineService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/fines")
public class FineController {
    @Autowired private FineService fineService;
    @GetMapping public List<Fine> getFines() { return fineService.getAllFines(); }
    @PostMapping("/pay/{id}") public void payFine(@PathVariable Long id) {
        fineService.payFine(id);
    }
}


