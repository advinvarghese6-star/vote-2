import { Card, CardContent } from "@/components/ui/card"
import type { Election } from "@/lib/types"
import { validation } from "@/lib/validation"
import { Users, CheckCircle2, Clock, AlertCircle } from "lucide-react"

interface ElectionStatsProps {
  election: Election
}

export default function ElectionStats({ election }: ElectionStatsProps) {
  const isActive = validation.isElectionActive(election)
  const isEnded = validation.isElectionEnded(election)
  const isUpcoming = validation.isElectionUpcoming(election)

  const stats = [
    {
      label: "Candidates",
      value: election.candidates.length,
      icon: Users,
    },
    {
      label: "Total Votes",
      value: election.totalVotes,
      icon: CheckCircle2,
    },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {stats.map((stat) => {
        const Icon = stat.icon
        return (
          <Card key={stat.label}>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                  <p className="text-2xl font-bold">{stat.value}</p>
                </div>
                <Icon className="w-8 h-8 text-muted-foreground opacity-50" />
              </div>
            </CardContent>
          </Card>
        )
      })}

      <Card>
        <CardContent className="pt-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Status</p>
              <p className="text-lg font-bold">{election.status}</p>
            </div>
            {isActive && <Clock className="w-8 h-8 text-green-500" />}
            {isEnded && <CheckCircle2 className="w-8 h-8 text-blue-500" />}
            {isUpcoming && <AlertCircle className="w-8 h-8 text-yellow-500" />}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
