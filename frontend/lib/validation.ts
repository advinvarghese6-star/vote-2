import type { Election } from "./types"

export const validation = {
  isElectionActive: (election: Election): boolean => {
    return election.status === "ACTIVE"
  },

  isElectionEnded: (election: Election): boolean => {
    return election.status === "ENDED"
  },

  isElectionUpcoming: (election: Election): boolean => {
    return election.status === "UPCOMING"
  },

  validateElectionTitle: (title: string): { valid: boolean; error?: string } => {
    if (!title.trim()) return { valid: false, error: "Title is required" }
    if (title.length < 3) return { valid: false, error: "Title must be at least 3 characters" }
    if (title.length > 100) return { valid: false, error: "Title must be less than 100 characters" }
    return { valid: true }
  },

  validateCandidate: (name: string): { valid: boolean; error?: string } => {
    if (!name.trim()) return { valid: false, error: "Candidate name is required" }
    if (name.length < 2) return { valid: false, error: "Name must be at least 2 characters" }
    if (name.length > 50) return { valid: false, error: "Name must be less than 50 characters" }
    return { valid: true }
  },

  validateTimeWindow: (startTime: string, endTime: string): { valid: boolean; error?: string } => {
    const start = new Date(startTime)
    const end = new Date(endTime)

    if (start >= end) return { valid: false, error: "Start time must be before end time" }
    return { valid: true }
  },

  validatePassword: (password: string): { valid: boolean; error?: string } => {
    if (!password) return { valid: false, error: "Password is required" }
    return { valid: true }
  },

  validateUserId: (id: string): { valid: boolean; error?: string } => {
    if (!id.trim()) return { valid: false, error: "ID is required" }
    return { valid: true }
  },
}
