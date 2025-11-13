"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface ThemedButtonProps {
  children: React.ReactNode
  variant?: "primary" | "secondary" | "ghost"
  size?: "sm" | "md" | "lg"
  className?: string
  onClick?: () => void
}

export function ThemedButton({ children, variant = "primary", size = "md", className, onClick }: ThemedButtonProps) {
  const baseClasses = "font-medium transition-all duration-300"

  const variantClasses = {
    primary: "theme-button btn-glow hover:shadow-lg",
    secondary: "bg-transparent border border-white/20 theme-text-primary hover:theme-accent-bg",
    ghost: "theme-link hover:opacity-80",
  }

  const sizeClasses = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg",
  }

  return (
    <Button className={cn(baseClasses, variantClasses[variant], sizeClasses[size], className)} onClick={onClick}>
      {children}
    </Button>
  )
}
