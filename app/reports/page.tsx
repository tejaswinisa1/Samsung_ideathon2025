"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Navigation } from "@/components/navigation"
import { Download, BarChart3, TrendingUp, Users, Droplets, GraduationCap, DollarSign } from "lucide-react"

export default function ReportsPage() {
  const [selectedReport, setSelectedReport] = useState<string | null>(null)

  const reports = [
    {
      id: "water-saved",
      title: "Water Conservation Report",
      description: "Analysis of water savings through smart irrigation alerts",
      icon: Droplets,
      color: "bg-blue-600",
      metrics: {
        totalSaved: "2,450 liters",
        avgPerHousehold: "204 liters",
        costSavings: "₹1,225",
        efficiency: "85%",
      },
      data: [
        { month: "Oct 2023", saved: 1800, households: 12 },
        { month: "Nov 2023", saved: 2100, households: 12 },
        { month: "Dec 2023", saved: 2300, households: 12 },
        { month: "Jan 2024", saved: 2450, households: 12 },
      ],
    },
    {
      id: "income-uplift",
      title: "Income Uplift Estimate",
      description: "Economic impact through market price alerts and crop optimization",
      icon: DollarSign,
      color: "bg-green-600",
      metrics: {
        totalUplift: "₹45,600",
        avgPerFarmer: "₹5,700",
        priceAlerts: "23 sent",
        responseRate: "78%",
      },
      data: [
        { month: "Oct 2023", income: 35000, alerts: 18 },
        { month: "Nov 2023", income: 38500, alerts: 20 },
        { month: "Dec 2023", income: 42100, alerts: 21 },
        { month: "Jan 2024", income: 45600, alerts: 23 },
      ],
    },
    {
      id: "school-attendance",
      title: "School Attendance Improvement",
      description: "Impact of early intervention alerts on student attendance",
      icon: GraduationCap,
      color: "bg-ds-saffron",
      metrics: {
        attendanceRate: "92%",
        improvement: "+15%",
        alertsSent: "8 alerts",
        interventions: "5 successful",
      },
      data: [
        { month: "Oct 2023", attendance: 77, alerts: 12 },
        { month: "Nov 2023", attendance: 83, alerts: 10 },
        { month: "Dec 2023", attendance: 88, alerts: 9 },
        { month: "Jan 2024", attendance: 92, alerts: 8 },
      ],
    },
  ]

  const kpiData = [
    { label: "Total Households", value: "12", change: "+0%", icon: Users },
    { label: "Active Alerts", value: "8", change: "-20%", icon: BarChart3 },
    { label: "Response Rate", value: "85%", change: "+5%", icon: TrendingUp },
    { label: "System Uptime", value: "99.2%", change: "+0.5%", icon: BarChart3 },
  ]

  const exportCSV = (reportId: string) => {
    const report = reports.find((r) => r.id === reportId)
    if (!report) return

    const csvContent = [
      ["Month", "Value", "Additional Metric"],
      ...report.data.map((row) => [row.month, Object.values(row)[1], Object.values(row)[2]]),
    ]
      .map((row) => row.join(","))
      .join("\n")

    const blob = new Blob([csvContent], { type: "text/csv" })
    const url = URL.createObjectURL(blob)
    const link = document.createElement("a")
    link.href = url
    link.download = `${reportId}-report.csv`
    link.click()
    URL.revokeObjectURL(url)
  }

  const exportAllReports = () => {
    alert("Exporting all reports as ZIP file. This would generate a comprehensive report package in a real system.")
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <Navigation />

      <div className="p-6 max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold ds-indigo mb-2">Reports & Analytics</h1>
            <p className="text-gray-600">Track system performance and impact metrics</p>
          </div>

          <div className="flex items-center space-x-4 mt-4 md:mt-0">
            <Button onClick={exportAllReports} className="bg-ds-indigo hover:bg-ds-indigo/90">
              <Download className="w-4 h-4 mr-2" />
              Export All Reports
            </Button>
          </div>
        </div>

        {/* KPI Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          {kpiData.map((kpi, index) => {
            const Icon = kpi.icon
            return (
              <Card key={index}>
                <CardContent className="p-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-ds-indigo rounded-lg flex items-center justify-center">
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">{kpi.label}</p>
                      <div className="flex items-center space-x-2">
                        <p className="text-2xl font-bold ds-indigo">{kpi.value}</p>
                        <span
                          className={`text-xs font-medium ${
                            kpi.change.startsWith("+") ? "text-green-600" : "text-gray-600"
                          }`}
                        >
                          {kpi.change}
                        </span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Pre-baked Reports */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {reports.map((report) => {
            const Icon = report.icon
            return (
              <Card key={report.id} className="border-2 hover:shadow-lg transition-shadow duration-200">
                <CardHeader>
                  <div className="flex items-center space-x-3 mb-2">
                    <div className={`w-10 h-10 ${report.color} rounded-lg flex items-center justify-center`}>
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <CardTitle className="text-lg ds-indigo">{report.title}</CardTitle>
                    </div>
                  </div>
                  <CardDescription>{report.description}</CardDescription>
                </CardHeader>

                <CardContent className="space-y-4">
                  {/* Key Metrics */}
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    {Object.entries(report.metrics).map(([key, value]) => (
                      <div key={key} className="bg-gray-50 p-2 rounded">
                        <p className="text-gray-600 capitalize">{key.replace(/([A-Z])/g, " $1").trim()}</p>
                        <p className="font-semibold text-gray-900">{value}</p>
                      </div>
                    ))}
                  </div>

                  {/* Mini Chart */}
                  <div className="bg-gray-50 p-3 rounded-lg">
                    <h4 className="text-sm font-medium text-gray-700 mb-2">Trend (Last 4 Months)</h4>
                    <div className="space-y-2">
                      {report.data.map((dataPoint, index) => {
                        const maxValue = Math.max(...report.data.map((d) => Object.values(d)[1] as number))
                        const percentage = ((Object.values(dataPoint)[1] as number) / maxValue) * 100
                        return (
                          <div key={index} className="flex items-center space-x-2 text-xs">
                            <span className="w-16 text-gray-600">{dataPoint.month.split(" ")[0]}</span>
                            <div className="flex-1 bg-gray-200 rounded-full h-2">
                              <div
                                className={`h-2 rounded-full ${report.color}`}
                                style={{ width: `${percentage}%` }}
                              ></div>
                            </div>
                            <span className="w-16 text-right font-medium">{Object.values(dataPoint)[1] as number}</span>
                          </div>
                        )
                      })}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex space-x-2">
                    <Button
                      size="sm"
                      onClick={() => setSelectedReport(selectedReport === report.id ? null : report.id)}
                      variant="outline"
                      className="flex-1"
                    >
                      {selectedReport === report.id ? "Hide Details" : "View Details"}
                    </Button>
                    <Button size="sm" onClick={() => exportCSV(report.id)} variant="outline">
                      <Download className="w-4 h-4 mr-1" />
                      CSV
                    </Button>
                  </div>

                  {/* Expanded Details */}
                  {selectedReport === report.id && (
                    <div className="border-t pt-4 space-y-3">
                      <h4 className="font-medium text-gray-900">Detailed Breakdown</h4>
                      <div className="space-y-2">
                        {report.data.map((dataPoint, index) => (
                          <div key={index} className="flex justify-between items-center text-sm p-2 bg-white rounded">
                            <span className="font-medium">{dataPoint.month}</span>
                            <div className="text-right">
                              <p className="font-semibold">{Object.values(dataPoint)[1]}</p>
                              <p className="text-gray-500 text-xs">
                                {Object.keys(dataPoint)[2]}: {Object.values(dataPoint)[2]}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Summary Insights */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle className="ds-indigo">Key Insights</CardTitle>
            <CardDescription>Automated analysis of system performance and impact</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="space-y-2">
                <h4 className="font-medium text-green-600">Positive Trends</h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• School attendance improved by 15% since October</li>
                  <li>• Water conservation efficiency reached 85%</li>
                  <li>• Farmer income increased by ₹10,600 over 4 months</li>
                  <li>• Alert response rate consistently above 75%</li>
                </ul>
              </div>

              <div className="space-y-2">
                <h4 className="font-medium text-yellow-600">Areas for Improvement</h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• IVR response time can be optimized</li>
                  <li>• Some households need literacy support</li>
                  <li>• Edge connectivity stability at 99.2%</li>
                  <li>• Market alert timing could be refined</li>
                </ul>
              </div>

              <div className="space-y-2">
                <h4 className="font-medium ds-indigo">Recommendations</h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Expand to 3 additional villages</li>
                  <li>• Add crop disease monitoring agent</li>
                  <li>• Implement voice-to-text for feedback</li>
                  <li>• Integrate with more government schemes</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
