package com.election.service;

import com.election.dto.VoterDTO;
import com.election.entity.Voter;
import com.election.repository.VoterRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@Transactional
public class VoterService {

    private final VoterRepository voterRepository;

    public VoterService(VoterRepository voterRepository) {
        this.voterRepository = voterRepository;
    }

    public VoterDTO registerVoter(VoterDTO dto) {
        if (dto.getVoterId() == null || dto.getVoterId().isBlank()) {
            throw new IllegalArgumentException("Voter ID is required");
        }
        if (dto.getPassword() == null || dto.getPassword().isBlank()) {
            throw new IllegalArgumentException("Password is required");
        }
        if (dto.getFullName() == null || dto.getFullName().isBlank()) {
            throw new IllegalArgumentException("Full name is required");
        }
        if (voterRepository.findByVoterId(dto.getVoterId()).isPresent()) {
            throw new IllegalArgumentException("Voter ID already exists");
        }

        Voter voter = new Voter();
        voter.setVoterId(dto.getVoterId());
        voter.setPassword(dto.getPassword());
        voter.setFullName(dto.getFullName());

        Voter saved = voterRepository.save(voter);
        return convertToDTO(saved);
    }

    public VoterDTO loginVoter(String voterId, String password) {
        if (voterId == null || password == null) {
            throw new IllegalArgumentException("Voter ID and password are required");
        }
        Voter voter = voterRepository.findByVoterId(voterId)
                .orElseThrow(() -> new RuntimeException("Invalid voter ID or password"));

        if (!voter.getPassword().equals(password)) {
            throw new RuntimeException("Invalid voter ID or password");
        }

        return convertToDTO(voter);
    }

    public VoterDTO getVoterById(Long id) {
        Voter voter = voterRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Voter not found with id: " + id));
        return convertToDTO(voter);
    }

    public List<VoterDTO> getAllVoters() {
        return voterRepository.findAll().stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    // Never return password in response
    private VoterDTO convertToDTO(Voter voter) {
        return new VoterDTO(voter.getId(), voter.getVoterId(), voter.getFullName(), null);
    }
}
