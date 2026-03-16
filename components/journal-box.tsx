"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Send, Sparkles } from "lucide-react"

interface JournalBoxProps {
  onSubmit: (text: string) => void
  isLoading?: boolean
}

export function JournalBox({ onSubmit, isLoading = false }: JournalBoxProps) {
  const [text, setText] = useState("")

  const handleSubmit = () => {
    if (text.trim()) {
      onSubmit(text)
      setText("")
    }
  }

  const prompts = [
    "How are you feeling right now?",
    "What's been on your mind lately?",
    "What made you smile today?",
    "What are you grateful for?",
  ]

  return (
    <Card className="border-neo bg-white rounded-none neo-shadow">
      <CardContent className="p-6 space-y-4">
        {/* Writing prompts */}
        <div className="flex flex-wrap gap-2">
          {prompts.map((prompt) => (
            <button
              key={prompt}
              onClick={() => setText(prompt + " ")}
              className="text-xs px-3 py-1.5 rounded-none border-neo bg-secondary text-black font-black uppercase hover:-translate-y-1 hover:neo-shadow-sm transition-all"
            >
              {prompt}
            </button>
          ))}
        </div>

        {/* Textarea */}
        <Textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Write your thoughts here. This is your safe space. No one else will see this unless you choose to share..."
          className="min-h-[200px] bg-white border-neo rounded-none resize-none text-foreground font-bold placeholder:text-muted-foreground focus-visible:neo-shadow-sm"
        />

        {/* Submit Button */}
        <div className="flex items-center justify-between">
          <p className="text-xs font-black uppercase text-foreground">
            <Sparkles className="w-3 h-3 inline mr-1 text-black" />
            AI will provide supportive insights
          </p>
          <Button
            onClick={handleSubmit}
            disabled={!text.trim() || isLoading}
            className="border-neo bg-primary text-white font-black uppercase rounded-none hover:-translate-y-1 hover:neo-shadow-sm transition-all"
          >
            {isLoading ? (
              <span className="flex items-center gap-2">
                <span className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                Processing...
              </span>
            ) : (
              <>
                <Send className="w-4 h-4 mr-2" />
                Submit Reflection
              </>
            )}
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
