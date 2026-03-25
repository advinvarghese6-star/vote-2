package com.election.dto;

import java.time.LocalDateTime;

public class VoteDTO {

    private Long id;
    private Long electionId;
    private Long voterId;
    private Long candidateId;
    private LocalDateTime votedAt;

    // No-args constructor
    public VoteDTO() {
    }

    // All-args constructor
    public VoteDTO(Long id, Long electionId, Long voterId, Long candidateId, LocalDateTime votedAt) {
        this.id = id;
        this.electionId = electionId;
        this.voterId = voterId;
        this.candidateId = candidateId;
        this.votedAt = votedAt;
    }

    // Getters and setters
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Long getElectionId() {
        return electionId;
    }

    public void setElectionId(Long electionId) {
        this.electionId = electionId;
    }

    public Long getVoterId() {
        return voterId;
    }

    public void setVoterId(Long voterId) {
        this.voterId = voterId;
    }

    public Long getCandidateId() {
        return candidateId;
    }

    public void setCandidateId(Long candidateId) {
        this.candidateId = candidateId;
    }

    public LocalDateTime getVotedAt() {
        return votedAt;
    }

    public void setVotedAt(LocalDateTime votedAt) {
        this.votedAt = votedAt;
    }

    // Optional: toString, equals, and hashCode
    @Override
    public String toString() {
        return "VoteDTO{" +
                "id=" + id +
                ", electionId=" + electionId +
                ", voterId=" + voterId +
                ", candidateId=" + candidateId +
                ", votedAt=" + votedAt +
                '}';
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof VoteDTO)) return false;
        VoteDTO voteDTO = (VoteDTO) o;
        return id != null && id.equals(voteDTO.id);
    }

    @Override
    public int hashCode() {
        return id != null ? id.hashCode() : 0;
    }
}
