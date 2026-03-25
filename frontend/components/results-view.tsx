"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import type { Election } from "@/lib/types"
import { validation } from "@/lib/validation"
import { TrendingUp } from "lucide-react"

interface ResultsViewProps {
  elections: Election[]
}

export default function ResultsView({ elections }: ResultsViewProps) {
  const endedElections = elections.filter((e) => validation.isElectionEnded(e))

  if (endedElections.length === 0) {
    return (
      <Card>
        <CardContent className="pt-6 text-center text-muted-foreground">
          No completed elections to display results for
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      {endedElections.map((election) => {
        const results = [...election.candidates]
          .map((candidate) => ({
            candidate,
            votes: candidate.voteCount || 0,
            percentage: election.totalVotes > 0 ? ((candidate.voteCount || 0) / election.totalVotes * 100) : 0,
          }))
          .sort((a, b) => b.votes - a.votes)

        const maxVotes = Math.max(...results.map((r) => r.votes), 1)
        const winner = results[0]

        return (
          <Card key={election.id}>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle>{election.title}</CardTitle>
                  <CardDescription>Ended: {new Date(election.endTime).toLocaleString()}</CardDescription>
                </div>
                <div className="text-right">
                  <p className="text-sm text-muted-foreground">Total Votes</p>
                  <p className="text-2xl font-bold">{election.totalVotes}</p>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              {results.map((result, index) => (
                <div key={result.candidate.id} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      {index === 0 && <TrendingUp className="w-4 h-4 text-green-600" />}
                      <span className="font-medium">{result.candidate.name}</span>
                    </div>
                    <span className="text-sm text-muted-foreground">
                      {result.votes} votes ({result.percentage.toFixed(1)}%)
                    </span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-3 overflow-hidden">
                    <div
                      className={`h-full transition-all ${index === 0 ? "bg-green-500" : "bg-primary"}`}
                      style={{
                        width: `${(result.votes / maxVotes) * 100}%`,
                      }}
                    />
                  </div>
                </div>
              ))}

              {winner && winner.votes > 0 && (
                <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg">
                  <p className="text-sm text-green-700 font-medium">Winner</p>
                  <p className="text-lg font-bold text-green-900">{winner.candidate.name}</p>
                  <p className="text-sm text-green-700 mt-1">
                    {winner.votes} votes ({winner.percentage.toFixed(1)}%)
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
