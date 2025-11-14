package com.LB.LibraryManagement.Services;

import com.LB.LibraryManagement.Entities.Membership;
import com.LB.LibraryManagement.Repo.MemberRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class MembershipService {
    @Autowired private MemberRepo membershipRepo;
    public List<Membership> getAllMemberships() { return membershipRepo.findAll(); }
    public Membership addMembership(Membership membership) { return membershipRepo.save(membership); }
    public Membership updateMembership(Long id, Membership membership) {
        membership.setId(id); return membershipRepo.save(membership);
    }
    public void deleteMembership(Long id){ membershipRepo.deleteById(id);}
}

