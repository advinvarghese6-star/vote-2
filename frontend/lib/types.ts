export interface Candidate {
  id: number
  name: string
  description?: string
  party?: string
  voteCount: number
}

export interface Vote {
  id: number
  electionId: number
  candidateId: number
  voterId: number
  votedAt: string
}

export interface Election {
  id: number
  title: string
  description: string
  startTime: string
  endTime: string
  status: string
  candidates: Candidate[]
  totalVotes: number
  createdAt: string
}
