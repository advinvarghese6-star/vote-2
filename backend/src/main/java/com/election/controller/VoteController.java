package com.election.controller;

import com.election.dto.VoteDTO;
import com.election.service.VoteService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/votes")
@CrossOrigin(origins = {"http://localhost:3000", "http://localhost:5173"})
public class VoteController {

    private final VoteService voteService;

    public VoteController(VoteService voteService) {
        this.voteService = voteService;
    }

    @PostMapping
    public ResponseEntity<VoteDTO> castVote(@RequestBody Map<String, Long> payload) {
        Long electionId = payload.get("electionId");
        Long voterId = payload.get("voterId");
        Long candidateId = payload.get("candidateId");

        if (electionId == null || voterId == null || candidateId == null) {
            return ResponseEntity.badRequest().build();
        }

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(voteService.castVote(electionId, voterId, candidateId));
    }

    @GetMapping("/election/{electionId}/results")
    public ResponseEntity<List<VoteDTO>> getElectionResults(@PathVariable("electionId") Long electionId) {
        return ResponseEntity.ok(voteService.getElectionResults(electionId));
    }

    @GetMapping("/election/{electionId}/voter/{voterId}/check")
    public ResponseEntity<Map<String, Boolean>> checkVoterVoted(
            @PathVariable("electionId") Long electionId,
            @PathVariable("voterId") Long voterId) {
        boolean hasVoted = voteService.hasVoterVoted(electionId, voterId);
        return ResponseEntity.ok(Map.of("hasVoted", hasVoted));
    }
}
