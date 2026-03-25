// Session management only — election data now comes from backend API

export const storage = {
  // Current user session (stored in localStorage for client-side persistence)
  getCurrentUser: (): { id: string; numericId: number; role: "admin" | "voter"; fullName?: string } | null => {
    if (typeof window === "undefined") return null
    const stored = localStorage.getItem("currentUser")
    return stored ? JSON.parse(stored) : null
  },

  setCurrentUser: (user: { id: string; numericId: number; role: "admin" | "voter"; fullName?: string } | null): void => {
    if (typeof window === "undefined") return
    if (user) {
      localStorage.setItem("currentUser", JSON.stringify(user))
    } else {
      localStorage.removeItem("currentUser")
    }
  },

  clearSession: (): void => {
    if (typeof window === "undefined") return
    localStorage.removeItem("currentUser")
  },
}
