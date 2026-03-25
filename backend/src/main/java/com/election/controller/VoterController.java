package com.election.controller;

import com.election.dto.VoterDTO;
import com.election.service.VoterService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/voters")
@CrossOrigin(origins = {"http://localhost:3000", "http://localhost:5173"})
public class VoterController {

    private final VoterService voterService;

    public VoterController(VoterService voterService) {
        this.voterService = voterService;
    }

    @PostMapping("/register")
    public ResponseEntity<VoterDTO> registerVoter(@RequestBody VoterDTO dto) {
        return ResponseEntity.status(HttpStatus.CREATED).body(voterService.registerVoter(dto));
    }

    @GetMapping("/{id}")
    public ResponseEntity<VoterDTO> getVoter(@PathVariable("id") Long id) {
        return ResponseEntity.ok(voterService.getVoterById(id));
    }

    @GetMapping
    public ResponseEntity<List<VoterDTO>> getAllVoters() {
        return ResponseEntity.ok(voterService.getAllVoters());
    }
}
