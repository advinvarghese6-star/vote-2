package com.election.repository;

import com.election.entity.Vote;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface VoteRepository extends JpaRepository<Vote, Long> {
    List<Vote> findByElectionId(Long electionId);
    Optional<Vote> findByElectionIdAndVoterId(Long electionId, Long voterId);
    List<Vote> findByCandidateId(Long candidateId);
}
