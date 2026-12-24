"use client";

import { useState, useRef, useEffect } from "react";
import { MessageCircle, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { findMatchingFAQ, defaultResponse } from "@/lib/faqData";

interface Message {
  id: string;
  text: string;
  sender: "user" | "bot";
}

export function ChatAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      text: "Hi! I'm Afner's assistant. I can help answer questions about his background, skills, experience, and how to get in touch. What would you like to know?",
      sender: "bot",
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const openButtonRef = useRef<HTMLButtonElement>(null);

  // Closing hands focus back to the button that opened the window.
  const close = () => {
    setIsOpen(false);
    requestAnimationFrame(() => openButtonRef.current?.focus());
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ block: "nearest" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (!isOpen) return;
    inputRef.current?.focus();
    const closeOnEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [isOpen]);

  const handleSendMessage = (text: string) => {
    if (!text.trim() || isTyping) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text,
      sender: "user",
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue("");
    setIsTyping(true);

    // Simulate typing delay
    setTimeout(() => {
      const faq = findMatchingFAQ(text);
      const response = faq || defaultResponse;

      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: response.answer,
        sender: "bot",
      };

      setMessages((prev) => [...prev, botMessage]);
      setIsTyping(false);
    }, 800);
  };

  const quickQuestions = [
    "Who is Afner?",
    "What are his skills?",
    "What has he achieved?",
    "How to contact?",
    "Download resume",
  ];

  if (!isOpen) {
    return (
      <Button
        ref={openButtonRef}
        onClick={() => setIsOpen(true)}
        className="fixed bottom-4 right-4 z-40 border border-background px-4 sm:bottom-6 sm:right-6"
      >
        <MessageCircle className="h-5 w-5" aria-hidden="true" />
        <span>
          Ask<span className="sr-only sm:not-sr-only"> about Afner</span>
        </span>
      </Button>
    );
  }

  return (
    <div
      role="dialog"
      aria-label="Afner Assistant"
      className="fixed inset-x-0 bottom-0 z-50 flex h-[85dvh] flex-col border-t border-foreground bg-background shadow-2xl sm:inset-x-auto sm:bottom-6 sm:right-6 sm:h-[min(600px,85dvh)] sm:w-[380px] sm:rounded-sm sm:border"
    >
      <div className="flex items-center justify-between border-b py-2 pl-4 pr-2">
        <h2 className="text-xl font-semibold">Afner Assistant</h2>
        <Button variant="ghost" size="icon" onClick={close} aria-label="Close chat">
          <X className="h-5 w-5" aria-hidden="true" />
        </Button>
      </div>

      <div className="flex-1 space-y-4 overflow-y-auto p-4" aria-live="polite">
        {messages.map((message) => (
          <div
            key={message.id}
            className={cn(
              "w-fit max-w-[85%] rounded-sm px-3.5 py-2.5",
              message.sender === "user" ? "ml-auto bg-foreground text-background" : "bg-surface"
            )}
          >
            <span className="sr-only">{message.sender === "user" ? "You: " : "Assistant: "}</span>
            <p className="whitespace-pre-line">{message.text}</p>
          </div>
        ))}

        {isTyping && <p className="text-muted">Looking that up...</p>}

        <div ref={messagesEndRef} />
      </div>

      {messages.length === 1 && (
        <div className="px-4 pb-3">
          <p className="mb-2 text-sm text-muted">Quick questions:</p>
          <div className="flex flex-wrap gap-2">
            {quickQuestions.map((question) => (
              <button
                key={question}
                type="button"
                onClick={() => handleSendMessage(question)}
                className="min-h-11 rounded-sm border border-muted px-3 text-sm transition-colors hover:border-foreground hover:bg-surface active:bg-border"
              >
                {question}
              </button>
            ))}
          </div>
        </div>
      )}

      <form
        className="flex gap-2 border-t p-3"
        onSubmit={(e) => {
          e.preventDefault();
          handleSendMessage(inputValue);
        }}
      >
        <label htmlFor="chat-input" className="sr-only">
          Your question
        </label>
        <input
          id="chat-input"
          ref={inputRef}
          type="text"
          autoComplete="off"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Ask me anything..."
          className="field min-w-0 flex-1"
        />
        <Button type="submit" disabled={!inputValue.trim() || isTyping}>
          Send
        </Button>
      </form>
    </div>
  );
}
