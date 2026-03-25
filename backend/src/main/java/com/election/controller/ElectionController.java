package com.election.controller;

import com.election.dto.CandidateDTO;
import com.election.dto.ElectionDTO;
import com.election.entity.Candidate;
import com.election.service.ElectionService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/elections")
public class ElectionController {

    private final ElectionService electionService;

    public ElectionController(ElectionService electionService) {
        this.electionService = electionService;
    }

    @PostMapping
    public ResponseEntity<ElectionDTO> createElection(@RequestBody ElectionDTO dto) {
        return ResponseEntity.status(HttpStatus.CREATED).body(electionService.createElection(dto));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ElectionDTO> getElection(@PathVariable("id") Long id) {
        return ResponseEntity.ok(electionService.getElectionById(id));
    }

    @GetMapping
    public ResponseEntity<List<ElectionDTO>> getAllElections() {
        return ResponseEntity.ok(electionService.getAllElections());
    }

    @GetMapping("/status/active")
    public ResponseEntity<List<ElectionDTO>> getActiveElections() {
        return ResponseEntity.ok(electionService.getActiveElections());
    }

    @GetMapping("/status/upcoming")
    public ResponseEntity<List<ElectionDTO>> getUpcomingElections() {
        return ResponseEntity.ok(electionService.getUpcomingElections());
    }

    @GetMapping("/status/ended")
    public ResponseEntity<List<ElectionDTO>> getEndedElections() {
        return ResponseEntity.ok(electionService.getEndedElections());
    }

    @PutMapping("/{id}")
    public ResponseEntity<ElectionDTO> updateElection(@PathVariable("id") Long id, @RequestBody ElectionDTO dto) {
        return ResponseEntity.ok(electionService.updateElection(id, dto));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteElection(@PathVariable("id") Long id) {
        electionService.deleteElection(id);
        return ResponseEntity.noContent().build();
    }

    @PostMapping("/{electionId}/candidates")
    public ResponseEntity<Void> addCandidate(@PathVariable("electionId") Long electionId, @RequestBody CandidateDTO dto) {
        if (dto.getName() == null || dto.getName().isBlank()) {
            return ResponseEntity.badRequest().build();
        }
        Candidate candidate = new Candidate();
        candidate.setName(dto.getName().trim());
        candidate.setDescription(dto.getDescription() != null ? dto.getDescription() : "");
        candidate.setParty(dto.getParty() != null ? dto.getParty() : "");
        electionService.addCandidate(electionId, candidate);
        return ResponseEntity.noContent().build();
    }

    @DeleteMapping("/candidates/{candidateId}")
    public ResponseEntity<Void> removeCandidate(@PathVariable("candidateId") Long candidateId) {
        electionService.removeCandidate(candidateId);
        return ResponseEntity.noContent().build();
    }
}
