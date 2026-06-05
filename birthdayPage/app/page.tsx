"use client"

import { useState } from "react"
import { FloatingElements } from "@/components/floating-elements"
import { BirthdayHero } from "@/components/birthday-hero"
import { MessageForm } from "@/components/message-form"
import { MessageList } from "@/components/message-list"

export default function BirthdayPage() {
  const [refreshTrigger, setRefreshTrigger] = useState(0)

  const handleMessageSent = () => {
    setRefreshTrigger((prev) => prev + 1)
  }

  return (
    <main className="relative min-h-screen overflow-hidden">
      <FloatingElements />
      
      <div className="relative z-10">
        {/* Hero Section */}
        <BirthdayHero />

        {/* Message Form Section */}
        <section className="py-12 px-4">
          <MessageForm onMessageSent={handleMessageSent} />
        </section>

        {/* Messages Section */}
        <section className="py-12 px-4 max-w-6xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-3xl md:text-4xl font-bold mb-2 flex items-center justify-center gap-3">
              <span className="text-4xl">🎊</span>
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Birthday Wishes
              </span>
              <span className="text-4xl">🎊</span>
            </h2>
            <p className="text-muted-foreground">
              Messages from friends and family
            </p>
          </div>
          <MessageList refreshTrigger={refreshTrigger} />
        </section>

        {/* Footer */}
        <footer className="py-8 text-center text-muted-foreground">
          <p className="flex items-center justify-center gap-2">
            Made with <span className="text-red-500 animate-pulse">love</span> for a special birthday
          </p>
        </footer>
      </div>
    </main>
  )
}
