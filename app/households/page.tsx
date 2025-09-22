"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Navigation } from "@/components/navigation"
import { mockApi, type Household } from "@/lib/mock-api"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import {
  Users,
  Phone,
  MessageSquare,
  Edit,
  Search,
  Filter,
  CheckCircle,
  XCircle,
  User,
  GraduationCap,
  Wheat,
  Heart,
} from "lucide-react"

export default function HouseholdsPage() {
  const [households, setHouseholds] = useState<Household[]>(mockApi.households.getAll())
  const [searchTerm, setSearchTerm] = useState("")
  const [roleFilter, setRoleFilter] = useState("all")
  const [literacyFilter, setLiteracyFilter] = useState("all")
  const [selectedHousehold, setSelectedHousehold] = useState<Household | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const filteredHouseholds = households.filter((household) => {
    const matchesSearch = household.name.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesRole = roleFilter === "all" || household.roles.includes(roleFilter)
    const matchesLiteracy =
      literacyFilter === "all" ||
      (literacyFilter === "literate" && household.literate) ||
      (literacyFilter === "illiterate" && !household.literate)

    return matchesSearch && matchesRole && matchesLiteracy
  })

  const handleHouseholdClick = (household: Household) => {
    setSelectedHousehold(household)
    setIsModalOpen(true)
  }

  const handleVerifyHousehold = (householdId: string) => {
    setHouseholds((prev) => prev.map((h) => (h.id === householdId ? { ...h, verified: true } : h)))
  }

  const simulateIVRCall = (household: Household) => {
    alert(`Simulating IVR call to ${household.name} at ${household.phone}`)
  }

  const sendMockSMS = (household: Household) => {
    alert(`Sending mock SMS to ${household.name} at ${household.phone}`)
  }

  const getRoleIcon = (role: string) => {
    switch (role) {
      case "farmer":
        return <Wheat className="w-4 h-4" />
      case "parent":
        return <User className="w-4 h-4" />
      case "student":
        return <GraduationCap className="w-4 h-4" />
      case "beneficiary":
        return <Heart className="w-4 h-4" />
      default:
        return <User className="w-4 h-4" />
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

  const getPreferredChannel = (household: Household) => {
    if (!household.literate) {
      return "IVR/Voice"
    }
    return "SMS/App"
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <Navigation />

      <div className="p-6 max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold ds-indigo mb-2">Household Management</h1>
            <p className="text-gray-600">Manage household profiles and communication preferences</p>
          </div>

          <div className="flex items-center space-x-4 mt-4 md:mt-0">
            <Badge variant="secondary" className="text-sm">
              {filteredHouseholds.length} households
            </Badge>
          </div>
        </div>

        {/* Filters */}
        <Card className="mb-6">
          <CardContent className="p-4">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <Input
                    placeholder="Search households..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>

              <Select value={roleFilter} onValueChange={setRoleFilter}>
                <SelectTrigger className="w-48">
                  <Filter className="w-4 h-4 mr-2" />
                  <SelectValue placeholder="Filter by role" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Roles</SelectItem>
                  <SelectItem value="farmer">Farmers</SelectItem>
                  <SelectItem value="parent">Parents</SelectItem>
                  <SelectItem value="beneficiary">Beneficiaries</SelectItem>
                </SelectContent>
              </Select>

              <Select value={literacyFilter} onValueChange={setLiteracyFilter}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Filter by literacy" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Literacy Levels</SelectItem>
                  <SelectItem value="literate">Literate</SelectItem>
                  <SelectItem value="illiterate">Illiterate</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Households Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredHouseholds.map((household) => (
            <Card
              key={household.id}
              className="cursor-pointer hover:shadow-lg transition-shadow duration-200 border-2 hover:border-ds-indigo/20"
              onClick={() => handleHouseholdClick(household)}
            >
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CardTitle className="text-lg ds-indigo mb-1">{household.name}</CardTitle>
                    <CardDescription className="flex items-center space-x-2">
                      <Phone className="w-4 h-4" />
                      <span>{household.phone}</span>
                    </CardDescription>
                  </div>
                  <div className="flex items-center space-x-1">
                    {household.literate ? (
                      <CheckCircle className="w-5 h-5 text-green-600" title="Literate" />
                    ) : (
                      <XCircle className="w-5 h-5 text-red-600" title="Illiterate" />
                    )}
                  </div>
                </div>
              </CardHeader>

              <CardContent className="space-y-4">
                {/* Family Members */}
                <div>
                  <h4 className="text-sm font-medium text-gray-700 mb-2">
                    Family Members ({household.members.length})
                  </h4>
                  <div className="space-y-1">
                    {household.members.slice(0, 3).map((member, index) => (
                      <div key={index} className="flex items-center space-x-2 text-sm text-gray-600">
                        {getRoleIcon(member.role)}
                        <span>
                          {member.name} ({member.age}y, {member.role})
                        </span>
                      </div>
                    ))}
                    {household.members.length > 3 && (
                      <p className="text-sm text-gray-500">+{household.members.length - 3} more</p>
                    )}
                  </div>
                </div>

                {/* Roles */}
                <div>
                  <h4 className="text-sm font-medium text-gray-700 mb-2">Roles</h4>
                  <div className="flex flex-wrap gap-1">
                    {household.roles.map((role) => (
                      <Badge key={role} variant="secondary" className="text-xs">
                        {role}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Subscribed Categories */}
                <div>
                  <h4 className="text-sm font-medium text-gray-700 mb-2">Subscriptions</h4>
                  <div className="flex flex-wrap gap-1">
                    {household.subscribedCategories.slice(0, 3).map((category) => (
                      <Badge key={category} className={`text-xs ${getCategoryColor(category)}`}>
                        {category}
                      </Badge>
                    ))}
                    {household.subscribedCategories.length > 3 && (
                      <Badge variant="outline" className="text-xs">
                        +{household.subscribedCategories.length - 3}
                      </Badge>
                    )}
                  </div>
                </div>

                {/* Preferred Channel */}
                <div>
                  <h4 className="text-sm font-medium text-gray-700 mb-1">Preferred Channel</h4>
                  <p className="text-sm text-gray-600">{getPreferredChannel(household)}</p>
                </div>

                {/* Last Acknowledgment */}
                <div>
                  <h4 className="text-sm font-medium text-gray-700 mb-1">Last Response</h4>
                  <p className="text-sm text-gray-600">{new Date(household.lastAck).toLocaleDateString()}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Household Detail Modal */}
        <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
          <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
            {selectedHousehold && (
              <>
                <DialogHeader>
                  <DialogTitle className="flex items-center space-x-3">
                    <Users className="w-6 h-6 ds-indigo" />
                    <span className="ds-indigo">{selectedHousehold.name}</span>
                    {selectedHousehold.literate ? (
                      <CheckCircle className="w-5 h-5 text-green-600" />
                    ) : (
                      <XCircle className="w-5 h-5 text-red-600" />
                    )}
                  </DialogTitle>
                  <DialogDescription>Detailed household information and communication options</DialogDescription>
                </DialogHeader>

                <div className="space-y-6">
                  {/* Contact Information */}
                  <div>
                    <h3 className="text-lg font-semibold mb-3 ds-indigo">Contact Information</h3>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="font-medium text-gray-700">Phone:</span>
                        <p className="text-gray-600">{selectedHousehold.phone}</p>
                      </div>
                      <div>
                        <span className="font-medium text-gray-700">Literacy:</span>
                        <p className={selectedHousehold.literate ? "text-green-600" : "text-red-600"}>
                          {selectedHousehold.literate ? "Literate" : "Illiterate"}
                        </p>
                      </div>
                      <div>
                        <span className="font-medium text-gray-700">Preferred Channel:</span>
                        <p className="text-gray-600">{getPreferredChannel(selectedHousehold)}</p>
                      </div>
                      <div>
                        <span className="font-medium text-gray-700">Last Response:</span>
                        <p className="text-gray-600">{new Date(selectedHousehold.lastAck).toLocaleString()}</p>
                      </div>
                    </div>
                  </div>

                  {/* Family Members */}
                  <div>
                    <h3 className="text-lg font-semibold mb-3 ds-indigo">Family Members</h3>
                    <div className="space-y-2">
                      {selectedHousehold.members.map((member, index) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                          <div className="flex items-center space-x-3">
                            {getRoleIcon(member.role)}
                            <div>
                              <p className="font-medium text-gray-900">{member.name}</p>
                              <p className="text-sm text-gray-600">
                                {member.age} years old • {member.role}
                              </p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Roles and Subscriptions */}
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <h3 className="text-lg font-semibold mb-3 ds-indigo">Household Roles</h3>
                      <div className="flex flex-wrap gap-2">
                        {selectedHousehold.roles.map((role) => (
                          <Badge key={role} variant="secondary">
                            {role}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold mb-3 ds-indigo">Subscribed Categories</h3>
                      <div className="flex flex-wrap gap-2">
                        {selectedHousehold.subscribedCategories.map((category) => (
                          <Badge key={category} className={getCategoryColor(category)}>
                            {category}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Action History Placeholder */}
                  <div>
                    <h3 className="text-lg font-semibold mb-3 ds-indigo">Recent Activity</h3>
                    <div className="space-y-2">
                      <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                        <p className="text-sm text-green-800">
                          <strong>Jan 15, 2024:</strong> Acknowledged irrigation alert
                        </p>
                      </div>
                      <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                        <p className="text-sm text-blue-800">
                          <strong>Jan 12, 2024:</strong> Received scholarship notification
                        </p>
                      </div>
                      <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                        <p className="text-sm text-yellow-800">
                          <strong>Jan 10, 2024:</strong> Missed IVR call - retry scheduled
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-wrap gap-3 pt-4 border-t">
                    <Button
                      onClick={() => simulateIVRCall(selectedHousehold)}
                      className="bg-ds-indigo hover:bg-ds-indigo/90"
                    >
                      <Phone className="w-4 h-4 mr-2" />
                      Simulate IVR Call
                    </Button>
                    <Button onClick={() => sendMockSMS(selectedHousehold)} variant="outline">
                      <MessageSquare className="w-4 h-4 mr-2" />
                      Send Mock SMS
                    </Button>
                    <Button
                      onClick={() => handleVerifyHousehold(selectedHousehold.id)}
                      variant="outline"
                      className="border-ds-green text-ds-green hover:bg-ds-green hover:text-white"
                    >
                      <CheckCircle className="w-4 h-4 mr-2" />
                      Mark Verified
                    </Button>
                    <Button variant="outline">
                      <Edit className="w-4 h-4 mr-2" />
                      Edit Profile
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
