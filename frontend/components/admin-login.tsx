"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Shield } from "lucide-react"
import { storage } from "@/lib/storage"
import { electionService } from "@/lib/election-service"

interface AdminLoginProps {
  onLogin: (user: { id: string; numericId: number; role: "admin" }) => void
  onBackToMain?: () => void
}

export default function AdminLogin({ onLogin, onBackToMain }: AdminLoginProps) {
  const [adminId, setAdminId] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const handleLogin = async () => {
    if (!adminId.trim()) {
      setError("Admin ID is required")
      return
    }
    if (!password) {
      setError("Password is required")
      return
    }

    setIsLoading(true)
    setError("")

    try {
      const result = await electionService.adminLogin(adminId.trim(), password)
      if (result.success && result.id != null) {
        const user = { id: result.adminId || adminId.trim(), numericId: result.id, role: "admin" as const }
        storage.setCurrentUser(user)
        onLogin(user)
      } else {
        setError(result.message || "Invalid Admin ID or password")
      }
    } catch {
      setError("Login failed. Is the backend server running?")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 p-4">
      <Card className="w-full max-w-md shadow-2xl">
        <CardHeader className="space-y-2 text-center">
          <div className="flex justify-center mb-2">
            <Shield className="w-10 h-10 text-slate-700" />
          </div>
          <CardTitle className="text-3xl">Admin Portal</CardTitle>
          <CardDescription>Manage elections and view results</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <label htmlFor="admin-id" className="text-sm font-medium text-gray-700">
              Admin ID
            </label>
            <Input
              id="admin-id"
              placeholder="Enter your Admin ID"
              value={adminId}
              onChange={(e) => {
                setAdminId(e.target.value)
                setError("")
              }}
              className="text-base"
              disabled={isLoading}
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="admin-password" className="text-sm font-medium text-gray-700">
              Password
            </label>
            <Input
              id="admin-password"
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
            className="w-full bg-slate-700 hover:bg-slate-800 text-white"
            size="lg"
            disabled={isLoading}
          >
            {isLoading ? "Verifying..." : "Login"}
          </Button>

          <div className="bg-slate-100 p-4 rounded-lg border border-slate-300">
            <p className="text-xs font-semibold text-slate-900 mb-2">Demo Admin Credentials:</p>
            <p className="text-xs text-slate-700">• ID: ad</p>
            <p className="text-xs text-slate-700">• Password: ad@121</p>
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
