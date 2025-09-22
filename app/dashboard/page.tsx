"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Navigation } from "@/components/navigation"
import { mockApi, edgeState, type Alert, type Household } from "@/lib/mock-api"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  MapPin,
  Wifi,
  WifiOff,
  RefreshCw,
  Users,
  AlertTriangle,
  TrendingDown,
  Droplets,
  Clock,
  CloudRain,
  Phone,
  Radio,
  Zap,
  CheckCircle,
  XCircle,
  Pause,
} from "lucide-react"
import { cn } from "@/lib/utils"

export default function DashboardPage() {
  const [selectedVillage, setSelectedVillage] = useState("rampur")
  const [isEdgeOnline, setIsEdgeOnline] = useState(edgeState.isOnline)
  const [alerts, setAlerts] = useState<Alert[]>(mockApi.alerts.getAll())
  const [households] = useState<Household[]>(mockApi.households.getAll())
  const [lastSync, setLastSync] = useState(edgeState.lastSync)

  const villages = [
    { id: "rampur", name: "Rampur", households: 45 },
    { id: "krishnaganj", name: "Krishnaganj", households: 38 },
    { id: "shivpuri", name: "Shivpuri", households: 52 },
    { id: "ganeshpur", name: "Ganeshpur", households: 29 },
  ]

  // KPI calculations
  const householdsOnboarded = households.length
  const activeAlerts = alerts.filter((a) => a.status !== "resolved").length
  const dropoutRisk = Math.round((households.filter((h) => !h.literate).length / households.length) * 100)
  const waterSaved = "2,450L"
  const avgDeliveryTime = "45s"

  const handleSync = () => {
    setLastSync(new Date().toISOString())
    edgeState.lastSync = lastSync
    // Simulate syncing queued alerts
    setAlerts((prev) =>
      prev.map((alert) => (alert.status === "queued" ? { ...alert, status: "sent", eta: "5-10 minutes" } : alert)),
    )
  }

  const handleEdgeToggle = () => {
    const newStatus = !isEdgeOnline
    setIsEdgeOnline(newStatus)
    edgeState.isOnline = newStatus

    if (!newStatus) {
      // When going offline, queue some alerts
      setAlerts((prev) =>
        prev.map((alert) =>
          alert.status === "sent" ? { ...alert, status: "queued", eta: "Queued (edge offline)" } : alert,
        ),
      )
    }
  }

  const handleAlertAction = (alertId: string, action: string) => {
    setAlerts((prev) =>
      prev.map((alert) => {
        if (alert.id === alertId) {
          switch (action) {
            case "Acknowledge":
              return { ...alert, status: "resolved" as const }
            case "Defer":
              return { ...alert, status: "pending" as const }
            case "Escalate":
              return { ...alert, priority: "high" as const }
            default:
              return alert
          }
        }
        return alert
      }),
    )
  }

  const simulateRain = () => {
    const newAlert: Alert = {
      id: `alert${Date.now()}`,
      category: "AGRI",
      title: "Rain Detected - Irrigation Pause Recommended",
      status: isEdgeOnline ? "sent" : "queued",
      priority: "medium",
      confidence: 0.94,
      householdId: "hh001",
      createdAt: new Date().toISOString(),
      reasoningId: `trace${Date.now()}`,
      eta: isEdgeOnline ? "2-5 minutes" : "Queued (edge offline)",
      actions: ["Acknowledge", "Defer", "Escalate"],
    }
    setAlerts((prev) => [newAlert, ...prev])
  }

  const simulateNetworkLoss = () => {
    setIsEdgeOnline(false)
    edgeState.isOnline = false
    setAlerts((prev) =>
      prev.map((alert) =>
        alert.status === "sent" ? { ...alert, status: "queued", eta: "Queued (edge offline)" } : alert,
      ),
    )
  }

  const batchIVRCall = () => {
    const newAlert: Alert = {
      id: `alert${Date.now()}`,
      category: "EDUCATION",
      title: "Batch IVR: School Attendance Reminder",
      status: isEdgeOnline ? "sent" : "queued",
      priority: "low",
      confidence: 0.88,
      householdId: "hh004",
      createdAt: new Date().toISOString(),
      reasoningId: `trace${Date.now()}`,
      eta: isEdgeOnline ? "30-60 seconds" : "Queued (edge offline)",
      actions: ["Acknowledge", "Defer", "Escalate"],
    }
    setAlerts((prev) => [newAlert, ...prev])
  }

  const triggerDisasterBroadcast = () => {
    const newAlert: Alert = {
      id: `alert${Date.now()}`,
      category: "WELFARE",
      title: "DISASTER ALERT: Heavy Rain Warning - Stay Indoors",
      status: isEdgeOnline ? "sent" : "queued",
      priority: "high",
      confidence: 0.98,
      householdId: "hh001",
      createdAt: new Date().toISOString(),
      reasoningId: `trace${Date.now()}`,
      eta: isEdgeOnline ? "Immediate" : "Queued (edge offline)",
      actions: ["Acknowledge", "Defer", "Escalate"],
    }
    setAlerts((prev) => [newAlert, ...prev])
  }

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "AGRI":
        return "bg-ds-indigo text-white"
      case "EDUCATION":
        return "bg-ds-saffron text-white"
      case "WELFARE":
        return "bg-teal-600 text-white"
      case "WATER":
        return "bg-blue-600 text-white"
      case "POWER":
        return "bg-gray-600 text-white"
      default:
        return "bg-gray-500 text-white"
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "text-red-600"
      case "medium":
        return "text-yellow-600"
      case "low":
        return "text-green-600"
      default:
        return "text-gray-600"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "sent":
        return <CheckCircle className="w-4 h-4 text-green-600" />
      case "queued":
        return <Clock className="w-4 h-4 text-yellow-600" />
      case "pending":
        return <Pause className="w-4 h-4 text-blue-600" />
      case "resolved":
        return <XCircle className="w-4 h-4 text-gray-600" />
      default:
        return <Clock className="w-4 h-4 text-gray-600" />
    }
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <Navigation />

      <div className="p-6 max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold ds-indigo mb-2">Village Dashboard</h1>
            <p className="text-gray-600">Real-time monitoring and alert management</p>
          </div>

          <div className="flex items-center space-x-4 mt-4 md:mt-0">
            <Select value={selectedVillage} onValueChange={setSelectedVillage}>
              <SelectTrigger className="w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {villages.map((village) => (
                  <SelectItem key={village.id} value={village.id}>
                    <div className="flex items-center space-x-2">
                      <MapPin className="w-4 h-4" />
                      <span>{village.name}</span>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <div className="flex items-center space-x-2">
              {isEdgeOnline ? (
                <Wifi className="w-5 h-5 text-green-600" />
              ) : (
                <WifiOff className="w-5 h-5 text-red-600" />
              )}
              <span className={`text-sm font-medium ${isEdgeOnline ? "text-green-600" : "text-red-600"}`}>
                Edge {isEdgeOnline ? "Online" : "Offline"}
              </span>
            </div>

            <Button onClick={handleSync} size="sm" variant="outline">
              <RefreshCw className="w-4 h-4 mr-2" />
              Sync Now
            </Button>
          </div>
        </div>

        {/* KPI Row */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-8">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center space-x-2">
                <Users className="w-5 h-5 ds-indigo" />
                <div>
                  <p className="text-sm text-gray-600">Households</p>
                  <p className="text-2xl font-bold ds-indigo">{householdsOnboarded}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center space-x-2">
                <AlertTriangle className="w-5 h-5 ds-saffron" />
                <div>
                  <p className="text-sm text-gray-600">Active Alerts</p>
                  <p className="text-2xl font-bold ds-saffron">{activeAlerts}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center space-x-2">
                <TrendingDown className="w-5 h-5 text-red-600" />
                <div>
                  <p className="text-sm text-gray-600">Dropout Risk</p>
                  <p className="text-2xl font-bold text-red-600">{dropoutRisk}%</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center space-x-2">
                <Droplets className="w-5 h-5 text-blue-600" />
                <div>
                  <p className="text-sm text-gray-600">Water Saved</p>
                  <p className="text-2xl font-bold text-blue-600">{waterSaved}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center space-x-2">
                <Clock className="w-5 h-5 ds-green" />
                <div>
                  <p className="text-sm text-gray-600">Avg Delivery</p>
                  <p className="text-2xl font-bold ds-green">{avgDeliveryTime}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Alerts Queue */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <AlertTriangle className="w-5 h-5" />
                  <span>Alerts Queue</span>
                  <Badge variant="secondary">{alerts.length}</Badge>
                </CardTitle>
                <CardDescription>Recent alerts and their delivery status</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4 max-h-96 overflow-y-auto">
                  {alerts.slice(0, 10).map((alert) => {
                    const household = households.find((h) => h.id === alert.householdId)
                    return (
                      <div key={alert.id} className="border rounded-lg p-4 space-y-3">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center space-x-2 mb-2">
                              <Badge className={getCategoryColor(alert.category)}>{alert.category}</Badge>
                              <span className={`text-sm font-medium ${getPriorityColor(alert.priority)}`}>
                                {alert.priority.toUpperCase()}
                              </span>
                              {getStatusIcon(alert.status)}
                            </div>
                            <h4 className="font-medium text-gray-900 mb-1">{alert.title}</h4>
                            <div className="text-sm text-gray-600 space-y-1">
                              <p>Household: {household?.name || "Unknown"}</p>
                              <p>Confidence: {Math.round(alert.confidence * 100)}%</p>
                              <p>ETA: {alert.eta}</p>
                            </div>
                          </div>
                        </div>
                        <div className="flex space-x-2">
                          {alert.actions.map((action) => (
                            <Button
                              key={action}
                              size="sm"
                              variant={action === "Acknowledge" ? "default" : "outline"}
                              onClick={() => handleAlertAction(alert.id, action)}
                              className={action === "Acknowledge" ? "bg-ds-indigo hover:bg-ds-indigo/90" : ""}
                            >
                              {action}
                            </Button>
                          ))}
                        </div>
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Controls & Map */}
          <div className="space-y-6">
            {/* Demo Controls */}
            <Card>
              <CardHeader>
                <CardTitle>Demo Controls</CardTitle>
                <CardDescription>Simulate various scenarios</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button onClick={simulateRain} className="w-full bg-transparent" variant="outline">
                  <CloudRain className="w-4 h-4 mr-2" />
                  Simulate Rain
                </Button>
                <Button onClick={simulateNetworkLoss} className="w-full bg-transparent" variant="outline">
                  <WifiOff className="w-4 h-4 mr-2" />
                  Simulate Network Loss
                </Button>
                <Button onClick={batchIVRCall} className="w-full bg-transparent" variant="outline">
                  <Phone className="w-4 h-4 mr-2" />
                  Batch IVR Call
                </Button>
                <Button onClick={triggerDisasterBroadcast} className="w-full bg-transparent" variant="outline">
                  <Radio className="w-4 h-4 mr-2" />
                  Disaster Broadcast
                </Button>
                <Button
                  onClick={handleEdgeToggle}
                  className={cn(
                    "w-full",
                    isEdgeOnline ? "bg-red-600 hover:bg-red-700" : "bg-green-600 hover:bg-green-700",
                  )}
                >
                  <Zap className="w-4 h-4 mr-2" />
                  {isEdgeOnline ? "Disable" : "Enable"} Edge
                </Button>
              </CardContent>
            </Card>

            {/* Village Map */}
            <Card>
              <CardHeader>
                <CardTitle>Village Map</CardTitle>
                <CardDescription>Current incidents and locations</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="bg-gradient-to-br from-green-50 to-blue-50 rounded-lg p-6 min-h-[200px] flex items-center justify-center">
                  <div className="text-center">
                    <MapPin className="w-12 h-12 ds-saffron mx-auto mb-4" />
                    <h3 className="font-semibold ds-indigo mb-2">
                      {villages.find((v) => v.id === selectedVillage)?.name}
                    </h3>
                    <p className="text-sm text-gray-600 mb-4">
                      {villages.find((v) => v.id === selectedVillage)?.households} households
                    </p>
                    <div className="flex justify-center space-x-4 text-sm">
                      <div className="flex items-center space-x-1">
                        <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                        <span>High Priority</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                        <span>Medium</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                        <span>Low</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Sync Status */}
            <Card>
              <CardHeader>
                <CardTitle>Sync Status</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Last Sync:</span>
                    <span className="font-medium">{new Date(lastSync).toLocaleTimeString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Edge Status:</span>
                    <span className={`font-medium ${isEdgeOnline ? "text-green-600" : "text-red-600"}`}>
                      {isEdgeOnline ? "Online" : "Offline"}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Queued Alerts:</span>
                    <span className="font-medium">{alerts.filter((a) => a.status === "queued").length}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
