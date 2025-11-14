package com.LB.LibraryManagement.Repo;

import com.LB.LibraryManagement.Entities.Membership;
import org.springframework.data.jpa.repository.JpaRepository;

public interface MemberRepo extends JpaRepository<Membership, Long> { }

