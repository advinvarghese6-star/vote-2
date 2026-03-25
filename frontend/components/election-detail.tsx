"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import type { Election } from "@/lib/types"
import { Trophy } from "lucide-react"
import { validation } from "@/lib/validation"

interface ElectionDetailProps {
  election: Election
  onAddCandidate: (electionId: number, candidateName: string) => void
  onDeleteCandidate: (electionId: number, candidateId: number) => void
  onDeleteElection: (electionId: number) => void
}

export default function ElectionDetail({
  election,
  onAddCandidate,
  onDeleteCandidate,
  onDeleteElection,
}: ElectionDetailProps) {
  const [candidateName, setCandidateName] = useState("")
  const [error, setError] = useState("")

  const handleAddCandidate = () => {
    if (!candidateName.trim()) {
      setError("Candidate name is required")
      return
    }

    onAddCandidate(election.id, candidateName.trim())
    setCandidateName("")
    setError("")
  }

  const isActive = validation.isElectionActive(election)
  const hasEnded = validation.isElectionEnded(election)

  const getWinner = () => {
    if (!hasEnded || election.candidates.length === 0) return null

    const sorted = [...election.candidates].sort((a, b) => (b.voteCount || 0) - (a.voteCount || 0))
    if (sorted[0].voteCount === 0) return null
    return sorted[0]
  }

  const winner = getWinner()

  return (
    <Card>
      <CardHeader>
        <div className="flex items-start justify-between">
          <div>
            <CardTitle>{election.title}</CardTitle>
            <CardDescription>{election.description}</CardDescription>
          </div>
          <Button
            variant="destructive"
            size="sm"
            onClick={() => {
              if (confirm("Delete this election?")) {
                onDeleteElection(election.id)
              }
            }}
          >
            Delete
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-sm text-muted-foreground">Start Time</p>
            <p className="font-medium">{new Date(election.startTime).toLocaleString()}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">End Time</p>
            <p className="font-medium">{new Date(election.endTime).toLocaleString()}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Status</p>
            <p className={`font-medium ${isActive ? "text-green-600" : hasEnded ? "text-red-600" : "text-yellow-600"}`}>
              {election.status}
            </p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Total Votes</p>
            <p className="font-medium">{election.totalVotes}</p>
          </div>
        </div>

        {hasEnded && winner && (
          <div className="p-4 bg-amber-50 border border-amber-200 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <Trophy className="w-5 h-5 text-amber-600" />
              <p className="text-sm font-semibold text-amber-900">Election Winner</p>
            </div>
            <p className="text-lg font-bold text-amber-900">{winner.name}</p>
            <p className="text-sm text-amber-700 mt-1">{winner.voteCount} votes</p>
          </div>
        )}

        <div className="space-y-4">
          <div>
            <h3 className="font-semibold mb-3">Candidates</h3>
            {election.candidates.length === 0 ? (
              <p className="text-sm text-muted-foreground">No candidates added yet</p>
            ) : (
              <div className="space-y-2">
                {election.candidates.map((candidate) => (
                  <div key={candidate.id} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                    <div className="flex-1">
                      <span className="font-medium">{candidate.name}</span>
                      {candidate.party && <span className="text-sm text-muted-foreground ml-2">({candidate.party})</span>}
                      {hasEnded && <span className="text-sm text-muted-foreground ml-2">({candidate.voteCount} votes)</span>}
                    </div>
                    <Button variant="ghost" size="sm" onClick={() => onDeleteCandidate(election.id, candidate.id)}>
                      Remove
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {!hasEnded && (
            <div className="space-y-2 pt-4 border-t border-border">
              <label className="text-sm font-medium">Add Candidate</label>
              <div className="flex gap-2">
                <Input
                  placeholder="Candidate name"
                  value={candidateName}
                  onChange={(e) => {
                    setCandidateName(e.currentTarget.value)
                    setError("")
                  }}
                  onKeyDown={(e) => e.key === "Enter" && handleAddCandidate()}
                />
                <Button onClick={handleAddCandidate}>Add</Button>
              </div>
              {error && <p className="text-sm text-destructive">{error}</p>}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
