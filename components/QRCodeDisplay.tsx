"use client"

import dynamic from "next/dynamic"

interface QRCodeDisplayProps {
  value: string
  size?: number
  level?: "L" | "M" | "Q" | "H"
}

// Importar dinamicamente com next/dynamic para evitar problemas de SSR
const QRCodeSVG = dynamic(
  () => import("qrcode.react").then((mod) => mod.QRCodeSVG),
  {
    ssr: false,
    loading: () => (
      <div className="w-[240px] h-[240px] flex items-center justify-center">
        <div className="w-16 h-16 border-4 border-[#8B5CF6] border-t-transparent rounded-full animate-spin"></div>
      </div>
    ),
  }
)

export default function QRCodeDisplay({ value, size = 240, level = "H" }: QRCodeDisplayProps) {
  return <QRCodeSVG value={value} size={size} level={level} includeMargin={false} />
}

