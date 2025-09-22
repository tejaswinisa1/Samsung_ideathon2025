import householdsData from "@/src/data/mock/households.json"
import alertsData from "@/src/data/mock/alerts.json"
import agentsData from "@/src/data/mock/agents.json"

export type Household = {
  id: string
  name: string
  members: Array<{
    name: string
    age: number
    role: string
  }>
  phone: string
  literate: boolean
  roles: string[]
  subscribedCategories: string[]
  coords: [number, number]
  lastAck: string
}

export type Alert = {
  id: string
  category: string
  title: string
  status: "queued" | "sent" | "pending" | "resolved"
  priority: "high" | "medium" | "low"
  confidence: number
  householdId: string
  createdAt: string
  reasoningId: string
  eta: string
  actions: string[]
}

export type Agent = {
  id: string
  name: string
  status: "Running" | "Paused"
  autonomyPercent: number
  lastActionAt: string
  confidenceScore: number
  description: string
}

// Mock API functions
export const mockApi = {
  households: {
    getAll: (): Household[] => householdsData,
    getById: (id: string): Household | undefined => householdsData.find((h) => h.id === id),
  },

  alerts: {
    getAll: (): Alert[] => alertsData,
    getById: (id: string): Alert | undefined => alertsData.find((a) => a.id === id),
    updateStatus: (id: string, status: Alert["status"]): Alert | undefined => {
      const alert = alertsData.find((a) => a.id === id)
      if (alert) {
        alert.status = status
      }
      return alert
    },
  },

  agents: {
    getAll: (): Agent[] => agentsData,
    getById: (id: string): Agent | undefined => agentsData.find((a) => a.id === id),
    updateAutonomy: (id: string, autonomyPercent: number): Agent | undefined => {
      const agent = agentsData.find((a) => a.id === id)
      if (agent) {
        agent.autonomyPercent = autonomyPercent
      }
      return agent
    },
    toggleStatus: (id: string): Agent | undefined => {
      const agent = agentsData.find((a) => a.id === id)
      if (agent) {
        agent.status = agent.status === "Running" ? "Paused" : "Running"
      }
      return agent
    },
  },
}

// Global state for offline simulation
export const edgeState = {
  isOnline: true,
  lastSync: new Date().toISOString(),
  queuedAlerts: [] as Alert[],
}
