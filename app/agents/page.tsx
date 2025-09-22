"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"
import { Navigation } from "@/components/navigation"
import { mockApi, type Agent } from "@/lib/mock-api"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import {
  Bot,
  Play,
  Pause,
  Power,
  Settings,
  AlertTriangle,
  CheckCircle,
  Zap,
  Wheat,
  Droplets,
  GraduationCap,
  Users,
  TrendingUp,
  GitBranch,
  Info,
} from "lucide-react"

export default function AgentsPage() {
  const [agents, setAgents] = useState<Agent[]>(mockApi.agents.getAll())
  const [selectedConflict, setSelectedConflict] = useState<any>(null)
  const [isConflictModalOpen, setIsConflictModalOpen] = useState(false)

  const handleAutonomyChange = (agentId: string, value: number[]) => {
    setAgents((prev) => prev.map((agent) => (agent.id === agentId ? { ...agent, autonomyPercent: value[0] } : agent)))
  }

  const handleToggleAgent = (agentId: string) => {
    setAgents((prev) =>
      prev.map((agent) =>
        agent.id === agentId
          ? {
              ...agent,
              status: agent.status === "Running" ? "Paused" : "Running",
              lastActionAt: new Date().toISOString(),
            }
          : agent,
      ),
    )
  }

  const getAgentIcon = (agentId: string) => {
    switch (agentId) {
      case "farm-agent":
        return <Wheat className="w-6 h-6" />
      case "water-agent":
        return <Droplets className="w-6 h-6" />
      case "power-agent":
        return <Zap className="w-6 h-6" />
      case "welfare-agent":
        return <Users className="w-6 h-6" />
      case "market-agent":
        return <TrendingUp className="w-6 h-6" />
      case "education-agent":
        return <GraduationCap className="w-6 h-6" />
      case "coordinator":
        return <GitBranch className="w-6 h-6" />
      default:
        return <Bot className="w-6 h-6" />
    }
  }

  const getAgentColor = (agentId: string) => {
    switch (agentId) {
      case "farm-agent":
        return "bg-ds-indigo"
      case "water-agent":
        return "bg-blue-600"
      case "power-agent":
        return "bg-gray-600"
      case "welfare-agent":
        return "bg-teal-600"
      case "market-agent":
        return "bg-green-600"
      case "education-agent":
        return "bg-ds-saffron"
      case "coordinator":
        return "bg-purple-600"
      default:
        return "bg-gray-500"
    }
  }

  const showConflictResolver = () => {
    const conflict = {
      id: "conflict001",
      title: "Pump Runtime vs Scheduled Grid Outage",
      description:
        "FarmAgent wants to run irrigation pump for 2 hours, but PowerAgent detected scheduled grid outage in 1 hour.",
      actions: [
        {
          agent: "FarmAgent",
          action: "Start irrigation pump at 2:00 PM for 2 hours",
          priority: 85,
          confidence: 0.89,
          reasoning: "Soil moisture critical, crop stress detected via satellite NDVI",
        },
        {
          agent: "PowerAgent",
          action: "Notify about grid outage at 3:00 PM for 3 hours",
          priority: 75,
          confidence: 0.92,
          reasoning: "Scheduled maintenance confirmed by power utility API",
        },
      ],
      resolution: {
        decision: "Start irrigation immediately for 1 hour, then pause until power restoration",
        urgencyScore: 92,
        calculation:
          "Predicted crop loss (₹15,000) × household priority (0.8) + social priority (0.7) + confidence (0.89) = 92",
        coordinator: "Coordinator Agent",
      },
    }
    setSelectedConflict(conflict)
    setIsConflictModalOpen(true)
  }

  const forceResolveConflict = (decision: string) => {
    alert(`Conflict resolved: ${decision}. Decision logged for audit.`)
    setIsConflictModalOpen(false)
  }

  const rollbackLastAction = (agentId: string) => {
    const agent = agents.find((a) => a.id === agentId)
    if (agent) {
      alert(`Rolling back last action for ${agent.name}. Action has been reversed and logged.`)
    }
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <Navigation />

      <div className="p-6 max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold ds-indigo mb-2">Agent Management</h1>
            <p className="text-gray-600">Monitor and control AI agents with autonomy settings and kill switches</p>
          </div>

          <div className="flex items-center space-x-4 mt-4 md:mt-0">
            <Button
              onClick={showConflictResolver}
              variant="outline"
              className="border-ds-saffron ds-saffron bg-transparent"
            >
              <AlertTriangle className="w-4 h-4 mr-2" />
              View Conflict Demo
            </Button>
          </div>
        </div>

        {/* System Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center space-x-2">
                <Bot className="w-5 h-5 ds-indigo" />
                <div>
                  <p className="text-sm text-gray-600">Total Agents</p>
                  <p className="text-2xl font-bold ds-indigo">{agents.length}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center space-x-2">
                <Play className="w-5 h-5 text-green-600" />
                <div>
                  <p className="text-sm text-gray-600">Running</p>
                  <p className="text-2xl font-bold text-green-600">
                    {agents.filter((a) => a.status === "Running").length}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center space-x-2">
                <Pause className="w-5 h-5 text-red-600" />
                <div>
                  <p className="text-sm text-gray-600">Paused</p>
                  <p className="text-2xl font-bold text-red-600">
                    {agents.filter((a) => a.status === "Paused").length}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center space-x-2">
                <Settings className="w-5 h-5 ds-saffron" />
                <div>
                  <p className="text-sm text-gray-600">Avg Autonomy</p>
                  <p className="text-2xl font-bold ds-saffron">
                    {Math.round(agents.reduce((sum, a) => sum + a.autonomyPercent, 0) / agents.length)}%
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Agents Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {agents.map((agent) => (
            <Card key={agent.id} className="border-2">
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div
                      className={`w-12 h-12 ${getAgentColor(agent.id)} rounded-xl flex items-center justify-center text-white`}
                    >
                      {getAgentIcon(agent.id)}
                    </div>
                    <div>
                      <CardTitle className="text-xl ds-indigo">{agent.name}</CardTitle>
                      <CardDescription className="text-sm">{agent.description}</CardDescription>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Badge
                      variant={agent.status === "Running" ? "default" : "secondary"}
                      className={agent.status === "Running" ? "bg-green-600" : ""}
                    >
                      {agent.status === "Running" ? (
                        <Play className="w-3 h-3 mr-1" />
                      ) : (
                        <Pause className="w-3 h-3 mr-1" />
                      )}
                      {agent.status}
                    </Badge>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="space-y-6">
                {/* Status Indicators */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm font-medium text-gray-700 mb-1">Confidence Score</p>
                    <div className="flex items-center space-x-2">
                      <div className="flex-1 bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-ds-indigo h-2 rounded-full transition-all duration-300"
                          style={{ width: `${agent.confidenceScore * 100}%` }}
                        ></div>
                      </div>
                      <span className="text-sm font-medium ds-indigo">{Math.round(agent.confidenceScore * 100)}%</span>
                    </div>
                  </div>

                  <div>
                    <p className="text-sm font-medium text-gray-700 mb-1">Last Action</p>
                    <p className="text-sm text-gray-600">{new Date(agent.lastActionAt).toLocaleTimeString()}</p>
                  </div>
                </div>

                {/* Autonomy Slider */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-sm font-medium text-gray-700">Autonomy Level</p>
                    <span className="text-sm font-medium ds-indigo">{agent.autonomyPercent}%</span>
                  </div>
                  <Slider
                    value={[agent.autonomyPercent]}
                    onValueChange={(value) => handleAutonomyChange(agent.id, value)}
                    max={100}
                    step={5}
                    className="w-full"
                  />
                  <div className="flex justify-between text-xs text-gray-500 mt-1">
                    <span>Manual Approval</span>
                    <span>Full Autonomy</span>
                  </div>
                  {agent.autonomyPercent < 60 && (
                    <p className="text-xs text-yellow-600 mt-1 flex items-center">
                      <AlertTriangle className="w-3 h-3 mr-1" />
                      Actions require human approval below 60%
                    </p>
                  )}
                </div>

                {/* Control Buttons */}
                <div className="flex items-center justify-between pt-4 border-t">
                  <div className="flex items-center space-x-2">
                    <Switch
                      checked={agent.status === "Running"}
                      onCheckedChange={() => handleToggleAgent(agent.id)}
                      className="data-[state=checked]:bg-ds-indigo"
                    />
                    <span className="text-sm font-medium">{agent.status === "Running" ? "Running" : "Paused"}</span>
                  </div>

                  <div className="flex space-x-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => rollbackLastAction(agent.id)}
                      className="text-red-600 border-red-600 hover:bg-red-50"
                    >
                      <AlertTriangle className="w-4 h-4 mr-1" />
                      Rollback
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleToggleAgent(agent.id)}
                      className={
                        agent.status === "Running"
                          ? "text-red-600 border-red-600 hover:bg-red-50"
                          : "text-green-600 border-green-600 hover:bg-green-50"
                      }
                    >
                      <Power className="w-4 h-4 mr-1" />
                      {agent.status === "Running" ? "Kill" : "Start"}
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Conflict Resolution Modal */}
        <Dialog open={isConflictModalOpen} onOpenChange={setIsConflictModalOpen}>
          <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
            {selectedConflict && (
              <>
                <DialogHeader>
                  <DialogTitle className="flex items-center space-x-3">
                    <AlertTriangle className="w-6 h-6 text-yellow-600" />
                    <span>Conflict Resolution Demo</span>
                  </DialogTitle>
                  <DialogDescription>{selectedConflict.description}</DialogDescription>
                </DialogHeader>

                <div className="space-y-6">
                  {/* Conflicting Actions */}
                  <div>
                    <h3 className="text-lg font-semibold mb-4 ds-indigo">Conflicting Actions</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {selectedConflict.actions.map((action: any, index: number) => (
                        <Card key={index} className="border-2 border-yellow-200">
                          <CardHeader className="pb-3">
                            <CardTitle className="text-base flex items-center space-x-2">
                              {getAgentIcon(action.agent.toLowerCase().replace("agent", "-agent"))}
                              <span>{action.agent}</span>
                            </CardTitle>
                          </CardHeader>
                          <CardContent className="space-y-3">
                            <div>
                              <p className="font-medium text-gray-900 mb-2">{action.action}</p>
                              <p className="text-sm text-gray-600">{action.reasoning}</p>
                            </div>
                            <div className="grid grid-cols-2 gap-4 text-sm">
                              <div>
                                <span className="font-medium text-gray-700">Priority:</span>
                                <p className="text-gray-600">{action.priority}/100</p>
                              </div>
                              <div>
                                <span className="font-medium text-gray-700">Confidence:</span>
                                <p className="text-gray-600">{Math.round(action.confidence * 100)}%</p>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>

                  {/* Resolution Logic */}
                  <div>
                    <h3 className="text-lg font-semibold mb-4 ds-indigo">Coordinator Resolution</h3>
                    <Card className="border-2 border-green-200 bg-green-50">
                      <CardContent className="p-4">
                        <div className="space-y-3">
                          <div className="flex items-center space-x-2">
                            <CheckCircle className="w-5 h-5 text-green-600" />
                            <p className="font-medium text-green-800">Recommended Decision</p>
                          </div>
                          <p className="text-gray-900 font-medium">{selectedConflict.resolution.decision}</p>
                          <div className="bg-white p-3 rounded-lg border">
                            <p className="text-sm font-medium text-gray-700 mb-1">Priority Calculation:</p>
                            <p className="text-sm text-gray-600 font-mono">{selectedConflict.resolution.calculation}</p>
                            <p className="text-sm text-gray-600 mt-2">
                              <strong>Final Urgency Score:</strong> {selectedConflict.resolution.urgencyScore}/100
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-wrap gap-3 pt-4 border-t">
                    <Button
                      onClick={() => forceResolveConflict(selectedConflict.resolution.decision)}
                      className="bg-ds-indigo hover:bg-ds-indigo/90"
                    >
                      <CheckCircle className="w-4 h-4 mr-2" />
                      Accept Resolution
                    </Button>
                    <Button
                      onClick={() => forceResolveConflict("Manual override: Delay irrigation until power restoration")}
                      variant="outline"
                    >
                      Force Alternative
                    </Button>
                    <Button
                      onClick={() => forceResolveConflict("Escalate to human supervisor")}
                      variant="outline"
                      className="border-ds-saffron ds-saffron"
                    >
                      <Info className="w-4 h-4 mr-2" />
                      Escalate to Human
                    </Button>
                  </div>
                </div>
              </>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </div>
  )
}
