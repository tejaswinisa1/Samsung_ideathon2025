"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Navigation } from "@/components/navigation"
import { mockApi, type Household } from "@/lib/mock-api"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Phone, Play, Volume2, VolumeX, Languages, User, Clock, CheckCircle, XCircle, RotateCcw } from "lucide-react"

interface IVRTemplate {
  id: string
  category: string
  title: string
  message: string
  options: Array<{
    key: string
    text: string
    action: string
  }>
}

interface IVRLog {
  id: string
  timestamp: string
  household: string
  template: string
  status: "completed" | "failed" | "timeout"
  dtmf: string
  transcript: string
}

export default function IVRPage() {
  const [households] = useState<Household[]>(mockApi.households.getAll())
  const [selectedHousehold, setSelectedHousehold] = useState<string>("")
  const [selectedTemplate, setSelectedTemplate] = useState<string>("")
  const [selectedLanguage, setSelectedLanguage] = useState<string>("english")
  const [customMessage, setCustomMessage] = useState<string>("")
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [currentStep, setCurrentStep] = useState<"idle" | "calling" | "playing" | "waiting" | "completed">("idle")
  const [dtmfInput, setDtmfInput] = useState<string>("")
  const [ivrLogs, setIvrLogs] = useState<IVRLog[]>([])
  const [speechSupported, setSpeechSupported] = useState(false)

  const ivrTemplates: IVRTemplate[] = [
    {
      id: "education-absence",
      category: "EDUCATION",
      title: "Student Absence Alert",
      message:
        "EDUCATION ALERT: Your child [NAME] missed school 3 days. Press 1 to talk to the school, press 2 to hear scholarship options.",
      options: [
        { key: "1", text: "Talk to school", action: "connect_school" },
        { key: "2", text: "Scholarship options", action: "play_scholarships" },
        { key: "9", text: "Repeat message", action: "repeat" },
      ],
    },
    {
      id: "agri-irrigation",
      category: "AGRI",
      title: "Irrigation Alert",
      message: "FARM ALERT: Soil moisture low. Press 1 to start irrigation today, 2 to delay.",
      options: [
        { key: "1", text: "Start irrigation", action: "start_irrigation" },
        { key: "2", text: "Delay irrigation", action: "delay_irrigation" },
        { key: "9", text: "Repeat message", action: "repeat" },
      ],
    },
    {
      id: "welfare-scheme",
      category: "WELFARE",
      title: "Welfare Scheme Notification",
      message:
        "WELFARE ALERT: New government scheme available for your family. Press 1 to apply, press 2 for more information.",
      options: [
        { key: "1", text: "Apply now", action: "start_application" },
        { key: "2", text: "More information", action: "play_details" },
        { key: "9", text: "Repeat message", action: "repeat" },
      ],
    },
    {
      id: "water-maintenance",
      category: "WATER",
      title: "Water Pump Alert",
      message:
        "WATER ALERT: Pump maintenance required. Press 1 to schedule technician, press 2 to report working condition.",
      options: [
        { key: "1", text: "Schedule technician", action: "schedule_maintenance" },
        { key: "2", text: "Report working", action: "mark_working" },
        { key: "9", text: "Repeat message", action: "repeat" },
      ],
    },
  ]

  useEffect(() => {
    // Check if speech synthesis is supported
    setSpeechSupported("speechSynthesis" in window)
  }, [])

  const selectedHouseholdData = households.find((h) => h.id === selectedHousehold)
  const selectedTemplateData = ivrTemplates.find((t) => t.id === selectedTemplate)

  const playTTS = (text: string, lang = "en-US") => {
    if (!speechSupported || isMuted) return

    const utterance = new SpeechSynthesisUtterance(text)
    utterance.lang = lang === "hindi" ? "hi-IN" : "en-US"
    utterance.rate = 0.8
    utterance.pitch = 1.0

    utterance.onstart = () => setIsPlaying(true)
    utterance.onend = () => setIsPlaying(false)
    utterance.onerror = () => setIsPlaying(false)

    speechSynthesis.speak(utterance)
  }

  const stopTTS = () => {
    speechSynthesis.cancel()
    setIsPlaying(false)
  }

  const handleDTMFPress = (key: string) => {
    setDtmfInput((prev) => prev + key)

    // Play DTMF tone sound (simulated)
    if (!isMuted) {
      const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)()
      const oscillator = audioContext.createOscillator()
      const gainNode = audioContext.createGain()

      oscillator.connect(gainNode)
      gainNode.connect(audioContext.destination)

      oscillator.frequency.value = 697 + Number.parseInt(key) * 50 // Simplified DTMF frequency
      oscillator.type = "sine"
      gainNode.gain.value = 0.1

      oscillator.start()
      oscillator.stop(audioContext.currentTime + 0.1)
    }
  }

  const runIVRFlow = async () => {
    if (!selectedHouseholdData || !selectedTemplateData) return

    setCurrentStep("calling")
    setDtmfInput("")

    // Simulate dialing
    await new Promise((resolve) => setTimeout(resolve, 2000))

    setCurrentStep("playing")

    // Replace [NAME] placeholder with actual child name if available
    let message = selectedTemplateData.message
    if (selectedHouseholdData.members.length > 0) {
      const child = selectedHouseholdData.members.find((m) => m.role === "student")
      if (child) {
        message = message.replace("[NAME]", child.name)
      }
    }

    // Play the message
    playTTS(message, selectedLanguage)

    setCurrentStep("waiting")
  }

  const runCustomIVR = async () => {
    if (!selectedHouseholdData || !customMessage.trim()) return

    setCurrentStep("calling")
    setDtmfInput("")

    await new Promise((resolve) => setTimeout(resolve, 2000))

    setCurrentStep("playing")
    playTTS(customMessage, selectedLanguage)
    setCurrentStep("waiting")
  }

  const processResponse = () => {
    if (!selectedHouseholdData || !selectedTemplateData || !dtmfInput) return

    const option = selectedTemplateData.options.find((opt) => opt.key === dtmfInput)
    const status = option ? "completed" : "failed"
    const transcript = option ? `User pressed ${dtmfInput} - ${option.text}` : `Invalid input: ${dtmfInput}`

    const log: IVRLog = {
      id: `log_${Date.now()}`,
      timestamp: new Date().toISOString(),
      household: selectedHouseholdData.name,
      template: selectedTemplateData.title,
      status,
      dtmf: dtmfInput,
      transcript,
    }

    setIvrLogs((prev) => [log, ...prev])
    setCurrentStep("completed")

    // Auto-reset after 3 seconds
    setTimeout(() => {
      setCurrentStep("idle")
      setDtmfInput("")
    }, 3000)
  }

  const resetIVR = () => {
    stopTTS()
    setCurrentStep("idle")
    setDtmfInput("")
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
      default:
        return "bg-gray-500 text-white"
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "text-green-600"
      case "failed":
        return "text-red-600"
      case "timeout":
        return "text-yellow-600"
      default:
        return "text-gray-600"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="w-4 h-4 text-green-600" />
      case "failed":
        return <XCircle className="w-4 h-4 text-red-600" />
      case "timeout":
        return <Clock className="w-4 h-4 text-yellow-600" />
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
            <h1 className="text-3xl font-bold ds-indigo mb-2">IVR Simulator</h1>
            <p className="text-gray-600">Test voice-based interactions with households</p>
          </div>

          <div className="flex items-center space-x-4 mt-4 md:mt-0">
            <Badge variant="secondary" className="flex items-center space-x-1">
              <Languages className="w-4 h-4" />
              <span>{selectedLanguage === "hindi" ? "Hindi" : "English"}</span>
            </Badge>
            {speechSupported ? (
              <Badge variant="default" className="bg-green-600">
                <Volume2 className="w-4 h-4 mr-1" />
                TTS Ready
              </Badge>
            ) : (
              <Badge variant="destructive">
                <VolumeX className="w-4 h-4 mr-1" />
                TTS Not Supported
              </Badge>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* IVR Configuration */}
          <div className="lg:col-span-2 space-y-6">
            {/* Setup */}
            <Card>
              <CardHeader>
                <CardTitle>IVR Setup</CardTitle>
                <CardDescription>Configure the IVR call parameters</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-2 block">Select Household</label>
                    <Select value={selectedHousehold} onValueChange={setSelectedHousehold}>
                      <SelectTrigger>
                        <SelectValue placeholder="Choose household" />
                      </SelectTrigger>
                      <SelectContent>
                        {households.map((household) => (
                          <SelectItem key={household.id} value={household.id}>
                            <div className="flex items-center space-x-2">
                              <User className="w-4 h-4" />
                              <span>{household.name}</span>
                              {!household.literate && (
                                <Badge variant="outline" className="text-xs">
                                  Voice Only
                                </Badge>
                              )}
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-2 block">Language</label>
                    <Select value={selectedLanguage} onValueChange={setSelectedLanguage}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="english">English</SelectItem>
                        <SelectItem value="hindi">Hindi (Simulated)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-700 mb-2 block">IVR Template</label>
                  <Select value={selectedTemplate} onValueChange={setSelectedTemplate}>
                    <SelectTrigger>
                      <SelectValue placeholder="Choose template" />
                    </SelectTrigger>
                    <SelectContent>
                      {ivrTemplates.map((template) => (
                        <SelectItem key={template.id} value={template.id}>
                          <div className="flex items-center space-x-2">
                            <Badge className={`text-xs ${getCategoryColor(template.category)}`}>
                              {template.category}
                            </Badge>
                            <span>{template.title}</span>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {selectedTemplateData && (
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <h4 className="font-medium text-gray-900 mb-2">Message Preview:</h4>
                    <p className="text-sm text-gray-700 mb-3">{selectedTemplateData.message}</p>
                    <div className="space-y-1">
                      <h5 className="text-sm font-medium text-gray-700">Options:</h5>
                      {selectedTemplateData.options.map((option) => (
                        <p key={option.key} className="text-sm text-gray-600">
                          Press {option.key}: {option.text}
                        </p>
                      ))}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Custom Message */}
            <Card>
              <CardHeader>
                <CardTitle>Custom Message</CardTitle>
                <CardDescription>Or create a custom IVR message</CardDescription>
              </CardHeader>
              <CardContent>
                <Textarea
                  placeholder="Enter custom IVR message..."
                  value={customMessage}
                  onChange={(e) => setCustomMessage(e.target.value)}
                  rows={3}
                  className="mb-4"
                />
                <Button
                  onClick={runCustomIVR}
                  disabled={!selectedHouseholdData || !customMessage.trim() || currentStep !== "idle"}
                  className="bg-ds-saffron hover:bg-ds-saffron/90"
                >
                  <Phone className="w-4 h-4 mr-2" />
                  Run Custom IVR
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* IVR Simulator */}
          <div className="space-y-6">
            {/* Call Status */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Phone className="w-5 h-5" />
                  <span>Call Status</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="text-center">
                    <div
                      className={`w-16 h-16 mx-auto rounded-full flex items-center justify-center mb-3 ${
                        currentStep === "idle"
                          ? "bg-gray-200"
                          : currentStep === "calling"
                            ? "bg-yellow-200"
                            : currentStep === "playing"
                              ? "bg-blue-200"
                              : currentStep === "waiting"
                                ? "bg-ds-saffron/20"
                                : "bg-green-200"
                      }`}
                    >
                      {currentStep === "calling" && <Phone className="w-8 h-8 text-yellow-600 animate-pulse" />}
                      {currentStep === "playing" && <Volume2 className="w-8 h-8 text-blue-600" />}
                      {currentStep === "waiting" && <Clock className="w-8 h-8 ds-saffron animate-pulse" />}
                      {currentStep === "completed" && <CheckCircle className="w-8 h-8 text-green-600" />}
                      {currentStep === "idle" && <Phone className="w-8 h-8 text-gray-400" />}
                    </div>
                    <p className="font-medium text-gray-900 capitalize">{currentStep}</p>
                    {selectedHouseholdData && currentStep !== "idle" && (
                      <p className="text-sm text-gray-600">Calling {selectedHouseholdData.name}</p>
                    )}
                  </div>

                  <div className="flex justify-center space-x-2">
                    <Button
                      onClick={runIVRFlow}
                      disabled={!selectedHouseholdData || !selectedTemplateData || currentStep !== "idle"}
                      className="bg-ds-indigo hover:bg-ds-indigo/90"
                    >
                      <Play className="w-4 h-4 mr-2" />
                      Start Call
                    </Button>
                    <Button onClick={resetIVR} disabled={currentStep === "idle"} variant="outline">
                      <RotateCcw className="w-4 h-4 mr-2" />
                      Reset
                    </Button>
                    <Button onClick={() => setIsMuted(!isMuted)} variant="outline" size="icon">
                      {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* DTMF Keypad */}
            <Card>
              <CardHeader>
                <CardTitle>DTMF Keypad</CardTitle>
                <CardDescription>Simulate keypad responses</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="text-center">
                    <div className="bg-gray-100 p-3 rounded-lg mb-4">
                      <p className="text-sm text-gray-600 mb-1">Input:</p>
                      <p className="text-xl font-mono font-bold text-gray-900">{dtmfInput || "___"}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    {["1", "2", "3", "4", "5", "6", "7", "8", "9", "*", "0", "#"].map((key) => (
                      <Button
                        key={key}
                        onClick={() => handleDTMFPress(key)}
                        disabled={currentStep !== "waiting"}
                        variant="outline"
                        className="h-12 text-lg font-bold"
                      >
                        {key}
                      </Button>
                    ))}
                  </div>

                  <div className="flex space-x-2">
                    <Button
                      onClick={processResponse}
                      disabled={currentStep !== "waiting" || !dtmfInput}
                      className="flex-1 bg-ds-green hover:bg-ds-green/90"
                    >
                      <CheckCircle className="w-4 h-4 mr-2" />
                      Submit Response
                    </Button>
                    <Button onClick={() => setDtmfInput("")} disabled={currentStep !== "waiting"} variant="outline">
                      Clear
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* IVR Logs */}
        <Card className="mt-6">
          <CardHeader>
            <CardTitle>IVR Call Logs</CardTitle>
            <CardDescription>History of IVR interactions and responses</CardDescription>
          </CardHeader>
          <CardContent>
            {ivrLogs.length === 0 ? (
              <p className="text-gray-500 text-center py-8">No IVR calls logged yet</p>
            ) : (
              <div className="space-y-3">
                {ivrLogs.map((log) => (
                  <div key={log.id} className="border rounded-lg p-4">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h4 className="font-medium text-gray-900">{log.household}</h4>
                        <p className="text-sm text-gray-600">{log.template}</p>
                      </div>
                      <div className="flex items-center space-x-2">
                        {getStatusIcon(log.status)}
                        <span className={`text-sm font-medium ${getStatusColor(log.status)}`}>{log.status}</span>
                      </div>
                    </div>
                    <div className="text-sm text-gray-600 space-y-1">
                      <p>
                        <strong>DTMF:</strong> {log.dtmf}
                      </p>
                      <p>
                        <strong>Response:</strong> {log.transcript}
                      </p>
                      <p>
                        <strong>Time:</strong> {new Date(log.timestamp).toLocaleString()}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
