"use client"

import { useState } from "react"
import { Card, CardContent } from "./ui/card"
import { Badge } from "./ui/badge"
import { Users, AlertTriangle } from "lucide-react"

interface Village {
  id: string
  name: string
  state: string
  coordinates: { x: number; y: number }
  status: "normal" | "alert"
  households: number
  alerts: number
}

const demoVillages: Village[] = [
  {
    id: "rampur",
    name: "Rampur",
    state: "Uttar Pradesh",
    coordinates: { x: 45, y: 35 },
    status: "alert",
    households: 156,
    alerts: 3,
  },
  {
    id: "hosakote",
    name: "Hosakote",
    state: "Karnataka",
    coordinates: { x: 42, y: 70 },
    status: "normal",
    households: 89,
    alerts: 0,
  },
]

export function IndiaMap() {
  const [selectedVillage, setSelectedVillage] = useState<Village | null>(null)

  return (
    <div className="relative">
      {/* Simplified India Map SVG */}
      <svg
        viewBox="0 0 100 100"
        className="w-full h-64 md:h-80 border rounded-2xl bg-gradient-to-br from-blue-50 to-green-50"
      >
        {/* India outline (simplified) */}
        <path
          d="M20,20 L80,20 L85,30 L80,40 L85,50 L80,60 L75,70 L70,80 L60,85 L50,80 L40,85 L30,80 L25,70 L20,60 L15,50 L20,40 L15,30 Z"
          fill="#e6f3ff"
          stroke="#3b82f6"
          strokeWidth="0.5"
        />

        {/* Village pins */}
        {demoVillages.map((village) => (
          <g key={village.id}>
            <circle
              cx={village.coordinates.x}
              cy={village.coordinates.y}
              r="2"
              fill={village.status === "alert" ? "#ef4444" : "#22c55e"}
              className="village-pin"
              onClick={() => setSelectedVillage(village)}
            />
            <text
              x={village.coordinates.x}
              y={village.coordinates.y - 3}
              fontSize="3"
              textAnchor="middle"
              fill="#1f2937"
              className="font-medium"
            >
              {village.name}
            </text>
          </g>
        ))}
      </svg>

      {/* Village details popup */}
      {selectedVillage && (
        <Card className="absolute top-4 right-4 w-64 glass-card">
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-semibold text-lg">{selectedVillage.name}</h3>
              <Badge variant={selectedVillage.status === "alert" ? "destructive" : "default"}>
                {selectedVillage.status}
              </Badge>
            </div>
            <p className="text-sm text-muted-foreground mb-3">{selectedVillage.state}</p>

            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <Users className="w-4 h-4 text-blue-500" />
                <span className="text-sm">{selectedVillage.households} households</span>
              </div>
              <div className="flex items-center space-x-2">
                <AlertTriangle className="w-4 h-4 text-orange-500" />
                <span className="text-sm">{selectedVillage.alerts} active alerts</span>
              </div>
            </div>

            <button
              onClick={() => setSelectedVillage(null)}
              className="mt-3 text-xs text-muted-foreground hover:text-foreground"
            >
              Close
            </button>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
