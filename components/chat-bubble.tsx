import { cn } from "@/lib/utils"

interface ChatBubbleProps {
  message: string
  sender: string
  time: string
  isOwn: boolean
}

export function ChatBubble({ message, sender, time, isOwn }: ChatBubbleProps) {
  return (
    <div className={cn("flex flex-col max-w-[80%]", isOwn ? "ml-auto items-end" : "mr-auto items-start")}>
      {!isOwn && (
        <span className="text-[10px] text-foreground font-black uppercase border-2 border-black bg-white px-2 py-0.5 mb-1 inline-block -rotate-1 origin-bottom-left z-10">{sender}</span>
      )}
      <div
        className={cn(
          "px-4 py-3 break-words border-neo neo-shadow-sm",
          isOwn
            ? "bg-primary text-white"
            : "bg-white text-black"
        )}
      >
        <p className="text-sm font-bold leading-relaxed">{message}</p>
      </div>
      <span className="text-[10px] font-black uppercase text-foreground mt-1 px-1">{time}</span>
    </div>
  )
}
