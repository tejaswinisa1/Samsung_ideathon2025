"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"
import { Slider } from "@/components/ui/slider"
import { Navigation } from "@/components/navigation"
import { Badge } from "@/components/ui/badge"
import { Settings, Languages, Wifi, MessageSquare, RefreshCw, Trash2 } from "lucide-react"

export default function SettingsPage() {
  const [selectedLanguage, setSelectedLanguage] = useState("english")
  const [edgeOffline, setEdgeOffline] = useState(false)
  const [syncInterval, setSyncInterval] = useState([300]) // 5 minutes
  const [parallelIVRLines, setParallelIVRLines] = useState([3])
  const [queueMaxSize, setQueueMaxSize] = useState([100])
  const [retryInterval, setRetryInterval] = useState([60]) // 1 minute

  const languages = [
    { id: "english", name: "English", native: "English", enabled: true },
    { id: "hindi", name: "Hindi", native: "हिन्दी", enabled: true },
    { id: "kannada", name: "Kannada", native: "ಕನ್ನಡ", enabled: false },
    { id: "telugu", name: "Telugu", native: "తెలుగు", enabled: false },
  ]

  const handleLanguageToggle = (languageId: string) => {
    // In a real app, this would update the language settings
    alert(`${languageId} language ${languages.find((l) => l.id === languageId)?.enabled ? "disabled" : "enabled"}`)
  }

  const handleFlushQueue = () => {
    alert("Alert queue flushed. All pending alerts have been cleared.")
  }

  const handleSyncNow = () => {
    alert("Manual sync initiated. All queued data is being synchronized with the cloud.")
  }

  const formatTime = (seconds: number) => {
    if (seconds < 60) return `${seconds}s`
    if (seconds < 3600) return `${Math.floor(seconds / 60)}m`
    return `${Math.floor(seconds / 3600)}h ${Math.floor((seconds % 3600) / 60)}m`
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <Navigation />

      <div className="p-6 max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold ds-indigo mb-2">System Settings</h1>
          <p className="text-gray-600">Configure language, edge device, and communication settings</p>
        </div>

        <div className="space-y-6">
          {/* Language Settings */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Languages className="w-5 h-5" />
                <span>Language Configuration</span>
              </CardTitle>
              <CardDescription>Manage supported languages for UI and IVR voice selection</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm font-medium text-gray-700 mb-3 block">Primary Language</label>
                <div className="grid grid-cols-2 gap-3">
                  {languages
                    .filter((lang) => lang.enabled)
                    .map((language) => (
                      <Button
                        key={language.id}
                        variant={selectedLanguage === language.id ? "default" : "outline"}
                        onClick={() => setSelectedLanguage(language.id)}
                        className={
                          selectedLanguage === language.id
                            ? "bg-ds-indigo hover:bg-ds-indigo/90"
                            : "border-ds-indigo ds-indigo bg-transparent"
                        }
                      >
                        {language.name} ({language.native})
                      </Button>
                    ))}
                </div>
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700 mb-3 block">Available Languages</label>
                <div className="space-y-3">
                  {languages.map((language) => (
                    <div key={language.id} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div>
                          <p className="font-medium text-gray-900">{language.name}</p>
                          <p className="text-sm text-gray-600">{language.native}</p>
                        </div>
                        {language.enabled && (
                          <Badge variant="secondary" className="bg-green-100 text-green-800">
                            Active
                          </Badge>
                        )}
                      </div>
                      <Switch
                        checked={language.enabled}
                        onCheckedChange={() => handleLanguageToggle(language.id)}
                        className="data-[state=checked]:bg-ds-indigo"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Edge Device Settings */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Wifi className="w-5 h-5" />
                <span>Edge Device Controls</span>
              </CardTitle>
              <CardDescription>Configure local edge gateway behavior and sync settings</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between p-4 border rounded-lg">
                <div>
                  <h4 className="font-medium text-gray-900">Edge Gateway Status</h4>
                  <p className="text-sm text-gray-600">Simulate edge device being offline for testing queue behavior</p>
                </div>
                <div className="flex items-center space-x-3">
                  <Badge
                    variant={edgeOffline ? "destructive" : "default"}
                    className={edgeOffline ? "" : "bg-green-600"}
                  >
                    {edgeOffline ? "Offline" : "Online"}
                  </Badge>
                  <Switch
                    checked={!edgeOffline}
                    onCheckedChange={(checked) => setEdgeOffline(!checked)}
                    className="data-[state=checked]:bg-ds-indigo"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-sm font-medium text-gray-700">Sync Interval</label>
                  <span className="text-sm font-medium ds-indigo">{formatTime(syncInterval[0])}</span>
                </div>
                <Slider
                  value={syncInterval}
                  onValueChange={setSyncInterval}
                  max={3600}
                  min={30}
                  step={30}
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-gray-500 mt-1">
                  <span>30s</span>
                  <span>1 hour</span>
                </div>
              </div>

              <div className="flex space-x-3">
                <Button onClick={handleSyncNow} className="bg-ds-indigo hover:bg-ds-indigo/90">
                  <RefreshCw className="w-4 h-4 mr-2" />
                  Sync Now
                </Button>
                <Button
                  onClick={handleFlushQueue}
                  variant="outline"
                  className="text-red-600 border-red-600 bg-transparent"
                >
                  <Trash2 className="w-4 h-4 mr-2" />
                  Flush Queue
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Communication Settings */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <MessageSquare className="w-5 h-5" />
                <span>SMS/IVR Delivery Configuration</span>
              </CardTitle>
              <CardDescription>Configure delivery timing and capacity settings</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-sm font-medium text-gray-700">Parallel IVR Lines</label>
                  <span className="text-sm font-medium ds-indigo">{parallelIVRLines[0]} lines</span>
                </div>
                <Slider
                  value={parallelIVRLines}
                  onValueChange={setParallelIVRLines}
                  max={10}
                  min={1}
                  step={1}
                  className="w-full"
                />
                <p className="text-xs text-gray-500 mt-1">Number of simultaneous IVR calls that can be made</p>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-sm font-medium text-gray-700">Queue Max Size</label>
                  <span className="text-sm font-medium ds-indigo">{queueMaxSize[0]} alerts</span>
                </div>
                <Slider
                  value={queueMaxSize}
                  onValueChange={setQueueMaxSize}
                  max={500}
                  min={50}
                  step={25}
                  className="w-full"
                />
                <p className="text-xs text-gray-500 mt-1">Maximum number of alerts that can be queued</p>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-sm font-medium text-gray-700">Retry Interval</label>
                  <span className="text-sm font-medium ds-indigo">{formatTime(retryInterval[0])}</span>
                </div>
                <Slider
                  value={retryInterval}
                  onValueChange={setRetryInterval}
                  max={600}
                  min={30}
                  step={30}
                  className="w-full"
                />
                <p className="text-xs text-gray-500 mt-1">Time between retry attempts for failed deliveries</p>
              </div>

              {/* Delivery Timing Expectations */}
              <div className="bg-blue-50 p-4 rounded-lg">
                <h4 className="font-medium text-blue-900 mb-2">Expected Delivery Times</h4>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="font-medium text-blue-800">Normal Operation:</p>
                    <ul className="text-blue-700 space-y-1">
                      <li>• SMS: 5-30 seconds</li>
                      <li>• IVR: 30-60 seconds</li>
                    </ul>
                  </div>
                  <div>
                    <p className="font-medium text-blue-800">Offline Queuing:</p>
                    <ul className="text-blue-700 space-y-1">
                      <li>• Delay: 15-30 minutes</li>
                      <li>• Auto-retry with backoff</li>
                    </ul>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* System Status */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Settings className="w-5 h-5" />
                <span>System Status</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                <div>
                  <p className="font-medium text-gray-700">Edge Status</p>
                  <p className={edgeOffline ? "text-red-600" : "text-green-600"}>
                    {edgeOffline ? "Offline" : "Online"}
                  </p>
                </div>
                <div>
                  <p className="font-medium text-gray-700">Queue Size</p>
                  <p className="text-gray-600">{edgeOffline ? "12" : "0"} alerts</p>
                </div>
                <div>
                  <p className="font-medium text-gray-700">Active Language</p>
                  <p className="text-gray-600">{languages.find((l) => l.id === selectedLanguage)?.name}</p>
                </div>
                <div>
                  <p className="font-medium text-gray-700">Last Sync</p>
                  <p className="text-gray-600">{new Date().toLocaleTimeString()}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
