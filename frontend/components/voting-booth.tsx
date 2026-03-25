"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import type { Election } from "@/lib/types"
import { useState } from "react"

interface VotingBoothProps {
  election: Election
  onVote: (electionId: number, candidateId: number) => void
  onCancel: () => void
}

export default function VotingBooth({ election, onVote, onCancel }: VotingBoothProps) {
  const [selectedCandidate, setSelectedCandidate] = useState<number | null>(null)
  const [confirmed, setConfirmed] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleConfirmVote = async () => {
    if (selectedCandidate) {
      setIsSubmitting(true)
      onVote(election.id, selectedCandidate)
      setConfirmed(true)
    }
  }

  if (confirmed && selectedCandidate) {
    const candidate = election.candidates.find((c) => c.id === selectedCandidate)
    return (
      <Card className="max-w-2xl mx-auto">
        <CardHeader>
          <CardTitle className="text-center text-green-600">Vote Confirmed</CardTitle>
        </CardHeader>
        <CardContent className="text-center space-y-4">
          <div>
            <p className="text-muted-foreground mb-2">You voted for:</p>
            <p className="text-2xl font-bold">{candidate?.name}</p>
            <p className="text-muted-foreground mt-2">in {election.title}</p>
          </div>
          <p className="text-sm text-muted-foreground">Your vote has been securely recorded. Thank you for voting!</p>
          <Button onClick={onCancel} className="w-full">
            Return to Voter Portal
          </Button>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle>{election.title}</CardTitle>
        <CardDescription>Select a candidate to vote for</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-3">
          {election.candidates.map((candidate) => (
            <button
              key={candidate.id}
              onClick={() => setSelectedCandidate(candidate.id)}
              className={`w-full p-4 rounded-lg border-2 transition-all ${
                selectedCandidate === candidate.id
                  ? "border-primary bg-primary/10"
                  : "border-border hover:border-primary/50"
              }`}
            >
              <p className="font-medium text-left">{candidate.name}</p>
              {candidate.party && <p className="text-sm text-muted-foreground text-left">{candidate.party}</p>}
            </button>
          ))}
        </div>

        {selectedCandidate && (
          <div className="p-4 bg-muted rounded-lg">
            <p className="text-sm text-muted-foreground mb-2">You selected:</p>
            <p className="font-semibold">{election.candidates.find((c) => c.id === selectedCandidate)?.name}</p>
          </div>
        )}

        <div className="flex gap-3 pt-4">
          <Button onClick={handleConfirmVote} disabled={!selectedCandidate || isSubmitting} className="flex-1">
            {isSubmitting ? "Submitting..." : "Confirm Vote"}
          </Button>
          <Button variant="outline" onClick={onCancel} className="flex-1 bg-transparent">
            Cancel
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
