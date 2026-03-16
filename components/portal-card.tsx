"use client"

import { ReactNode } from "react"
import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"

interface PortalCardProps {
  title: string
  description: string
  icon: ReactNode
  href: string
  gradient?: string
}

export function PortalCard({ title, description, icon, href, gradient = "bg-white" }: PortalCardProps) {
  return (
    <Link href={href} className="block group">
      <Card className={`h-full border-neo neo-shadow hover:neo-shadow-sm transition-all duration-300 hover:-translate-y-1 ${gradient}`}>
        <CardContent className="p-6 flex flex-col items-center text-center space-y-4">
          <div className="w-16 h-16 bg-white border-2 border-black flex items-center justify-center group-hover:scale-110 transition-transform duration-300 neo-shadow-sm">
            {icon}
          </div>
          <div className="space-y-2">
            <h3 className="text-lg font-black uppercase text-foreground">{title}</h3>
            <p className="text-sm font-bold text-foreground leading-relaxed">{description}</p>
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}
