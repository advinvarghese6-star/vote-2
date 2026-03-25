import type { Election, Vote } from "./types"

const API_BASE = "http://localhost:8080"

async function apiFetch<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  })
  if (!res.ok) {
    let errorMessage = `Request failed: ${res.status}`
    try {
      const body = await res.json()
      errorMessage = body.error || body.message || errorMessage
    } catch (e) {
      // Body not JSON or empty, use default error message
    }
    throw new Error(errorMessage)
  }

  // Handle successful responses
  if (res.status === 204) return undefined as unknown as T

  const text = await res.text()
  return text ? JSON.parse(text) : (undefined as unknown as T)
}

export const electionService = {
  // ── Election operations ───────────────────────────────────────

  getElections: (): Promise<Election[]> => {
    return apiFetch<Election[]>("/elections")
  },

  getElectionById: (id: number): Promise<Election> => {
    return apiFetch<Election>(`/elections/${id}`)
  },

  getActiveElections: (): Promise<Election[]> => {
    return apiFetch<Election[]>("/elections/status/active")
  },

  getUpcomingElections: (): Promise<Election[]> => {
    return apiFetch<Election[]>("/elections/status/upcoming")
  },

  getEndedElections: (): Promise<Election[]> => {
    return apiFetch<Election[]>("/elections/status/ended")
  },

  createElection: (title: string, description: string, startTime: string, endTime: string): Promise<Election> => {
    return apiFetch<Election>("/elections", {
      method: "POST",
      body: JSON.stringify({ title, description, startTime, endTime }),
    })
  },

  updateElection: (id: number, data: Partial<Election>): Promise<Election> => {
    return apiFetch<Election>(`/elections/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    })
  },

  deleteElection: (id: number): Promise<void> => {
    return apiFetch<void>(`/elections/${id}`, { method: "DELETE" })
  },

  // ── Candidate operations ──────────────────────────────────────

  addCandidate: (electionId: number, name: string, description?: string, party?: string): Promise<void> => {
    return apiFetch<void>(`/elections/${electionId}/candidates`, {
      method: "POST",
      body: JSON.stringify({ name, description: description || "", party: party || "" }),
    })
  },

  deleteCandidate: (candidateId: number): Promise<void> => {
    return apiFetch<void>(`/elections/candidates/${candidateId}`, { method: "DELETE" })
  },

  // ── Vote operations ───────────────────────────────────────────

  castVote: (electionId: number, voterId: number, candidateId: number): Promise<Vote> => {
    return apiFetch<Vote>("/votes", {
      method: "POST",
      body: JSON.stringify({ electionId, voterId, candidateId }),
    })
  },

  hasVoted: async (electionId: number, voterId: number): Promise<boolean> => {
    const result = await apiFetch<{ hasVoted: boolean }>(
      `/votes/election/${electionId}/voter/${voterId}/check`
    )
    return result.hasVoted
  },

  getResults: (electionId: number): Promise<Vote[]> => {
    return apiFetch<Vote[]>(`/votes/election/${electionId}/results`)
  },

  // ── Auth operations ───────────────────────────────────────────

  voterLogin: async (voterId: string, password: string): Promise<{ success: boolean; message: string; id?: number; voterId?: string; fullName?: string }> => {
    try {
      return await apiFetch("/auth/voter/login", {
        method: "POST",
        body: JSON.stringify({ voterId, password }),
      })
    } catch {
      return { success: false, message: "Invalid voter ID or password" }
    }
  },

  adminLogin: async (adminId: string, password: string): Promise<{ success: boolean; message: string; id?: number; adminId?: string }> => {
    try {
      return await apiFetch("/auth/admin/login", {
        method: "POST",
        body: JSON.stringify({ adminId, password }),
      })
    } catch {
      return { success: false, message: "Invalid admin ID or password" }
    }
  },
}
