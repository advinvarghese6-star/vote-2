"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"

interface LoginPageProps {
  onLogin: (user: { id: string; role: "admin" | "voter" }) => void
}

export default function LoginPage({ onLogin }: LoginPageProps) {
  const [role, setRole] = useState<"admin" | "voter">("voter")
  const [id, setId] = useState("")
  const [error, setError] = useState("")

  const handleLogin = () => {
    if (!id.trim()) {
      setError("Please enter an ID")
      return
    }

    const user = { id: id.trim(), role }
    localStorage.setItem("currentUser", JSON.stringify(user))
    onLogin(user)
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-background to-muted p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="space-y-2">
          <CardTitle className="text-2xl">Voting Management System</CardTitle>
          <CardDescription>Login to participate in voting</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-3">
            <label className="text-sm font-medium">Login as:</label>
            <div className="flex gap-3">
              <Button
                variant={role === "admin" ? "default" : "outline"}
                onClick={() => setRole("admin")}
                className="flex-1"
              >
                Admin
              </Button>
              <Button
                variant={role === "voter" ? "default" : "outline"}
                onClick={() => setRole("voter")}
                className="flex-1"
              >
                Voter
              </Button>
            </div>
          </div>

          <div className="space-y-2">
            <label htmlFor="id" className="text-sm font-medium">
              {role === "admin" ? "Admin ID" : "Voter ID"}
            </label>
            <Input
              id="id"
              placeholder={role === "admin" ? "Enter admin ID" : "Enter voter ID"}
              value={id}
              onChange={(e) => {
                setId(e.target.value)
                setError("")
              }}
              onKeyPress={(e) => e.key === "Enter" && handleLogin()}
            />
          </div>

          {error && <p className="text-sm text-destructive">{error}</p>}

          <Button onClick={handleLogin} className="w-full" size="lg">
            Login
          </Button>

          <div className="text-xs text-muted-foreground space-y-1">
            <p>Demo Credentials:</p>
            <p>Admin ID: admin123</p>
            <p>Voter ID: voter1, voter2, voter3</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
