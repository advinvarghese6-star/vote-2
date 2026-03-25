"use client"

import { useState, useEffect, useCallback } from "react"
import { Button } from "@/components/ui/button"
import CreateElectionForm from "./create-election-form"
import ElectionsList from "./elections-list"
import ResultsView from "./results-view"
import ElectionStats from "./election-stats"
import type { Election } from "@/lib/types"
import { electionService } from "@/lib/election-service"

interface AdminDashboardProps {
  userId: string
  onLogout: () => void
}

export default function AdminDashboard({ userId, onLogout }: AdminDashboardProps) {
  const [elections, setElections] = useState<Election[]>([])
  const [selectedElection, setSelectedElection] = useState<Election | null>(null)
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [view, setView] = useState<"list" | "results">("list")
  const [isLoading, setIsLoading] = useState(true)

  const loadElections = useCallback(async () => {
    try {
      const data = await electionService.getElections()
      setElections(data)
    } catch (err) {
      console.error("Failed to load elections:", err)
    }
  }, [])

  useEffect(() => {
    loadElections().finally(() => setIsLoading(false))
  }, [loadElections])

  const handleCreateElection = async (election: Election) => {
    setElections((prev) => [...prev, election])
    setShowCreateForm(false)
  }

  const handleAddCandidate = async (electionId: number, candidateName: string) => {
    try {
      await electionService.addCandidate(electionId, candidateName)
      await loadElections()
      // Refresh the selected election
      const updated = await electionService.getElectionById(electionId)
      setSelectedElection(updated)
    } catch (err) {
      console.error("Failed to add candidate:", err)
    }
  }

  const handleDeleteCandidate = async (electionId: number, candidateId: number) => {
    try {
      await electionService.deleteCandidate(candidateId)
      await loadElections()
      const updated = await electionService.getElectionById(electionId)
      setSelectedElection(updated)
    } catch (err) {
      console.error("Failed to delete candidate:", err)
    }
  }

  const handleDeleteElection = async (electionId: number) => {
    try {
      await electionService.deleteElection(electionId)
      await loadElections()
      setSelectedElection(null)
    } catch (err) {
      console.error("Failed to delete election:", err)
    }
  }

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
            <h1 className="text-2xl font-bold text-foreground">Admin Dashboard - Voting Management</h1>
            <p className="text-sm text-muted-foreground">Manage elections and view results</p>
          </div>
          <Button variant="outline" onClick={onLogout}>
            Logout
          </Button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex gap-4 mb-6">
          <Button variant={view === "list" ? "default" : "outline"} onClick={() => setView("list")}>
            Elections
          </Button>
          <Button variant={view === "results" ? "default" : "outline"} onClick={() => setView("results")}>
            Results
          </Button>
        </div>

        {view === "list" ? (
          <div className="space-y-6">
            {!showCreateForm && (
              <Button onClick={() => setShowCreateForm(true)} size="lg">
                Create New Election
              </Button>
            )}

            {showCreateForm && (
              <CreateElectionForm onCreate={handleCreateElection} onCancel={() => setShowCreateForm(false)} />
            )}

            {selectedElection && <ElectionStats election={selectedElection} />}

            <ElectionsList
              elections={elections}
              selectedElection={selectedElection}
              onSelectElection={setSelectedElection}
              onAddCandidate={handleAddCandidate}
              onDeleteCandidate={handleDeleteCandidate}
              onDeleteElection={handleDeleteElection}
            />
          </div>
        ) : (
          <ResultsView elections={elections} />
        )}
      </main>
    </div>
  )
}
