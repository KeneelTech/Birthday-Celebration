"use client"

import { useEffect, useState } from "react"
import { createClient } from "@/lib/supabase/client"
import { Card, CardContent } from "@/components/ui/card"

interface BirthdayMessage {
  id: string
  name: string
  message: string
  created_at: string
}

export function MessageList({ refreshTrigger }: { refreshTrigger: number }) {
  const [messages, setMessages] = useState<BirthdayMessage[]>([])
  const [isLoading, setIsLoading] = useState(true)

  const fetchMessages = async () => {
    const supabase = createClient()
    const { data, error } = await supabase
      .from("birthday_messages")
      .select("*")
      .order("created_at", { ascending: false })

    if (!error && data) {
      setMessages(data)
    }
    setIsLoading(false)
  }

  useEffect(() => {
    fetchMessages()
  }, [refreshTrigger])

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  const getRandomEmoji = () => {
    const emojis = ["🎈", "🎉", "🎊", "🎁", "⭐", "💝", "🌟", "🎀"]
    return emojis[Math.floor(Math.random() * emojis.length)]
  }

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-12">
        <div className="text-4xl animate-bounce mb-4">🎂</div>
        <p className="text-muted-foreground">Loading birthday wishes...</p>
      </div>
    )
  }

  if (messages.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12">
        <div className="text-6xl mb-4">🎈</div>
        <p className="text-muted-foreground text-center">
          No birthday wishes yet. Be the first to leave one!
        </p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {messages.map((msg, index) => (
        <Card
          key={msg.id}
          className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 overflow-hidden"
          style={{
            animationDelay: `${index * 0.1}s`,
          }}
        >
          <CardContent className="p-5">
            <div className="flex items-start gap-3">
              <span className="text-2xl group-hover:animate-bounce">
                {getRandomEmoji()}
              </span>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <h3 className="font-semibold text-foreground truncate">
                    {msg.name}
                  </h3>
                  <span className="text-xs text-muted-foreground whitespace-nowrap">
                    {formatDate(msg.created_at)}
                  </span>
                </div>
                <p className="text-foreground/80 text-sm leading-relaxed">
                  {msg.message}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
