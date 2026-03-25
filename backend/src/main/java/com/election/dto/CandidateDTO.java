package com.election.dto;

public class CandidateDTO {
    private Long id;
    private String name;
    private String description;
    private String party;
    private Integer voteCount;

    // No-args constructor
    public CandidateDTO() {
    }

    // All-args constructor
    public CandidateDTO(Long id, String name, String description, String party, Integer voteCount) {
        this.id = id;
        this.name = name;
        this.description = description;
        this.party = party;
        this.voteCount = voteCount;
    }

    // Getters and setters
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getParty() {
        return party;
    }

    public void setParty(String party) {
        this.party = party;
    }

    public Integer getVoteCount() {
        return voteCount;
    }

    public void setVoteCount(Integer voteCount) {
        this.voteCount = voteCount;
    }

    // Optional: toString, equals, and hashCode
    @Override
    public String toString() {
        return "CandidateDTO{" +
                "id=" + id +
                ", name='" + name + '\'' +
                ", description='" + description + '\'' +
                ", party='" + party + '\'' +
                ", voteCount=" + voteCount +
                '}';
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof CandidateDTO)) return false;
        CandidateDTO that = (CandidateDTO) o;
        return id != null && id.equals(that.id);
    }

    @Override
    public int hashCode() {
        return id != null ? id.hashCode() : 0;
    }
}
