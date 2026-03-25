"use client"

import { useState, useEffect, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import type { Election } from "@/lib/types"
import VotingBooth from "./voting-booth"
import { electionService } from "@/lib/election-service"
import { validation } from "@/lib/validation"
import { AlertCircle, CheckCircle2, Clock } from "lucide-react"

interface VoterInterfaceProps {
  userId: string
  numericId: number
  onLogout: () => void
}

export default function VoterInterface({ userId, numericId, onLogout }: VoterInterfaceProps) {
  const [elections, setElections] = useState<Election[]>([])
  const [selectedElection, setSelectedElection] = useState<Election | null>(null)
  const [votedElections, setVotedElections] = useState<Set<number>>(new Set())
  const [showVotingBooth, setShowVotingBooth] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  const loadElections = useCallback(async () => {
    try {
      const data = await electionService.getElections()
      setElections(data)

      // Check vote status for active elections
      const activeOnes = data.filter((e) => e.status === "ACTIVE")
      const votedSet = new Set<number>()
      for (const election of activeOnes) {
        try {
          const hasVoted = await electionService.hasVoted(election.id, numericId)
          if (hasVoted) votedSet.add(election.id)
        } catch {
          // Ignore errors for individual checks
        }
      }
      setVotedElections(votedSet)
    } catch (err) {
      console.error("Failed to load elections:", err)
    }
  }, [numericId])

  useEffect(() => {
    loadElections().finally(() => setIsLoading(false))
  }, [loadElections])

  const handleVote = async (electionId: number, candidateId: number) => {
    try {
      await electionService.castVote(electionId, numericId, candidateId)
      await loadElections()
      setShowVotingBooth(false)
      setSelectedElection(null)
    } catch (err) {
      console.error("Failed to cast vote:", err)
    }
  }

  const activeElections = elections.filter((e) => validation.isElectionActive(e))
  const upcomingElections = elections.filter((e) => validation.isElectionUpcoming(e))
  const endedElections = elections.filter((e) => validation.isElectionEnded(e))

  const hasVoted = (electionId: number) => votedElections.has(electionId)

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-foreground">Loading...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Voting Management Portal</h1>
            <p className="text-sm text-muted-foreground">Voter ID: {userId}</p>
          </div>
          <Button variant="outline" onClick={onLogout}>
            Logout
          </Button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {showVotingBooth && selectedElection ? (
          <VotingBooth
            election={selectedElection}
            onVote={handleVote}
            onCancel={() => {
              setShowVotingBooth(false)
              setSelectedElection(null)
            }}
          />
        ) : (
          <div className="space-y-8">
            {/* Active Elections */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Clock className="w-5 h-5 text-green-600" />
                <h2 className="text-xl font-semibold">Active Elections</h2>
              </div>
              {activeElections.length === 0 ? (
                <Card>
                  <CardContent className="pt-6 text-center text-muted-foreground">
                    No active elections at this time
                  </CardContent>
                </Card>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {activeElections.map((election) => {
                    const voted = hasVoted(election.id)
                    return (
                      <Card key={election.id} className="border-green-200 bg-green-50/50">
                        <CardHeader>
                          <CardTitle className="text-lg">{election.title}</CardTitle>
                          <CardDescription>{election.description}</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <div className="grid grid-cols-1 gap-4">
                            <div>
                              <p className="text-sm text-muted-foreground">Candidates</p>
                              <p className="font-medium text-lg">{election.candidates.length}</p>
                            </div>
                          </div>
                          {voted ? (
                            <div className="w-full text-center py-2 text-sm font-medium text-green-700 bg-green-100 rounded-md border border-green-200">
                              ✓ You have already cast your vote
                            </div>
                          ) : (
                            <Button
                              onClick={() => {
                                setSelectedElection(election)
                                setShowVotingBooth(true)
                              }}
                              className="w-full"
                            >
                              Cast Vote
                            </Button>
                          )}
                        </CardContent>
                      </Card>
                    )
                  })}
                </div>
              )}
            </div>

            {/* Upcoming Elections */}
            {upcomingElections.length > 0 && (
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <AlertCircle className="w-5 h-5 text-yellow-600" />
                  <h2 className="text-xl font-semibold">Upcoming Elections</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {upcomingElections.map((election) => (
                    <Card key={election.id} className="border-yellow-200 bg-yellow-50/50">
                      <CardHeader>
                        <CardTitle className="text-lg">{election.title}</CardTitle>
                        <CardDescription>{election.description}</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-muted-foreground">
                          Starts: {new Date(election.startTime).toLocaleString()}
                        </p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            )}

            {/* Ended Elections */}
            {endedElections.length > 0 && (
              <div>
                <h2 className="text-xl font-semibold mb-4">Ended Elections</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {endedElections.map((election) => (
                    <Card key={election.id} className="opacity-75">
                      <CardHeader>
                        <CardTitle className="text-lg">{election.title}</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-muted-foreground">
                          Ended: {new Date(election.endTime).toLocaleString()}
                        </p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  )
}
