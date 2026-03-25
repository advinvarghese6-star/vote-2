package com.election.service;

import com.election.dto.VoteDTO;
import com.election.entity.*;
import com.election.repository.*;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@Transactional
public class VoteService {

    private final VoteRepository voteRepository;
    private final ElectionRepository electionRepository;
    private final VoterRepository voterRepository;
    private final CandidateRepository candidateRepository;

    public VoteService(VoteRepository voteRepository,
                       ElectionRepository electionRepository,
                       VoterRepository voterRepository,
                       CandidateRepository candidateRepository) {
        this.voteRepository = voteRepository;
        this.electionRepository = electionRepository;
        this.voterRepository = voterRepository;
        this.candidateRepository = candidateRepository;
    }

    public VoteDTO castVote(Long electionId, Long voterId, Long candidateId) {
        if (electionId == null || voterId == null || candidateId == null) {
            throw new IllegalArgumentException("electionId, voterId and candidateId are required");
        }

        Election election = electionRepository.findById(electionId)
                .orElseThrow(() -> new RuntimeException("Election not found with id: " + electionId));

        election.updateStatus();
        if (!election.isActive()) {
            throw new IllegalArgumentException("Election is not currently active");
        }

        if (voteRepository.findByElectionIdAndVoterId(electionId, voterId).isPresent()) {
            throw new IllegalArgumentException("Voter has already voted in this election");
        }

        Voter voter = voterRepository.findById(voterId)
                .orElseThrow(() -> new RuntimeException("Voter not found with id: " + voterId));

        Candidate candidate = candidateRepository.findById(candidateId)
                .orElseThrow(() -> new RuntimeException("Candidate not found with id: " + candidateId));

        // Ensure candidate belongs to this election
        if (!candidate.getElection().getId().equals(electionId)) {
            throw new IllegalArgumentException("Candidate does not belong to this election");
        }

        Vote vote = new Vote();
        vote.setElection(election);
        vote.setVoter(voter);
        vote.setCandidate(candidate);

        candidate.setVoteCount(candidate.getVoteCount() + 1);
        candidateRepository.save(candidate);

        Vote saved = voteRepository.save(vote);
        return convertToDTO(saved);
    }

    public List<VoteDTO> getElectionResults(Long electionId) {
        if (!electionRepository.existsById(electionId)) {
            throw new RuntimeException("Election not found with id: " + electionId);
        }
        // Allow results for active and ended elections
        return voteRepository.findByElectionId(electionId).stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    public boolean hasVoterVoted(Long electionId, Long voterId) {
        return voteRepository.findByElectionIdAndVoterId(electionId, voterId).isPresent();
    }

    private VoteDTO convertToDTO(Vote vote) {
        return new VoteDTO(
                vote.getId(),
                vote.getElection().getId(),
                vote.getVoter().getId(),
                vote.getCandidate().getId(),
                vote.getVotedAt()
        );
    }
}
