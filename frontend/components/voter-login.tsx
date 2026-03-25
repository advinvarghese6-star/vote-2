"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { CheckCircle2 } from "lucide-react"
import { storage } from "@/lib/storage"
import { electionService } from "@/lib/election-service"

interface VoterLoginProps {
  onLogin: (user: { id: string; numericId: number; role: "voter"; fullName?: string }) => void
  onBackToMain?: () => void
}

export default function VoterLogin({ onLogin, onBackToMain }: VoterLoginProps) {
  const [voterId, setVoterId] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const handleLogin = async () => {
    if (!voterId.trim()) {
      setError("Voter ID is required")
      return
    }
    if (!password) {
      setError("Password is required")
      return
    }

    setIsLoading(true)
    setError("")

    try {
      const result = await electionService.voterLogin(voterId.trim(), password)
      if (result.success && result.id != null) {
        const user = {
          id: result.voterId || voterId.trim(),
          numericId: result.id,
          role: "voter" as const,
          fullName: result.fullName,
        }
        storage.setCurrentUser(user)
        onLogin(user)
      } else {
        setError(result.message || "Invalid Voter ID or password")
      }
    } catch {
      setError("Login failed. Is the backend server running?")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 p-4">
      <Card className="w-full max-w-md shadow-lg">
        <CardHeader className="space-y-2 text-center">
          <div className="flex justify-center mb-2">
            <CheckCircle2 className="w-10 h-10 text-blue-600" />
          </div>
          <CardTitle className="text-3xl">Voter Portal</CardTitle>
          <CardDescription>Enter your credentials to cast your vote</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <label htmlFor="voter-id" className="text-sm font-medium text-gray-700">
              Voter ID
            </label>
            <Input
              id="voter-id"
              placeholder="Enter your Voter ID"
              value={voterId}
              onChange={(e) => {
                setVoterId(e.target.value)
                setError("")
              }}
              className="text-base"
              disabled={isLoading}
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="voter-password" className="text-sm font-medium text-gray-700">
              Password
            </label>
            <Input
              id="voter-password"
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value)
                setError("")
              }}
              onKeyDown={(e) => e.key === "Enter" && handleLogin()}
              className="text-base"
              disabled={isLoading}
            />
          </div>

          {error && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-md">
              <p className="text-sm text-red-700">{error}</p>
            </div>
          )}

          <Button
            onClick={handleLogin}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white"
            size="lg"
            disabled={isLoading}
          >
            {isLoading ? "Verifying..." : "Login"}
          </Button>

          <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
            <p className="text-xs font-semibold text-blue-900 mb-2">Demo Voter Credentials:</p>
            <div className="space-y-1 text-xs text-blue-800">
              <p>• ID: voter1, Password: vote@1</p>
              <p>• ID: voter2, Password: vote@2</p>
              <p>• ID: voter3, Password: vote@3</p>
            </div>
          </div>

          {onBackToMain && (
            <Button onClick={onBackToMain} variant="ghost" className="w-full text-gray-600">
              Back to Main Login
            </Button>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
