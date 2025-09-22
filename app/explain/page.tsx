"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Navigation } from "@/components/navigation"
import { mockApi, type Alert } from "@/lib/mock-api"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import {
  FileText,
  Eye,
  Download,
  CheckCircle,
  AlertTriangle,
  RotateCcw,
  Brain,
  Satellite,
  CloudRain,
  Thermometer,
  Droplets,
  Users,
  Clock,
  Target,
} from "lucide-react"

interface TraceStep {
  step: string
  source: string
  value: string | number
  confidence: number
  note: string
  timestamp: string
}

interface ExplainabilityTrace {
  alertId: string
  alertTitle: string
  category: string
  finalDecision: string
  confidence: number
  humanApprovalRequired: boolean
  steps: TraceStep[]
  modelVotes: Array<{
    model: string
    vote: string
    confidence: number
    weight: number
  }>
  rollbackAvailable: boolean
  auditTrail: Array<{
    action: string
    timestamp: string
    user?: string
  }>
}

export default function ExplainPage() {
  const [alerts] = useState<Alert[]>(mockApi.alerts.getAll())
  const [selectedTrace, setSelectedTrace] = useState<ExplainabilityTrace | null>(null)
  const [isTraceModalOpen, setIsTraceModalOpen] = useState(false)

  // Mock explainability traces
  const traces: ExplainabilityTrace[] = [
    {
      alertId: "alert001",
      alertTitle: "Soil Moisture Critical - Irrigation Needed",
      category: "AGRI",
      finalDecision: "Send irrigation alert to farmer with high priority",
      confidence: 0.89,
      humanApprovalRequired: false,
      rollbackAvailable: true,
      steps: [
        {
          step: "Satellite Data Analysis",
          source: "NDVI Satellite Feed",
          value: "0.23 (Critical)",
          confidence: 0.92,
          note: "Vegetation health index below critical threshold of 0.3",
          timestamp: "2024-01-20T08:25:00Z",
        },
        {
          step: "Weather Data Check",
          source: "IMD Weather API",
          value: "0% precipitation forecast",
          confidence: 0.95,
          note: "No rain expected in next 72 hours",
          timestamp: "2024-01-20T08:26:00Z",
        },
        {
          step: "Soil Moisture Reading",
          source: "IoT Sensor Network",
          value: "15% moisture",
          confidence: 0.88,
          note: "Below optimal range of 25-35% for wheat crop",
          timestamp: "2024-01-20T08:27:00Z",
        },
        {
          step: "Historical Pattern Analysis",
          source: "ML Model - Crop Yield Predictor",
          value: "85% yield loss risk",
          confidence: 0.82,
          note: "Similar conditions led to 80-90% yield reduction in historical data",
          timestamp: "2024-01-20T08:28:00Z",
        },
      ],
      modelVotes: [
        { model: "Crop Health CNN", vote: "Immediate irrigation", confidence: 0.91, weight: 0.4 },
        { model: "Weather Pattern LSTM", vote: "Immediate irrigation", confidence: 0.87, weight: 0.3 },
        { model: "Soil Analysis RF", vote: "Immediate irrigation", confidence: 0.89, weight: 0.3 },
      ],
      auditTrail: [
        { action: "Alert generated", timestamp: "2024-01-20T08:30:00Z" },
        { action: "Sent via IVR", timestamp: "2024-01-20T08:32:00Z" },
        { action: "Farmer acknowledged", timestamp: "2024-01-20T08:45:00Z" },
      ],
    },
    {
      alertId: "alert002",
      alertTitle: "Student Absence Alert - Arjun Kumar (3 days)",
      category: "EDUCATION",
      finalDecision: "Send attendance alert to parents with medium priority",
      confidence: 0.95,
      humanApprovalRequired: false,
      rollbackAvailable: true,
      steps: [
        {
          step: "Attendance Record Check",
          source: "School Management System",
          value: "3 consecutive absences",
          confidence: 0.99,
          note: "Student marked absent on Jan 17, 18, 19",
          timestamp: "2024-01-20T09:10:00Z",
        },
        {
          step: "Historical Pattern Analysis",
          source: "Education Analytics Model",
          value: "75% dropout risk",
          confidence: 0.87,
          note: "3+ consecutive absences correlate with 75% dropout probability",
          timestamp: "2024-01-20T09:11:00Z",
        },
        {
          step: "Family Profile Check",
          source: "Household Database",
          value: "Parent literate: true",
          confidence: 1.0,
          note: "Can receive SMS and voice alerts",
          timestamp: "2024-01-20T09:12:00Z",
        },
        {
          step: "Intervention Timing",
          source: "Behavioral Model",
          value: "Early intervention optimal",
          confidence: 0.93,
          note: "Success rate 85% when intervention occurs within 3-5 days",
          timestamp: "2024-01-20T09:13:00Z",
        },
      ],
      modelVotes: [
        { model: "Dropout Prediction Model", vote: "Send alert", confidence: 0.95, weight: 0.5 },
        { model: "Intervention Timing Model", vote: "Send alert", confidence: 0.93, weight: 0.3 },
        { model: "Family Engagement Model", vote: "Send alert", confidence: 0.97, weight: 0.2 },
      ],
      auditTrail: [
        { action: "Alert generated", timestamp: "2024-01-20T09:15:00Z" },
        { action: "Pending human approval", timestamp: "2024-01-20T09:15:00Z" },
      ],
    },
    {
      alertId: "alert004",
      alertTitle: "Water Pump Maintenance Required",
      category: "WATER",
      finalDecision: "Schedule maintenance alert with high priority",
      confidence: 0.92,
      humanApprovalRequired: false,
      rollbackAvailable: true,
      steps: [
        {
          step: "Pump Performance Analysis",
          source: "IoT Pump Sensors",
          value: "40% efficiency drop",
          confidence: 0.94,
          note: "Flow rate decreased from 100L/min to 60L/min over past week",
          timestamp: "2024-01-20T07:40:00Z",
        },
        {
          step: "Vibration Pattern Check",
          source: "Accelerometer Data",
          value: "Abnormal vibration detected",
          confidence: 0.89,
          note: "Frequency analysis shows bearing wear signature",
          timestamp: "2024-01-20T07:41:00Z",
        },
        {
          step: "Maintenance History Review",
          source: "Maintenance Database",
          value: "Last service: 8 months ago",
          confidence: 1.0,
          note: "Recommended service interval is 6 months",
          timestamp: "2024-01-20T07:42:00Z",
        },
        {
          step: "Failure Risk Assessment",
          source: "Predictive Maintenance Model",
          value: "85% failure risk in 7 days",
          confidence: 0.91,
          note: "Similar patterns led to pump failure in 85% of historical cases",
          timestamp: "2024-01-20T07:43:00Z",
        },
      ],
      modelVotes: [
        { model: "Pump Health Monitor", vote: "Schedule maintenance", confidence: 0.92, weight: 0.4 },
        { model: "Failure Prediction Model", vote: "Schedule maintenance", confidence: 0.91, weight: 0.4 },
        { model: "Cost-Benefit Optimizer", vote: "Schedule maintenance", confidence: 0.93, weight: 0.2 },
      ],
      auditTrail: [
        { action: "Alert generated", timestamp: "2024-01-20T07:45:00Z" },
        { action: "Sent via SMS", timestamp: "2024-01-20T07:47:00Z" },
        { action: "Technician scheduled", timestamp: "2024-01-20T08:15:00Z" },
      ],
    },
  ]

  const handleViewTrace = (alertId: string) => {
    const trace = traces.find((t) => t.alertId === alertId)
    if (trace) {
      setSelectedTrace(trace)
      setIsTraceModalOpen(true)
    }
  }

  const handleRollback = (alertId: string) => {
    alert(`Rolling back action for alert ${alertId}. All related actions have been reversed and logged.`)
    setIsTraceModalOpen(false)
  }

  const downloadAudit = (alertId: string) => {
    const trace = traces.find((t) => t.alertId === alertId)
    if (trace) {
      const auditData = {
        alertId: trace.alertId,
        title: trace.alertTitle,
        decision: trace.finalDecision,
        confidence: trace.confidence,
        steps: trace.steps,
        modelVotes: trace.modelVotes,
        auditTrail: trace.auditTrail,
        exportedAt: new Date().toISOString(),
      }

      const blob = new Blob([JSON.stringify(auditData, null, 2)], { type: "application/json" })
      const url = URL.createObjectURL(blob)
      const link = document.createElement("a")
      link.href = url
      link.download = `audit-${alertId}.json`
      link.click()
      URL.revokeObjectURL(url)
    }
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

  const getSourceIcon = (source: string) => {
    if (source.includes("Satellite")) return <Satellite className="w-4 h-4" />
    if (source.includes("Weather")) return <CloudRain className="w-4 h-4" />
    if (source.includes("Sensor")) return <Thermometer className="w-4 h-4" />
    if (source.includes("IoT")) return <Droplets className="w-4 h-4" />
    if (source.includes("Model") || source.includes("ML")) return <Brain className="w-4 h-4" />
    if (source.includes("Database")) return <Users className="w-4 h-4" />
    return <Target className="w-4 h-4" />
  }

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 0.9) return "text-green-600"
    if (confidence >= 0.7) return "ds-saffron"
    return "text-red-600"
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <Navigation />

      <div className="p-6 max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold ds-indigo mb-2">AI Explainability</h1>
            <p className="text-gray-600">Understand how AI agents make decisions with full transparency</p>
          </div>

          <div className="flex items-center space-x-4 mt-4 md:mt-0">
            <Badge variant="secondary" className="flex items-center space-x-1">
              <Brain className="w-4 h-4" />
              <span>{traces.length} Traces Available</span>
            </Badge>
          </div>
        </div>

        {/* Recent Actions */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <FileText className="w-5 h-5" />
              <span>Recent AI Actions</span>
            </CardTitle>
            <CardDescription>Automated decisions made by AI agents with explainability traces</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {traces.map((trace) => {
                const alert = alerts.find((a) => a.id === trace.alertId)
                return (
                  <div key={trace.alertId} className="border rounded-lg p-4">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-2">
                          <Badge className={getCategoryColor(trace.category)}>{trace.category}</Badge>
                          <span className={`text-sm font-medium ${getConfidenceColor(trace.confidence)}`}>
                            {Math.round(trace.confidence * 100)}% confidence
                          </span>
                          {trace.humanApprovalRequired && (
                            <Badge variant="outline" className="text-yellow-600 border-yellow-600">
                              <AlertTriangle className="w-3 h-3 mr-1" />
                              Human Approval Required
                            </Badge>
                          )}
                        </div>
                        <h4 className="font-medium text-gray-900 mb-1">{trace.alertTitle}</h4>
                        <p className="text-sm text-gray-600 mb-2">{trace.finalDecision}</p>
                        <div className="flex items-center space-x-4 text-xs text-gray-500">
                          <span>{trace.steps.length} analysis steps</span>
                          <span>{trace.modelVotes.length} model votes</span>
                          <span>{trace.auditTrail.length} audit entries</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center space-x-2">
                      <Button
                        size="sm"
                        onClick={() => handleViewTrace(trace.alertId)}
                        className="bg-ds-indigo hover:bg-ds-indigo/90"
                      >
                        <Eye className="w-4 h-4 mr-2" />
                        View Trace
                      </Button>
                      <Button size="sm" variant="outline" onClick={() => downloadAudit(trace.alertId)}>
                        <Download className="w-4 h-4 mr-2" />
                        Download Audit
                      </Button>
                      {trace.rollbackAvailable && (
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleRollback(trace.alertId)}
                          className="text-red-600 border-red-600 hover:bg-red-50"
                        >
                          <RotateCcw className="w-4 h-4 mr-2" />
                          Rollback
                        </Button>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>

        {/* Explainability Trace Modal */}
        <Dialog open={isTraceModalOpen} onOpenChange={setIsTraceModalOpen}>
          <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto">
            {selectedTrace && (
              <>
                <DialogHeader>
                  <DialogTitle className="flex items-center space-x-3">
                    <Brain className="w-6 h-6 ds-indigo" />
                    <span>AI Decision Trace</span>
                    <Badge className={getCategoryColor(selectedTrace.category)}>{selectedTrace.category}</Badge>
                  </DialogTitle>
                  <DialogDescription>{selectedTrace.alertTitle}</DialogDescription>
                </DialogHeader>

                <div className="space-y-6">
                  {/* Decision Summary */}
                  <Card className="border-2 border-ds-indigo/20">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-lg ds-indigo">Final Decision</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                          <p className="text-sm font-medium text-gray-700 mb-1">Decision</p>
                          <p className="text-gray-900">{selectedTrace.finalDecision}</p>
                        </div>
                        <div>
                          <p className="text-sm font-medium text-gray-700 mb-1">Confidence</p>
                          <p className={`font-bold ${getConfidenceColor(selectedTrace.confidence)}`}>
                            {Math.round(selectedTrace.confidence * 100)}%
                          </p>
                        </div>
                        <div>
                          <p className="text-sm font-medium text-gray-700 mb-1">Human Approval</p>
                          <p className={selectedTrace.humanApprovalRequired ? "text-yellow-600" : "text-green-600"}>
                            {selectedTrace.humanApprovalRequired ? "Required" : "Not Required"}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Analysis Steps */}
                  <div>
                    <h3 className="text-lg font-semibold mb-4 ds-indigo">Analysis Steps</h3>
                    <div className="space-y-3">
                      {selectedTrace.steps.map((step, index) => (
                        <Card key={index} className="border-l-4 border-l-ds-saffron">
                          <CardContent className="p-4">
                            <div className="flex items-start space-x-3">
                              <div className="flex-shrink-0 mt-1">{getSourceIcon(step.source)}</div>
                              <div className="flex-1">
                                <div className="flex items-center justify-between mb-2">
                                  <h4 className="font-medium text-gray-900">{step.step}</h4>
                                  <div className="flex items-center space-x-2">
                                    <span className={`text-sm font-medium ${getConfidenceColor(step.confidence)}`}>
                                      {Math.round(step.confidence * 100)}%
                                    </span>
                                    <Clock className="w-4 h-4 text-gray-400" />
                                    <span className="text-xs text-gray-500">
                                      {new Date(step.timestamp).toLocaleTimeString()}
                                    </span>
                                  </div>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                                  <div>
                                    <span className="font-medium text-gray-700">Source:</span>
                                    <p className="text-gray-600">{step.source}</p>
                                  </div>
                                  <div>
                                    <span className="font-medium text-gray-700">Value:</span>
                                    <p className="text-gray-600 font-mono">{step.value}</p>
                                  </div>
                                  <div>
                                    <span className="font-medium text-gray-700">Note:</span>
                                    <p className="text-gray-600">{step.note}</p>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>

                  {/* Model Votes */}
                  <div>
                    <h3 className="text-lg font-semibold mb-4 ds-indigo">Ensemble Model Votes</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {selectedTrace.modelVotes.map((vote, index) => (
                        <Card key={index}>
                          <CardContent className="p-4">
                            <div className="space-y-2">
                              <h4 className="font-medium text-gray-900">{vote.model}</h4>
                              <div className="space-y-1 text-sm">
                                <div className="flex justify-between">
                                  <span className="text-gray-600">Vote:</span>
                                  <span className="font-medium">{vote.vote}</span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-gray-600">Confidence:</span>
                                  <span className={`font-medium ${getConfidenceColor(vote.confidence)}`}>
                                    {Math.round(vote.confidence * 100)}%
                                  </span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-gray-600">Weight:</span>
                                  <span className="font-medium">{Math.round(vote.weight * 100)}%</span>
                                </div>
                              </div>
                              <div className="w-full bg-gray-200 rounded-full h-2">
                                <div
                                  className="bg-ds-indigo h-2 rounded-full"
                                  style={{ width: `${vote.confidence * 100}%` }}
                                ></div>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>

                  {/* Audit Trail */}
                  <div>
                    <h3 className="text-lg font-semibold mb-4 ds-indigo">Audit Trail</h3>
                    <Card>
                      <CardContent className="p-4">
                        <div className="space-y-3">
                          {selectedTrace.auditTrail.map((entry, index) => (
                            <div
                              key={index}
                              className="flex items-center justify-between py-2 border-b last:border-b-0"
                            >
                              <div className="flex items-center space-x-2">
                                <CheckCircle className="w-4 h-4 text-green-600" />
                                <span className="text-gray-900">{entry.action}</span>
                                {entry.user && <Badge variant="outline">{entry.user}</Badge>}
                              </div>
                              <span className="text-sm text-gray-500">
                                {new Date(entry.timestamp).toLocaleString()}
                              </span>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-wrap gap-3 pt-4 border-t">
                    <Button
                      onClick={() => downloadAudit(selectedTrace.alertId)}
                      className="bg-ds-indigo hover:bg-ds-indigo/90"
                    >
                      <Download className="w-4 h-4 mr-2" />
                      Download Full Audit
                    </Button>
                    {selectedTrace.rollbackAvailable && (
                      <Button
                        onClick={() => handleRollback(selectedTrace.alertId)}
                        variant="outline"
                        className="text-red-600 border-red-600 hover:bg-red-50"
                      >
                        <RotateCcw className="w-4 h-4 mr-2" />
                        Rollback Action
                      </Button>
                    )}
                    <Button variant="outline" onClick={() => setIsTraceModalOpen(false)}>
                      Close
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
