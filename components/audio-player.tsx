"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"
import { Play, Pause, SkipBack, SkipForward, Volume2, VolumeX } from "lucide-react"

interface AudioPlayerProps {
  title: string
  artist: string
  duration: string
  category: string
  isActive: boolean
  onPlay: () => void
}

export function AudioPlayer({ title, artist, duration, category, isActive, onPlay }: AudioPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false)
  const [progress, setProgress] = useState(0)
  const [volume, setVolume] = useState(80)
  const [isMuted, setIsMuted] = useState(false)

  useEffect(() => {
    if (!isActive) {
      setIsPlaying(false)
      setProgress(0)
    }
  }, [isActive])

  useEffect(() => {
    let interval: NodeJS.Timeout
    if (isPlaying && isActive) {
      interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            setIsPlaying(false)
            return 0
          }
          return prev + 0.5
        })
      }, 100)
    }
    return () => clearInterval(interval)
  }, [isPlaying, isActive])

  const togglePlay = () => {
    if (!isActive) {
      onPlay()
    }
    setIsPlaying(!isPlaying)
  }

  const categoryColors: Record<string, string> = {
    focus: "bg-blue-500/10 text-blue-600",
    calm: "bg-primary/10 text-primary",
    sleep: "bg-indigo-500/10 text-indigo-600",
    nature: "bg-green-500/10 text-green-600",
  }

  return (
    <Card className={`border-neo rounded-none transition-all duration-300 ${isActive ? "neo-shadow-sm bg-primary text-white" : "bg-white hover:neo-shadow-sm hover:-translate-y-1"}`}>
      <CardContent className="p-4">
        <div className="flex items-center gap-4">
          {/* Play Button */}
          <Button
            size="icon"
            variant="outline"
            className={`w-12 h-12 rounded-none border-neo transition-all ${isActive && isPlaying ? "bg-white text-black neo-shadow-sm" : "bg-secondary text-black hover:-translate-y-1 hover:neo-shadow-sm"}`}
            onClick={togglePlay}
          >
            {isPlaying && isActive ? (
              <Pause className="w-5 h-5 fill-black" />
            ) : (
              <Play className="w-5 h-5 ml-0.5 fill-black" />
            )}
          </Button>

          {/* Info */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <h3 className="font-black uppercase truncate text-base">{title}</h3>
              <span className={`text-[10px] font-black uppercase px-2 py-0.5 border-2 border-current bg-white text-black tracking-tight`}>
                {category}
              </span>
            </div>
            <p className="text-xs font-bold uppercase tracking-wide opacity-90">{artist}</p>
            
            {/* Progress Bar */}
            {isActive && (
              <div className="mt-2 h-2 bg-secondary border-2 border-black w-full relative">
                <div 
                  className="absolute left-0 top-0 h-full bg-white transition-all duration-100 ease-linear"
                  style={{ width: `${progress}%` }}
                />
              </div>
            )}
          </div>

          {/* Duration & Volume */}
          <div className="flex items-center gap-2 flex-shrink-0">
            <span className="text-xs font-black uppercase">{duration}</span>
            {isActive && (
              <div className="hidden sm:flex items-center gap-2 opacity-50 cursor-not-allowed">
                <Button
                  size="icon"
                  variant="ghost"
                  className="w-8 h-8 pointer-events-none"
                  disabled
                >
                  {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                </Button>
                <div className="w-20 h-2 bg-secondary border-2 border-black relative">
                  <div className="absolute inset-y-0 left-0 bg-white" style={{ width: `${isMuted ? 0 : volume}%` }} />
                </div>
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
