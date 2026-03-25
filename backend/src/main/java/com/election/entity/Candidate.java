package com.election.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;

@Entity
@Table(name = "candidates")
public class Candidate {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Column(nullable = false)
    private String party = "";

    @JsonIgnore
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "election_id", nullable = false)
    private Election election;

    @Column(name = "vote_count", nullable = false)
    private Integer voteCount = 0;

    public Candidate() {
    }

    public Candidate(String name, String description, String party, Election election) {
        this.name = name;
        this.description = description;
        this.party = party != null ? party : "";
        this.election = election;
        this.voteCount = 0;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public String getParty() { return party; }
    public void setParty(String party) { this.party = party != null ? party : ""; }

    public Election getElection() { return election; }
    public void setElection(Election election) { this.election = election; }

    public Integer getVoteCount() { return voteCount; }
    public void setVoteCount(Integer voteCount) { this.voteCount = voteCount; }

    @Override
    public String toString() {
        return "Candidate{id=" + id + ", name='" + name + "', party='" + party + "', voteCount=" + voteCount + '}';
    }
}
