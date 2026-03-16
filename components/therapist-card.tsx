"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Calendar, Star, Clock } from "lucide-react"

interface TherapistCardProps {
  name: string
  specialization: string
  experience: string
  rating: number
  availability: string
  initials: string
  onBook: () => void
}

export function TherapistCard({
  name,
  specialization,
  experience,
  rating,
  availability,
  initials,
  onBook,
}: TherapistCardProps) {
  return (
    <Card className="border-neo bg-white rounded-none neo-shadow hover:neo-shadow-sm hover:-translate-y-1 transition-all duration-300">
      <CardContent className="p-6">
        <div className="flex flex-col sm:flex-row gap-4">
          {/* Avatar */}
          <Avatar className="w-20 h-20 border-neo rounded-none">
            <AvatarFallback className="bg-primary text-white text-xl font-black uppercase rounded-none">
              {initials}
            </AvatarFallback>
          </Avatar>

          {/* Info */}
          <div className="flex-1 space-y-3">
            <div>
              <h3 className="text-lg font-black uppercase text-foreground">{name}</h3>
              <p className="text-sm font-bold uppercase text-foreground border-t-2 border-black pt-1 mt-1">{specialization}</p>
            </div>

            <div className="flex flex-wrap gap-2">
              <Badge variant="secondary" className="border-neo bg-secondary text-black font-black uppercase rounded-none">
                {experience}
              </Badge>
              <Badge variant="secondary" className="border-neo bg-secondary text-black font-black uppercase flex items-center gap-1 rounded-none">
                <Star className="w-3 h-3 fill-black text-black" />
                {rating}
              </Badge>
            </div>

            <div className="flex items-center gap-2 text-sm font-black uppercase text-foreground">
              <Clock className="w-4 h-4" />
              <span>{availability}</span>
            </div>
          </div>

          <div className="flex sm:flex-col justify-end gap-2">
            <Button onClick={onBook} className="border-neo bg-primary text-white font-black uppercase hover:-translate-y-1 hover:neo-shadow-sm transition-all h-10 px-4">
              <Calendar className="w-4 h-4 mr-2" />
              Book Now
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
