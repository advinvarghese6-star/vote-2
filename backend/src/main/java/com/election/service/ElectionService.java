package com.election.service;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.election.dto.ElectionDTO;
import com.election.entity.Candidate;
import com.election.entity.Election;
import com.election.repository.CandidateRepository;
import com.election.repository.ElectionRepository;

@Service
@Transactional
public class ElectionService {

    private final ElectionRepository electionRepository;
    private final CandidateRepository candidateRepository;

    public ElectionService(ElectionRepository electionRepository,
                           CandidateRepository candidateRepository) {
        this.electionRepository = electionRepository;
        this.candidateRepository = candidateRepository;
    }

    public ElectionDTO createElection(ElectionDTO dto) {
        if (dto.getStartTime() == null || dto.getEndTime() == null) {
            throw new IllegalArgumentException("Start time and end time are required");
        }
        if (dto.getEndTime().isBefore(dto.getStartTime())) {
            throw new IllegalArgumentException("End time must be after start time");
        }

        Election election = new Election();
        election.setTitle(dto.getTitle());
        election.setDescription(dto.getDescription());
        election.setStartTime(dto.getStartTime());
        election.setEndTime(dto.getEndTime());
        election.updateStatus();

        Election saved = electionRepository.save(election);
        return convertToDTO(saved);
    }

    public ElectionDTO getElectionById(Long id) {
        Election election = electionRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Election not found with id: " + id));
        election.updateStatus();
        return convertToDTO(election);
    }

    public List<ElectionDTO> getAllElections() {
        return electionRepository.findAll().stream()
                .peek(Election::updateStatus)
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    public List<ElectionDTO> getActiveElections() {
        return electionRepository.findAll().stream()
                .peek(Election::updateStatus)
                .filter(e -> "ACTIVE".equals(e.getStatus()))
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    public List<ElectionDTO> getUpcomingElections() {
        return electionRepository.findAll().stream()
                .peek(Election::updateStatus)
                .filter(e -> "UPCOMING".equals(e.getStatus()))
                .sorted((a, b) -> b.getStartTime().compareTo(a.getStartTime()))
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    public List<ElectionDTO> getEndedElections() {
        return electionRepository.findAll().stream()
                .peek(Election::updateStatus)
                .filter(e -> "ENDED".equals(e.getStatus()))
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    public ElectionDTO updateElection(Long id, ElectionDTO dto) {
        Election election = electionRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Election not found with id: " + id));

        election.updateStatus();
        if (!election.getStatus().equals("UPCOMING")) {
            throw new IllegalArgumentException("Can only edit upcoming elections");
        }

        if (dto.getEndTime().isBefore(dto.getStartTime())) {
            throw new IllegalArgumentException("End time must be after start time");
        }

        election.setTitle(dto.getTitle());
        election.setDescription(dto.getDescription());
        election.setStartTime(dto.getStartTime());
        election.setEndTime(dto.getEndTime());
        election.updateStatus();

        Election updated = electionRepository.save(election);
        return convertToDTO(updated);
    }

    public void deleteElection(Long id) {
        Election election = electionRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Election not found with id: " + id));

        election.updateStatus();

        electionRepository.delete(election);
    }

    public void addCandidate(Long electionId, Candidate candidate) {
        Election election = electionRepository.findById(electionId)
                .orElseThrow(() -> new RuntimeException("Election not found with id: " + electionId));

        election.updateStatus();
        if ("ENDED".equals(election.getStatus())) {
            throw new IllegalArgumentException("Cannot add candidates to an ended election");
        }

        candidate.setElection(election);
        candidateRepository.save(candidate);
    }

    public void removeCandidate(Long candidateId) {
        if (!candidateRepository.existsById(candidateId)) {
            throw new RuntimeException("Candidate not found with id: " + candidateId);
        }
        candidateRepository.deleteById(candidateId);
    }

    private ElectionDTO convertToDTO(Election election) {
        ElectionDTO dto = new ElectionDTO();
        dto.setId(election.getId());
        dto.setTitle(election.getTitle());
        dto.setDescription(election.getDescription());
        dto.setStartTime(election.getStartTime());
        dto.setEndTime(election.getEndTime());
        dto.setStatus(election.getStatus());
        dto.setCreatedAt(election.getCreatedAt());
        dto.setTotalVotes(election.getVotes().size());
        dto.setCandidates(election.getCandidates().stream()
                .map(c -> new com.election.dto.CandidateDTO(
                        c.getId(), c.getName(), c.getDescription(), c.getParty(), c.getVoteCount()))
                .collect(Collectors.toList()));
        return dto;
    }
}
