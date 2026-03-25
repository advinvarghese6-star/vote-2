package com.election.dto;

import com.fasterxml.jackson.annotation.JsonProperty;

public class VoterDTO {

    private Long id;
    private String voterId;
    private String fullName;

    // Write-only: accepted on input, never returned in responses
    @JsonProperty(access = JsonProperty.Access.WRITE_ONLY)
    private String password;

    public VoterDTO() {
    }

    public VoterDTO(Long id, String voterId, String fullName, String password) {
        this.id = id;
        this.voterId = voterId;
        this.fullName = fullName;
        this.password = password;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getVoterId() { return voterId; }
    public void setVoterId(String voterId) { this.voterId = voterId; }

    public String getFullName() { return fullName; }
    public void setFullName(String fullName) { this.fullName = fullName; }

    public String getPassword() { return password; }
    public void setPassword(String password) { this.password = password; }

    @Override
    public String toString() {
        // Password intentionally excluded from toString to prevent log leaking
        return "VoterDTO{" +
                "id=" + id +
                ", voterId='" + voterId + '\'' +
                ", fullName='" + fullName + '\'' +
                '}';
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof VoterDTO)) return false;
        VoterDTO voterDTO = (VoterDTO) o;
        return id != null && id.equals(voterDTO.id);
    }

    @Override
    public int hashCode() {
        return id != null ? id.hashCode() : 0;
    }
}
