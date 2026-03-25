"use client"

import { useState, useEffect } from "react"
import AdminDashboard from "@/components/admin-dashboard"
import VoterInterface from "@/components/voter-interface"
import AdminLogin from "@/components/admin-login"
import VoterLogin from "@/components/voter-login"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Shield, Vote } from "lucide-react"
import { storage } from "@/lib/storage"

type LoginView = "main" | "admin" | "voter"

export default function Home() {
  const [currentUser, setCurrentUser] = useState<{ id: string; numericId: number; role: "admin" | "voter"; fullName?: string } | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [loginView, setLoginView] = useState<LoginView>("main")

  useEffect(() => {
    const stored = storage.getCurrentUser()
    if (stored) {
      setCurrentUser(stored)
    }
    setIsLoading(false)
  }, [])

  const handleLogout = () => {
    setCurrentUser(null)
    storage.clearSession()
    setLoginView("main")
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-foreground">Loading...</p>
        </div>
      </div>
    )
  }

  if (!currentUser) {
    if (loginView === "admin") {
      return <AdminLogin onLogin={setCurrentUser} onBackToMain={() => setLoginView("main")} />
    }

    if (loginView === "voter") {
      return <VoterLogin onLogin={setCurrentUser} onBackToMain={() => setLoginView("main")} />
    }

    // Main login selection page
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 p-4">
        <Card className="w-full max-w-2xl shadow-xl">
          <CardHeader className="text-center space-y-2">
            <CardTitle className="text-4xl">Voting Management System</CardTitle>
            <CardDescription className="text-base">Choose your role to continue</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-6">
              {/* Admin Login Card */}
              <div
                role="button"
                tabIndex={0}
                onClick={() => setLoginView("admin")}
                onKeyDown={(e) => e.key === "Enter" && setLoginView("admin")}
                className="group outline-none"
              >
                <Card className="h-full border-2 border-transparent hover:border-slate-700 transition-all cursor-pointer hover:shadow-lg">
                  <CardContent className="pt-8 text-center space-y-4">
                    <div className="flex justify-center">
                      <Shield className="w-16 h-16 text-slate-700 group-hover:scale-110 transition-transform" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-slate-900">Admin</h3>
                      <p className="text-sm text-slate-600 mt-2">
                        Create elections, manage candidates, and view results
                      </p>
                    </div>
                    <Button className="w-full bg-slate-700 hover:bg-slate-800">Admin Login</Button>
                  </CardContent>
                </Card>
              </div>

              {/* Voter Login Card */}
              <div
                role="button"
                tabIndex={0}
                onClick={() => setLoginView("voter")}
                onKeyDown={(e) => e.key === "Enter" && setLoginView("voter")}
                className="group outline-none"
              >
                <Card className="h-full border-2 border-transparent hover:border-blue-600 transition-all cursor-pointer hover:shadow-lg">
                  <CardContent className="pt-8 text-center space-y-4">
                    <div className="flex justify-center">
                      <Vote className="w-16 h-16 text-blue-600 group-hover:scale-110 transition-transform" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-slate-900">Voter</h3>
                      <p className="text-sm text-slate-600 mt-2">View active elections and cast your vote</p>
                    </div>
                    <Button className="w-full bg-blue-600 hover:bg-blue-700">Voter Login</Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {currentUser.role === "admin" ? (
        <AdminDashboard userId={currentUser.id} onLogout={handleLogout} />
      ) : (
        <VoterInterface userId={currentUser.id} numericId={currentUser.numericId} onLogout={handleLogout} />
      )}
    </div>
  )
}
