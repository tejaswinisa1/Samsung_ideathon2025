"use client"

import { useState, useCallback } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card"
import { Button } from "./ui/button"
import { Volume2, VolumeX } from "lucide-react"

interface KeypadProps {
  onKeyPress: (key: string) => void
  disabled?: boolean
}

export function KeypadSimulator({ onKeyPress, disabled = false }: KeypadProps) {
  const [audioEnabled, setAudioEnabled] = useState(true)

  const playTone = useCallback(
    (frequency: number) => {
      if (!audioEnabled) return

      try {
        const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)()
        const oscillator = audioContext.createOscillator()
        const gainNode = audioContext.createGain()

        oscillator.connect(gainNode)
        gainNode.connect(audioContext.destination)

        oscillator.frequency.setValueAtTime(frequency, audioContext.currentTime)
        oscillator.type = "sine"

        gainNode.gain.setValueAtTime(0.1, audioContext.currentTime)
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.2)

        oscillator.start(audioContext.currentTime)
        oscillator.stop(audioContext.currentTime + 0.2)
      } catch (error) {
        console.log("Audio not supported")
      }
    },
    [audioEnabled],
  )

  const keyTones: { [key: string]: number } = {
    "1": 697,
    "2": 770,
    "3": 852,
    "4": 697,
    "5": 770,
    "6": 852,
    "7": 697,
    "8": 770,
    "9": 852,
    "*": 941,
    "0": 941,
    "#": 941,
  }

  const handleKeyPress = (key: string) => {
    if (disabled) return

    playTone(keyTones[key] || 800)
    onKeyPress(key)
  }

  const keys = [
    ["1", "2", "3"],
    ["4", "5", "6"],
    ["7", "8", "9"],
    ["*", "0", "#"],
  ]

  return (
    <Card className="w-full max-w-sm mx-auto">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg">Phone Keypad</CardTitle>
          <Button variant="ghost" size="sm" onClick={() => setAudioEnabled(!audioEnabled)}>
            {audioEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-3 gap-3">
          {keys.flat().map((key) => (
            <Button
              key={key}
              variant="outline"
              className="keypad-button bg-transparent"
              onClick={() => handleKeyPress(key)}
              disabled={disabled}
            >
              {key}
            </Button>
          ))}
        </div>
        <div className="mt-4 text-center text-sm text-muted-foreground">
          {disabled ? "Keypad disabled" : "Press keys to simulate DTMF tones"}
        </div>
      </CardContent>
    </Card>
  )
}
