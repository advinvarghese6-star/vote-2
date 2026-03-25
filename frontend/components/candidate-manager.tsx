"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Trash2, Plus } from "lucide-react"
import type { Candidate } from "@/lib/types"
import { validation } from "@/lib/validation"

interface CandidateManagerProps {
  candidates: Candidate[]
  onAddCandidate: (name: string) => void
  onDeleteCandidate: (id: string) => void
  disabled?: boolean
}

export default function CandidateManager({
  candidates,
  onAddCandidate,
  onDeleteCandidate,
  disabled = false,
}: CandidateManagerProps) {
  const [newCandidateName, setNewCandidateName] = useState("")
  const [error, setError] = useState("")

  const handleAdd = () => {
    const validation_result = validation.validateCandidate(newCandidateName)
    if (!validation_result.valid) {
      setError(validation_result.error || "Invalid candidate")
      return
    }

    onAddCandidate(newCandidateName)
    setNewCandidateName("")
    setError("")
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Manage Candidates</CardTitle>
        <CardDescription>Add or remove candidates for this election</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <label className="text-sm font-medium">Add New Candidate</label>
          <div className="flex gap-2">
            <Input
              placeholder="Enter candidate name"
              value={newCandidateName}
              onChange={(e) => {
                setNewCandidateName(e.target.value)
                setError("")
              }}
              onKeyPress={(e) => e.key === "Enter" && handleAdd()}
              disabled={disabled}
            />
            <Button onClick={handleAdd} disabled={disabled || !newCandidateName.trim()} size="sm">
              <Plus className="w-4 h-4" />
            </Button>
          </div>
          {error && <p className="text-sm text-destructive">{error}</p>}
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">Candidates ({candidates.length})</label>
          {candidates.length === 0 ? (
            <p className="text-sm text-muted-foreground">No candidates added yet</p>
          ) : (
            <div className="space-y-2">
              {candidates.map((candidate) => (
                <div key={candidate.id} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                  <span className="font-medium">{candidate.name}</span>
                  <Button variant="ghost" size="sm" onClick={() => onDeleteCandidate(candidate.id)} disabled={disabled}>
                    <Trash2 className="w-4 h-4 text-destructive" />
                  </Button>
                </div>
              ))}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
