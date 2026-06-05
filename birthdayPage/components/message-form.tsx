"use client"

import { useState } from "react"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ConfettiBurst } from "./confetti-burst"

export function MessageForm({ onMessageSent }: { onMessageSent: () => void }) {
  const [name, setName] = useState("")
  const [message, setMessage] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)
  const [confettiTrigger, setConfettiTrigger] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !message.trim()) return

    setIsSubmitting(true)
    const supabase = createClient()

    const { error } = await supabase.from("birthday_messages").insert({
      name: name.trim(),
      message: message.trim(),
    })

    setIsSubmitting(false)

    if (!error) {
      setName("")
      setMessage("")
      setShowSuccess(true)
      setConfettiTrigger(true)
      setTimeout(() => setConfettiTrigger(false), 100)
      setTimeout(() => setShowSuccess(false), 3000)
      onMessageSent()
    }
  }

  return (
    <Card className="w-full max-w-lg mx-auto relative overflow-visible">
      <ConfettiBurst trigger={confettiTrigger} />
      <CardHeader className="text-center">
        <CardTitle className="text-2xl flex items-center justify-center gap-2">
          <span>Leave a Birthday Wish</span>
          <span className="text-3xl animate-bounce">🎁</span>
        </CardTitle>
        <CardDescription>
          Share your birthday wishes and make this day extra special!
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <Input
              placeholder="Your Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              maxLength={50}
              className="bg-card"
            />
          </div>
          <div>
            <Textarea
              placeholder="Write your birthday message here..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
              maxLength={500}
              rows={4}
              className="bg-card resize-none"
            />
          </div>
          <Button
            type="submit"
            disabled={isSubmitting || !name.trim() || !message.trim()}
            className="w-full bg-gradient-to-r from-primary to-accent hover:opacity-90 transition-opacity"
          >
            {isSubmitting ? (
              <span className="flex items-center gap-2">
                <span className="animate-spin">🎈</span>
                Sending...
              </span>
            ) : (
              <span className="flex items-center gap-2">
                <span>Send Birthday Wish</span>
                <span>🎉</span>
              </span>
            )}
          </Button>
        </form>
        {showSuccess && (
          <div className="mt-4 p-3 bg-green-100 text-green-800 rounded-lg text-center animate-fade-in">
            Thank you for your birthday wish!
          </div>
        )}
      </CardContent>
      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in {
          animation: fade-in 0.3s ease-out;
        }
      `}</style>
    </Card>
  )
}
