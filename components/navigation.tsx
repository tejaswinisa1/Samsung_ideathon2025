"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { LayoutDashboard, Users, Bot, Phone, FileText, GitBranch, Settings, BarChart3, Menu, X } from "lucide-react"
import { useLanguage } from "./language-provider"
import { LanguageToggle } from "./language-toggle"
import { useState } from "react"

export function Navigation() {
  const pathname = usePathname()
  const { t } = useLanguage()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const navigation = [
    { name: t("nav.dashboard"), href: "/dashboard", icon: LayoutDashboard },
    { name: t("nav.households"), href: "/households", icon: Users },
    { name: t("nav.agents"), href: "/agents", icon: Bot },
    { name: t("nav.ivr"), href: "/ivr", icon: Phone },
    { name: t("nav.explain"), href: "/explain", icon: FileText },
    { name: t("nav.flowchart"), href: "/flowchart", icon: GitBranch },
    { name: t("nav.reports"), href: "/reports", icon: BarChart3 },
    { name: t("nav.settings"), href: "/settings", icon: Settings },
  ]

  return (
    <>
      {/* Desktop Navigation */}
      <nav className="hidden lg:flex items-center justify-between bg-white/80 backdrop-blur-md border-b border-gray-200 px-4 py-3 sticky top-0 z-50">
        <div className="flex items-center space-x-2">
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-ds-indigo rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">DS</span>
            </div>
            <span className="font-bold text-lg ds-indigo">Digital Sarpanch</span>
          </Link>
        </div>

        <div className="flex items-center space-x-1">
          {navigation.map((item) => {
            const Icon = item.icon
            const isActive = pathname === item.href

            return (
              <Button
                key={item.name}
                variant={isActive ? "default" : "ghost"}
                size="sm"
                asChild
                className={cn(
                  "flex items-center space-x-2",
                  isActive && "bg-ds-indigo text-white hover:bg-ds-indigo/90",
                )}
              >
                <Link href={item.href}>
                  <Icon className="w-4 h-4" />
                  <span>{item.name}</span>
                </Link>
              </Button>
            )
          })}
        </div>

        <LanguageToggle />
      </nav>

      {/* Mobile Navigation */}
      <nav className="lg:hidden bg-white/90 backdrop-blur-md border-b border-gray-200 px-4 py-3 sticky top-0 z-50">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-ds-indigo rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">DS</span>
            </div>
            <span className="font-bold text-lg ds-indigo">Digital Sarpanch</span>
          </Link>

          <div className="flex items-center space-x-2">
            <LanguageToggle />
            <Button variant="ghost" size="sm" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="absolute top-full left-0 right-0 bg-white/95 backdrop-blur-md border-b border-gray-200 shadow-lg">
            <div className="px-4 py-2 space-y-1">
              {navigation.map((item) => {
                const Icon = item.icon
                const isActive = pathname === item.href

                return (
                  <Button
                    key={item.name}
                    variant={isActive ? "default" : "ghost"}
                    size="sm"
                    asChild
                    className={cn(
                      "w-full justify-start space-x-2",
                      isActive && "bg-ds-indigo text-white hover:bg-ds-indigo/90",
                    )}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <Link href={item.href}>
                      <Icon className="w-4 h-4" />
                      <span>{item.name}</span>
                    </Link>
                  </Button>
                )
              })}
            </div>
          </div>
        )}
      </nav>
    </>
  )
}
