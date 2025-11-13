"use client"

import { useToast } from "@/components/ui/use-toast"
import {
  Toast,
  ToastClose,
  ToastDescription,
  ToastProvider,
  ToastTitle,
  ToastViewport,
} from "@/components/ui/toast"

export function Toaster() {
  const { toasts } = useToast()

  return (
    <ToastProvider>
      {toasts.map(function ({ id, title, description, action, variant, ...props }) {
        const isSuccess = variant === "success"
        return (
          <Toast key={id} variant={variant} {...props}>
            <div className="grid gap-1">
              {title && <ToastTitle className={isSuccess ? "text-white font-bold" : ""}>{title}</ToastTitle>}
              {description && (
                <ToastDescription className={isSuccess ? "text-gray-200" : ""}>{description}</ToastDescription>
              )}
            </div>
            {action}
            <ToastClose className={isSuccess ? "text-white hover:text-gray-200" : ""} />
          </Toast>
        )
      })}
      <ToastViewport />
    </ToastProvider>
  )
}
