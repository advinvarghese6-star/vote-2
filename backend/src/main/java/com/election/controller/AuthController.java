package com.election.controller;

import com.election.entity.Admin;
import com.election.entity.Election;
import com.election.entity.Voter;
import com.election.repository.AdminRepository;
import com.election.repository.ElectionRepository;
import com.election.repository.VoteRepository;
import com.election.repository.VoterRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/auth")
public class AuthController {

    private final VoterRepository voterRepository;
    private final AdminRepository adminRepository;
    private final ElectionRepository electionRepository;
    private final VoteRepository voteRepository;

    public AuthController(VoterRepository voterRepository, 
                          AdminRepository adminRepository,
                          ElectionRepository electionRepository,
                          VoteRepository voteRepository) {
        this.voterRepository = voterRepository;
        this.adminRepository = adminRepository;
        this.electionRepository = electionRepository;
        this.voteRepository = voteRepository;
    }

    @PostMapping("/voter/login")
    public ResponseEntity<Map<String, Object>> voterLogin(@RequestBody Map<String, String> credentials) {
        String voterId = credentials.get("voterId");
        String password = credentials.get("password");

        if (voterId == null || password == null) {
            Map<String, Object> error = new HashMap<>();
            error.put("success", false);
            error.put("message", "Voter ID and password are required");
            return ResponseEntity.badRequest().body(error);
        }

        Optional<Voter> voter = voterRepository.findByVoterId(voterId);
        System.out.println("Login attempt for voter: [" + voterId + "] (Found: " + voter.isPresent() + ")");

        if (voter.isPresent()) {
            if (voter.get().getPassword().equals(password)) {
                List<Election> activeElections = electionRepository.findAll().stream()
                        .peek(Election::updateStatus)
                        .filter(e -> "ACTIVE".equals(e.getStatus()))
                        .collect(Collectors.toList());

                if (!activeElections.isEmpty()) {
                    boolean votedInAll = true;
                    for (Election e : activeElections) {
                        if (voteRepository.findByElectionIdAndVoterId(e.getId(), voter.get().getId()).isEmpty()) {
                            votedInAll = false;
                            break;
                        }
                    }
                    if (votedInAll) {
                        Map<String, Object> response = new HashMap<>();
                        response.put("success", false);
                        response.put("message", "You have already cast your vote in the current election(s).");
                        return ResponseEntity.status(403).body(response);
                    }
                }

                Map<String, Object> response = new HashMap<>();
                response.put("success", true);
                response.put("message", "Login successful");
                response.put("id", voter.get().getId());
                response.put("voterId", voter.get().getVoterId());
                response.put("fullName", voter.get().getFullName());
                return ResponseEntity.ok(response);
            } else {
                System.out.println("Invalid password for voter: [" + voterId + "]");
                Map<String, Object> response = new HashMap<>();
                response.put("success", false);
                response.put("message", "Invalid password");
                return ResponseEntity.status(401).body(response);
            }
        }

        Map<String, Object> response = new HashMap<>();
        response.put("success", false);
        response.put("message", "Voter ID not found: " + voterId);
        return ResponseEntity.status(401).body(response);
    }

    @PostMapping("/admin/login")
    public ResponseEntity<Map<String, Object>> adminLogin(@RequestBody Map<String, String> credentials) {
        String adminId = credentials.get("adminId");
        String password = credentials.get("password");

        if (adminId == null || password == null) {
            Map<String, Object> error = new HashMap<>();
            error.put("success", false);
            error.put("message", "Admin ID and password are required");
            return ResponseEntity.badRequest().body(error);
        }

        Optional<Admin> admin = adminRepository.findByAdminId(adminId);
        System.out.println("Login attempt for admin: [" + adminId + "] (Found: " + admin.isPresent() + ")");

        if (admin.isPresent()) {
            if (admin.get().getPassword().equals(password)) {
                Map<String, Object> response = new HashMap<>();
                response.put("success", true);
                response.put("message", "Admin login successful");
                response.put("id", admin.get().getId());
                response.put("adminId", admin.get().getAdminId());
                return ResponseEntity.ok(response);
            } else {
                System.out.println("Invalid password for admin: [" + adminId + "]");
                Map<String, Object> response = new HashMap<>();
                response.put("success", false);
                response.put("message", "Invalid password");
                return ResponseEntity.status(401).body(response);
            }
        }

        Map<String, Object> response = new HashMap<>();
        response.put("success", false);
        response.put("message", "Admin ID not found: " + adminId);
        return ResponseEntity.status(401).body(response);
    }
}
