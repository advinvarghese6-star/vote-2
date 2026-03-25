package com.election.repository;

import com.election.entity.Election;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface ElectionRepository extends JpaRepository<Election, Long> {
    List<Election> findByStatus(String status);
    List<Election> findByStatusOrderByStartTimeDesc(String status);
}
