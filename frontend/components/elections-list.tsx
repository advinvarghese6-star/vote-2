"use client"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { Election } from "@/lib/types"
import ElectionDetail from "./election-detail"

interface ElectionsListProps {
  elections: Election[]
  selectedElection: Election | null
  onSelectElection: (election: Election | null) => void
  onAddCandidate: (electionId: number, candidateName: string) => void
  onDeleteCandidate: (electionId: number, candidateId: number) => void
  onDeleteElection: (electionId: number) => void
}

export default function ElectionsList({
  elections,
  selectedElection,
  onSelectElection,
  onAddCandidate,
  onDeleteCandidate,
  onDeleteElection,
}: ElectionsListProps) {
  if (elections.length === 0) {
    return (
      <Card>
        <CardContent className="pt-6 text-center text-muted-foreground">
          No elections created yet. Create one to get started.
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-1">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Elections</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {elections.map((election) => (
              <button
                key={election.id}
                onClick={() => onSelectElection(election)}
                className={`w-full text-left p-3 rounded-lg border transition-colors ${
                  selectedElection?.id === election.id
                    ? "bg-primary text-primary-foreground border-primary"
                    : "border-border hover:bg-muted"
                }`}
              >
                <p className="font-medium text-sm">{election.title}</p>
                <p className="text-xs opacity-75">{election.candidates.length} candidates</p>
              </button>
            ))}
          </CardContent>
        </Card>
      </div>

      <div className="lg:col-span-2">
        {selectedElection ? (
          <ElectionDetail
            election={selectedElection}
            onAddCandidate={onAddCandidate}
            onDeleteCandidate={onDeleteCandidate}
            onDeleteElection={onDeleteElection}
          />
        ) : (
          <Card>
            <CardContent className="pt-6 text-center text-muted-foreground">
              Select an election to manage candidates
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
