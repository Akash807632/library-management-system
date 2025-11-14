package com.LB.LibraryManagement.Services;

import com.LB.LibraryManagement.Entities.Fine;
import com.LB.LibraryManagement.Entities.Transaction;
import com.LB.LibraryManagement.Repo.FineRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class FineService {
    @Autowired private FineRepo fineRepo;
    public List<Fine> getAllFines() { return fineRepo.findAll(); }
    public Fine getFineByTransaction(Transaction transaction) {
        return fineRepo.findByTransaction(transaction).orElse(null);
    }
    public void payFine(Long id) {
        Fine fine = fineRepo.findById(id).orElseThrow();
        fine.setPaid(true);
        fineRepo.save(fine);
    }
}

