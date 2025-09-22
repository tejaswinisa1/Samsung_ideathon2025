"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Navigation } from "@/components/navigation"
import { Download, GitBranch, Database, Bot, Smartphone, Radio, Users, Cloud, Shield, FileText } from "lucide-react"

export default function FlowchartPage() {
  const [selectedNode, setSelectedNode] = useState<string | null>(null)

  const nodeDetails = {
    "gov-data": {
      title: "Government Data Sources",
      description: "Integration with Aadhaar, UDISE+, PM-Kisan databases for household profiling",
      details: [
        "Aadhaar: Identity verification and demographic data",
        "UDISE+: School enrollment and attendance records",
        "PM-Kisan: Farmer registration and benefit status",
        "Automatic data sync with consent-based access",
      ],
    },
    "profile-ingestion": {
      title: "Profile Ingestion",
      description: "Automated household profile creation with minimal manual intervention",
      details: [
        "Data validation and deduplication",
        "Literacy assessment and channel preference",
        "Role assignment (farmer, parent, beneficiary)",
        "Subscription category mapping",
      ],
    },
    "multi-agent": {
      title: "Multi-Agent Orchestration",
      description: "Specialized AI agents for different village domains",
      details: [
        "FarmAgent: Crop monitoring and irrigation",
        "EducationAgent: Attendance and dropout prevention",
        "WelfareAgent: Scheme eligibility and applications",
        "WaterAgent: Distribution and maintenance",
        "PowerAgent: Grid notifications and outages",
        "MarketAgent: Price alerts and opportunities",
      ],
    },
    coordinator: {
      title: "Coordinator Agent",
      description: "Central orchestrator for conflict resolution and priority management",
      details: [
        "Priority-based alert routing",
        "Conflict resolution between agents",
        "Human-in-loop decision triggers",
        "Autonomy level enforcement",
      ],
    },
    "edge-gateway": {
      title: "Edge Gateway",
      description: "Local processing unit for offline-first operation",
      details: [
        "Raspberry Pi or Android-based deployment",
        "Local alert queuing during network outages",
        "Sync when connectivity restored",
        "Estimated delay calculation and display",
      ],
    },
    "delivery-channels": {
      title: "Delivery Channels",
      description: "Multi-modal communication adapted to literacy levels",
      details: [
        "IVR: Voice calls for illiterate users",
        "SMS: Text messages for literate users",
        "Loudspeaker: Community announcements",
        "Mobile App: Advanced users and volunteers",
      ],
    },
    "household-feedback": {
      title: "Household Feedback",
      description: "Response collection and acknowledgment tracking",
      details: [
        "DTMF keypad responses via IVR",
        "SMS reply parsing and classification",
        "Volunteer-assisted feedback collection",
        "Response timeout and retry logic",
      ],
    },
    "audit-logs": {
      title: "Audit Logs",
      description: "Complete traceability and explainability records",
      details: [
        "Decision reasoning and confidence scores",
        "Model ensemble votes and weights",
        "Human intervention points",
        "Rollback capability for all actions",
      ],
    },
    "cloud-sync": {
      title: "Cloud Sync",
      description: "Centralized data aggregation and analytics",
      details: [
        "Multi-village data consolidation",
        "Performance metrics and KPI tracking",
        "Model training data collection",
        "Government reporting and compliance",
      ],
    },
  }

  const handleNodeClick = (nodeId: string) => {
    setSelectedNode(selectedNode === nodeId ? null : nodeId)
  }

  const exportFlowchart = () => {
    // Mock export functionality
    alert("Flowchart exported as PNG. In a real implementation, this would generate and download the image.")
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <Navigation />

      <div className="p-6 max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold ds-indigo mb-2">System Architecture</h1>
            <p className="text-gray-600">Interactive flowchart showing data flow and system components</p>
          </div>

          <div className="flex items-center space-x-4 mt-4 md:mt-0">
            <Button onClick={exportFlowchart} variant="outline">
              <Download className="w-4 h-4 mr-2" />
              Export PNG
            </Button>
          </div>
        </div>

        {/* Interactive Flowchart */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <GitBranch className="w-5 h-5" />
              <span>Digital Sarpanch Architecture Flow</span>
            </CardTitle>
            <CardDescription>Click on any component to see detailed information</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="relative bg-gradient-to-br from-blue-50 to-green-50 rounded-xl p-8 min-h-[600px]">
              {/* SVG Flowchart */}
              <svg viewBox="0 0 1200 800" className="w-full h-full">
                {/* Connection Lines */}
                <defs>
                  <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                    <polygon points="0 0, 10 3.5, 0 7" fill="#6b7280" />
                  </marker>
                </defs>

                {/* Data Sources to Profile Ingestion */}
                <line
                  x1="150"
                  y1="100"
                  x2="300"
                  y2="100"
                  stroke="#6b7280"
                  strokeWidth="2"
                  markerEnd="url(#arrowhead)"
                />

                {/* Profile Ingestion to Multi-Agent */}
                <line
                  x1="450"
                  y1="100"
                  x2="600"
                  y2="100"
                  stroke="#6b7280"
                  strokeWidth="2"
                  markerEnd="url(#arrowhead)"
                />

                {/* Multi-Agent to Coordinator */}
                <line
                  x1="750"
                  y1="100"
                  x2="900"
                  y2="100"
                  stroke="#6b7280"
                  strokeWidth="2"
                  markerEnd="url(#arrowhead)"
                />

                {/* Coordinator to Edge Gateway */}
                <line
                  x1="975"
                  y1="150"
                  x2="975"
                  y2="250"
                  stroke="#6b7280"
                  strokeWidth="2"
                  markerEnd="url(#arrowhead)"
                />

                {/* Edge Gateway to Delivery Channels */}
                <line
                  x1="900"
                  y1="300"
                  x2="750"
                  y2="300"
                  stroke="#6b7280"
                  strokeWidth="2"
                  markerEnd="url(#arrowhead)"
                />

                {/* Delivery Channels to Household Feedback */}
                <line
                  x1="600"
                  y1="300"
                  x2="450"
                  y2="300"
                  stroke="#6b7280"
                  strokeWidth="2"
                  markerEnd="url(#arrowhead)"
                />

                {/* Household Feedback to Audit Logs */}
                <line
                  x1="375"
                  y1="350"
                  x2="375"
                  y2="450"
                  stroke="#6b7280"
                  strokeWidth="2"
                  markerEnd="url(#arrowhead)"
                />

                {/* Audit Logs to Cloud Sync */}
                <line
                  x1="450"
                  y1="500"
                  x2="600"
                  y2="500"
                  stroke="#6b7280"
                  strokeWidth="2"
                  markerEnd="url(#arrowhead)"
                />

                {/* Feedback loop from Cloud Sync back to Multi-Agent */}
                <line
                  x1="675"
                  y1="450"
                  x2="675"
                  y2="150"
                  stroke="#6b7280"
                  strokeWidth="2"
                  strokeDasharray="5,5"
                  markerEnd="url(#arrowhead)"
                />

                {/* Interactive Nodes */}
                {/* Government Data Sources */}
                <g onClick={() => handleNodeClick("gov-data")} className="cursor-pointer">
                  <rect
                    x="50"
                    y="50"
                    width="200"
                    height="100"
                    rx="10"
                    fill={selectedNode === "gov-data" ? "#1f2a6b" : "#3b82f6"}
                    className="transition-colors duration-200"
                  />
                  <Database x="75" y="75" width="24" height="24" stroke="white" />
                  <text x="110" y="85" fill="white" fontSize="14" fontWeight="bold">
                    Government Data
                  </text>
                  <text x="110" y="105" fill="white" fontSize="12">
                    Aadhaar, UDISE+, PM-Kisan
                  </text>
                  <text x="110" y="125" fill="white" fontSize="12">
                    Sources
                  </text>
                </g>

                {/* Profile Ingestion */}
                <g onClick={() => handleNodeClick("profile-ingestion")} className="cursor-pointer">
                  <rect
                    x="300"
                    y="50"
                    width="200"
                    height="100"
                    rx="10"
                    fill={selectedNode === "profile-ingestion" ? "#1f2a6b" : "#10b981"}
                    className="transition-colors duration-200"
                  />
                  <Users x="325" y="75" width="24" height="24" stroke="white" />
                  <text x="360" y="85" fill="white" fontSize="14" fontWeight="bold">
                    Profile Ingestion
                  </text>
                  <text x="360" y="105" fill="white" fontSize="12">
                    Automated household
                  </text>
                  <text x="360" y="125" fill="white" fontSize="12">
                    profile creation
                  </text>
                </g>

                {/* Multi-Agent Orchestration */}
                <g onClick={() => handleNodeClick("multi-agent")} className="cursor-pointer">
                  <rect
                    x="550"
                    y="50"
                    width="200"
                    height="100"
                    rx="10"
                    fill={selectedNode === "multi-agent" ? "#1f2a6b" : "#8b5cf6"}
                    className="transition-colors duration-200"
                  />
                  <Bot x="575" y="75" width="24" height="24" stroke="white" />
                  <text x="610" y="85" fill="white" fontSize="14" fontWeight="bold">
                    Multi-Agent
                  </text>
                  <text x="610" y="105" fill="white" fontSize="12">
                    Orchestration
                  </text>
                  <text x="610" y="125" fill="white" fontSize="12">
                    (6 Agents)
                  </text>
                </g>

                {/* Coordinator */}
                <g onClick={() => handleNodeClick("coordinator")} className="cursor-pointer">
                  <rect
                    x="850"
                    y="50"
                    width="200"
                    height="100"
                    rx="10"
                    fill={selectedNode === "coordinator" ? "#1f2a6b" : "#f59e0b"}
                    className="transition-colors duration-200"
                  />
                  <GitBranch x="875" y="75" width="24" height="24" stroke="white" />
                  <text x="910" y="85" fill="white" fontSize="14" fontWeight="bold">
                    Coordinator
                  </text>
                  <text x="910" y="105" fill="white" fontSize="12">
                    Conflict resolution
                  </text>
                  <text x="910" y="125" fill="white" fontSize="12">
                    & priority management
                  </text>
                </g>

                {/* Edge Gateway */}
                <g onClick={() => handleNodeClick("edge-gateway")} className="cursor-pointer">
                  <rect
                    x="850"
                    y="250"
                    width="200"
                    height="100"
                    rx="10"
                    fill={selectedNode === "edge-gateway" ? "#1f2a6b" : "#6b7280"}
                    className="transition-colors duration-200"
                  />
                  <Shield x="875" y="275" width="24" height="24" stroke="white" />
                  <text x="910" y="285" fill="white" fontSize="14" fontWeight="bold">
                    Edge Gateway
                  </text>
                  <text x="910" y="305" fill="white" fontSize="12">
                    Offline-first
                  </text>
                  <text x="910" y="325" fill="white" fontSize="12">
                    local processing
                  </text>
                </g>

                {/* Delivery Channels */}
                <g onClick={() => handleNodeClick("delivery-channels")} className="cursor-pointer">
                  <rect
                    x="550"
                    y="250"
                    width="200"
                    height="100"
                    rx="10"
                    fill={selectedNode === "delivery-channels" ? "#1f2a6b" : "#ef4444"}
                    className="transition-colors duration-200"
                  />
                  <Smartphone x="575" y="275" width="24" height="24" stroke="white" />
                  <text x="610" y="285" fill="white" fontSize="14" fontWeight="bold">
                    Delivery Channels
                  </text>
                  <text x="610" y="305" fill="white" fontSize="12">
                    IVR, SMS, App
                  </text>
                  <text x="610" y="325" fill="white" fontSize="12">
                    Loudspeaker
                  </text>
                </g>

                {/* Household Feedback */}
                <g onClick={() => handleNodeClick("household-feedback")} className="cursor-pointer">
                  <rect
                    x="300"
                    y="250"
                    width="200"
                    height="100"
                    rx="10"
                    fill={selectedNode === "household-feedback" ? "#1f2a6b" : "#06b6d4"}
                    className="transition-colors duration-200"
                  />
                  <Radio x="325" y="275" width="24" height="24" stroke="white" />
                  <text x="360" y="285" fill="white" fontSize="14" fontWeight="bold">
                    Household
                  </text>
                  <text x="360" y="305" fill="white" fontSize="12">
                    Feedback
                  </text>
                  <text x="360" y="325" fill="white" fontSize="12">
                    Collection
                  </text>
                </g>

                {/* Audit Logs */}
                <g onClick={() => handleNodeClick("audit-logs")} className="cursor-pointer">
                  <rect
                    x="300"
                    y="450"
                    width="200"
                    height="100"
                    rx="10"
                    fill={selectedNode === "audit-logs" ? "#1f2a6b" : "#84cc16"}
                    className="transition-colors duration-200"
                  />
                  <FileText x="325" y="475" width="24" height="24" stroke="white" />
                  <text x="360" y="485" fill="white" fontSize="14" fontWeight="bold">
                    Audit Logs
                  </text>
                  <text x="360" y="505" fill="white" fontSize="12">
                    Explainability
                  </text>
                  <text x="360" y="525" fill="white" fontSize="12">
                    & traceability
                  </text>
                </g>

                {/* Cloud Sync */}
                <g onClick={() => handleNodeClick("cloud-sync")} className="cursor-pointer">
                  <rect
                    x="550"
                    y="450"
                    width="200"
                    height="100"
                    rx="10"
                    fill={selectedNode === "cloud-sync" ? "#1f2a6b" : "#3b82f6"}
                    className="transition-colors duration-200"
                  />
                  <Cloud x="575" y="475" width="24" height="24" stroke="white" />
                  <text x="610" y="485" fill="white" fontSize="14" fontWeight="bold">
                    Cloud Sync
                  </text>
                  <text x="610" y="505" fill="white" fontSize="12">
                    Multi-village
                  </text>
                  <text x="610" y="525" fill="white" fontSize="12">
                    aggregation
                  </text>
                </g>
              </svg>
            </div>
          </CardContent>
        </Card>

        {/* Node Details */}
        {selectedNode && nodeDetails[selectedNode as keyof typeof nodeDetails] && (
          <Card className="border-2 border-ds-indigo/20">
            <CardHeader>
              <CardTitle className="ds-indigo">{nodeDetails[selectedNode as keyof typeof nodeDetails].title}</CardTitle>
              <CardDescription>{nodeDetails[selectedNode as keyof typeof nodeDetails].description}</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {nodeDetails[selectedNode as keyof typeof nodeDetails].details.map((detail, index) => (
                  <li key={index} className="flex items-start space-x-2">
                    <div className="w-2 h-2 bg-ds-saffron rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-gray-700">{detail}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        )}

        {/* System Benefits */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg ds-indigo">Offline-First Design</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">
                Edge gateway ensures continuous operation even with intermittent connectivity, with intelligent queuing
                and sync capabilities.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg ds-indigo">Literacy-Agnostic</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">
                Multi-modal delivery channels adapt to user literacy levels, ensuring no one is left behind in the
                digital transformation.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg ds-indigo">Full Transparency</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">
                Complete audit trails and explainable AI decisions ensure accountability and trust in automated
                governance systems.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
