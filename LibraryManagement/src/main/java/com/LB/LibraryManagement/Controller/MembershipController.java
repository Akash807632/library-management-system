package com.LB.LibraryManagement.Controller;

import com.LB.LibraryManagement.Entities.Membership;
import com.LB.LibraryManagement.Services.MembershipService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/memberships")
public class MembershipController {
    @Autowired private MembershipService membershipService;
    @GetMapping public List<Membership> getMemberships() { return membershipService.getAllMemberships(); }
    @PostMapping public Membership addMembership(@RequestBody Membership membership) {
        return membershipService.addMembership(membership); }
    @PutMapping("/{id}") public Membership updateMembership(@PathVariable Long id, @RequestBody Membership membership) {
        return membershipService.updateMembership(id, membership);}
    @DeleteMapping("/{id}") public void deleteMembership(@PathVariable Long id){ membershipService.deleteMembership(id);}
}

