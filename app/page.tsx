"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Navigation } from "@/components/navigation"
import { IndiaMap } from "@/components/india-map"
import { useLanguage } from "@/components/language-provider"
import Link from "next/link"
import { Download, Smartphone, Wifi, Users, GraduationCap, Wheat, Droplets, Sparkles, Shield, Zap } from "lucide-react"

export default function HomePage() {
  const { t } = useLanguage()

  const features = [
    {
      icon: Wheat,
      title: t("features.farming"),
      description: "AI-powered crop monitoring, soil analysis, and irrigation management for optimal yields.",
      color: "bg-gradient-to-br from-orange-500 via-orange-600 to-red-500",
      glowColor: "glass-card-saffron",
    },
    {
      icon: GraduationCap,
      title: t("features.education"),
      description:
        "Track student attendance, identify dropout risks, and connect families to scholarship opportunities.",
      color: "bg-gradient-to-br from-green-600 via-green-700 to-emerald-600",
      glowColor: "glass-card-green",
    },
    {
      icon: Users,
      title: t("features.welfare"),
      description: "Streamline access to government schemes and benefits with automated eligibility checks.",
      color: "bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-600",
      glowColor: "glass-card-blue",
    },
    {
      icon: Droplets,
      title: "Water & Power",
      description: "Monitor water distribution, pump maintenance, and power grid notifications.",
      color: "bg-gradient-to-br from-cyan-500 via-blue-600 to-blue-700",
      glowColor: "glass-card-blue",
    },
    {
      icon: Wifi,
      title: t("features.edge"),
      description: "Works offline with local edge gateway, syncing when connectivity is restored.",
      color: "bg-gradient-to-br from-purple-600 via-indigo-600 to-blue-700",
      glowColor: "glass-card",
    },
  ]

  const handleDownloadOnePager = () => {
    // Mock PDF download
    const link = document.createElement("a")
    link.href = "/placeholder.pdf"
    link.download = "digital-sarpanch-overview.pdf"
    link.click()
  }

  return (
    <div className="min-h-screen vibrant-indian-bg relative overflow-hidden">
      <div className="floating-elements">
        <div className="absolute top-20 right-20 w-64 h-64 bg-gradient-to-br from-orange-400/40 to-red-500/30 rounded-full blur-3xl animate-pulse"></div>
        <div
          className="absolute bottom-32 left-20 w-80 h-80 bg-gradient-to-br from-green-400/40 to-emerald-600/30 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "2s" }}
        ></div>
        <div
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-br from-blue-400/30 to-indigo-500/20 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "4s" }}
        ></div>
      </div>

      <Navigation />

      <section className="px-4 py-12 md:py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-orange-600/20 via-transparent to-green-600/20"></div>
        <div className="max-w-6xl mx-auto text-center relative z-10">
          <div className="mb-8">
            <div className="inline-flex items-center space-x-6 mb-8">
              <div className="w-20 h-20 md:w-24 md:h-24 bg-gradient-to-br from-orange-500 via-red-500 to-orange-600 rounded-3xl flex items-center justify-center shadow-2xl pulse-saffron relative overflow-hidden border-4 border-white/30">
                <div className="absolute inset-0 bg-gradient-to-br from-white/30 to-transparent"></div>
                <span className="text-white font-bold text-3xl md:text-4xl drop-shadow-lg relative z-10">DS</span>
              </div>
              <h1 className="text-5xl md:text-8xl font-bold text-white drop-shadow-2xl text-balance">
                Digital Sarpanch
              </h1>
            </div>
            <p className="text-2xl md:text-4xl text-white/95 mb-8 text-balance font-bold drop-shadow-lg">
              {t("hero.subtitle")}
            </p>
            <p className="text-xl md:text-2xl text-white/90 max-w-4xl mx-auto mb-12 text-pretty leading-relaxed drop-shadow-md font-medium">
              {t("hero.title")}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-8 justify-center mb-20">
            <Button
              size="lg"
              className="btn-super-vibrant px-12 md:px-16 py-6 text-xl font-bold rounded-3xl transform transition-all duration-300"
              asChild
            >
              <Link href="/dashboard">
                <Sparkles className="w-6 h-6 mr-3" />
                {t("hero.cta")}
              </Link>
            </Button>
            <Button
              size="lg"
              className="btn-green-vibrant px-12 md:px-16 py-6 text-xl font-bold rounded-3xl transform transition-all duration-300"
              onClick={handleDownloadOnePager}
            >
              <Download className="w-6 h-6 mr-3" />
              Download Overview
            </Button>
          </div>
        </div>
      </section>

      <section className="px-4 py-16 md:py-24 section-tricolor relative">
        <div className="absolute inset-0 pattern-grid opacity-30"></div>
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-bold mb-8 text-white drop-shadow-2xl">
              Comprehensive Village Solutions
            </h2>
            <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto leading-relaxed drop-shadow-lg font-medium">
              Empowering rural communities with AI-driven insights and automated assistance across all aspects of
              village life.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <Card
                  key={index}
                  className={`border-0 hover:shadow-2xl transition-all duration-500 card-lift glass-card-vibrant rounded-3xl overflow-hidden backdrop-blur-sm`}
                >
                  <CardHeader className="pb-4">
                    <div
                      className={`w-20 h-20 ${feature.color} rounded-3xl flex items-center justify-center mb-6 shadow-2xl relative overflow-hidden border-2 border-white/30`}
                    >
                      <div className="absolute inset-0 bg-gradient-to-br from-white/30 to-transparent"></div>
                      <Icon className="w-10 h-10 text-white drop-shadow-sm relative z-10" />
                    </div>
                    <CardTitle className="text-2xl md:text-3xl text-white font-bold drop-shadow-md">
                      {feature.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-white/90 leading-relaxed text-lg md:text-xl font-medium drop-shadow-sm">
                      {feature.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      <section className="px-4 py-16 md:py-24 section-green relative">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-10 right-10 w-40 h-40 bg-gradient-to-br from-orange-400/30 to-red-500/20 rounded-full blur-2xl"></div>
          <div className="absolute bottom-10 left-10 w-48 h-48 bg-gradient-to-br from-blue-400/30 to-indigo-500/20 rounded-full blur-2xl"></div>
        </div>
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-bold mb-8 text-white drop-shadow-2xl">Connected Villages</h2>
            <p className="text-xl md:text-2xl text-white/90 leading-relaxed drop-shadow-lg font-medium">
              Real-time monitoring and assistance across rural communities
            </p>
          </div>

          <div className="glass-card-vibrant rounded-3xl p-8 md:p-12 shadow-2xl">
            <IndiaMap />
          </div>
        </div>
      </section>

      <section className="px-4 py-16 md:py-24 section-saffron">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-bold mb-8 text-white drop-shadow-2xl">Built for Rural India</h2>
            <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto leading-relaxed drop-shadow-lg font-medium">
              Designed with accessibility, reliability, and community needs at the core
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-8 rounded-3xl glass-card-vibrant card-lift">
              <div className="w-24 h-24 bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-600 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-2xl border-2 border-white/30">
                <Smartphone className="w-12 h-12 text-white drop-shadow-sm" />
              </div>
              <h3 className="text-3xl font-bold mb-4 text-white drop-shadow-md">Literacy-Agnostic</h3>
              <p className="text-white/90 leading-relaxed text-lg font-medium drop-shadow-sm">
                Voice-first IVR system and SMS support for feature phones. No smartphone or reading skills required.
              </p>
            </div>

            <div className="text-center p-8 rounded-3xl glass-card-vibrant card-lift">
              <div className="w-24 h-24 bg-gradient-to-br from-green-600 via-green-700 to-emerald-600 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-2xl border-2 border-white/30">
                <Shield className="w-12 h-12 text-white drop-shadow-sm" />
              </div>
              <h3 className="text-3xl font-bold mb-4 text-white drop-shadow-md">Offline-First</h3>
              <p className="text-white/90 leading-relaxed text-lg font-medium drop-shadow-sm">
                Edge gateway ensures continuous operation even with intermittent connectivity. Syncs when online.
              </p>
            </div>

            <div className="text-center p-8 rounded-3xl glass-card-vibrant card-lift">
              <div className="w-24 h-24 bg-gradient-to-br from-orange-600 via-red-600 to-orange-700 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-2xl border-2 border-white/30">
                <Zap className="w-12 h-12 text-white drop-shadow-sm" />
              </div>
              <h3 className="text-3xl font-bold mb-4 text-white drop-shadow-md">Human-in-Loop</h3>
              <p className="text-white/90 leading-relaxed text-lg font-medium drop-shadow-sm">
                AI recommendations with human oversight. Village leaders maintain control with explainable decisions.
              </p>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-gradient-to-br from-orange-600 via-red-600 to-orange-700 text-white px-4 py-12 md:py-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-green-600/30 via-transparent to-blue-600/30"></div>
        <div className="absolute inset-0 pattern-dots opacity-30"></div>
        <div className="max-w-6xl mx-auto text-center relative z-10">
          <div className="flex items-center justify-center space-x-6 mb-8">
            <div className="w-20 h-20 bg-white rounded-3xl flex items-center justify-center shadow-2xl border-2 border-white/30">
              <span className="text-ds-indigo font-bold text-2xl">DS</span>
            </div>
            <span className="text-4xl md:text-5xl font-bold drop-shadow-lg">Digital Sarpanch</span>
          </div>
          <p className="text-xl md:text-2xl text-white/95 mb-12 max-w-3xl mx-auto leading-relaxed drop-shadow-md font-medium">
            Empowering rural India through AI-driven governance solutions. Built with accessibility, reliability, and
            community needs at the core.
          </p>
          <div className="flex flex-col sm:flex-row gap-8 justify-center">
            <Button
              size="lg"
              className="bg-white text-ds-indigo hover:bg-white/90 px-12 py-6 text-xl font-bold rounded-3xl shadow-2xl transform transition-all duration-300 hover:scale-105"
              asChild
            >
              <Link href="/dashboard">
                <Sparkles className="w-6 h-6 mr-3" />
                Explore Demo
              </Link>
            </Button>
            <Button
              size="lg"
              className="bg-white/20 text-white hover:bg-white/30 backdrop-blur-sm px-12 py-6 text-xl font-bold rounded-3xl shadow-2xl border-2 border-white/40 transform transition-all duration-300 hover:scale-105"
              onClick={handleDownloadOnePager}
            >
              <Download className="w-6 h-6 mr-3" />
              Get Overview PDF
            </Button>
          </div>
        </div>
      </footer>
    </div>
  )
}
