"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { validation } from "@/lib/validation"
import { electionService } from "@/lib/election-service"
import type { Election } from "@/lib/types"

interface CreateElectionFormProps {
  onCreate: (election: Election) => void
  onCancel: () => void
}

export default function CreateElectionForm({ onCreate, onCancel }: CreateElectionFormProps) {
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [startTime, setStartTime] = useState("")
  const [endTime, setEndTime] = useState("")
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async () => {
    const newErrors: Record<string, string> = {}

    const titleValidation = validation.validateElectionTitle(title)
    if (!titleValidation.valid) {
      newErrors.title = titleValidation.error || "Invalid title"
    }

    if (!startTime) {
      newErrors.startTime = "Start time is required"
    }

    if (!endTime) {
      newErrors.endTime = "End time is required"
    }

    if (startTime && endTime) {
      const timeValidation = validation.validateTimeWindow(startTime, endTime)
      if (!timeValidation.valid) {
        newErrors.time = timeValidation.error || "Invalid time window"
      }
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    setIsLoading(true)

    try {
      const election = await electionService.createElection(
        title.trim(),
        description.trim(),
        startTime,
        endTime
      )
      onCreate(election)
    } catch (err) {
      setErrors({ submit: err instanceof Error ? err.message : "Failed to create election" })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Create New Election</CardTitle>
        <CardDescription>Set up a new election with title and time window</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <label className="text-sm font-medium">Election Title *</label>
          <Input
            placeholder="e.g., Presidential Election 2025"
            value={title}
            onChange={(e) => {
              setTitle(e.target.value)
              setErrors((prev) => ({ ...prev, title: "" }))
            }}
            disabled={isLoading}
          />
          {errors.title && <p className="text-sm text-destructive mt-1">{errors.title}</p>}
        </div>

        <div>
          <label className="text-sm font-medium">Description</label>
          <Textarea
            placeholder="Add details about this election"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            disabled={isLoading}
            rows={3}
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium">Start Time *</label>
            <Input
              type="datetime-local"
              value={startTime}
              onChange={(e) => {
                setStartTime(e.target.value)
                setErrors((prev) => ({ ...prev, startTime: "", time: "" }))
              }}
              disabled={isLoading}
            />
            {errors.startTime && <p className="text-sm text-destructive mt-1">{errors.startTime}</p>}
          </div>
          <div>
            <label className="text-sm font-medium">End Time *</label>
            <Input
              type="datetime-local"
              value={endTime}
              onChange={(e) => {
                setEndTime(e.target.value)
                setErrors((prev) => ({ ...prev, endTime: "", time: "" }))
              }}
              disabled={isLoading}
            />
            {errors.endTime && <p className="text-sm text-destructive mt-1">{errors.endTime}</p>}
          </div>
        </div>

        {errors.time && <p className="text-sm text-destructive">{errors.time}</p>}
        {errors.submit && <p className="text-sm text-destructive">{errors.submit}</p>}

        <div className="flex gap-3 pt-4">
          <Button onClick={handleSubmit} disabled={isLoading} className="flex-1">
            {isLoading ? "Creating..." : "Create Election"}
          </Button>
          <Button variant="outline" onClick={onCancel} disabled={isLoading} className="flex-1 bg-transparent">
            Cancel
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
