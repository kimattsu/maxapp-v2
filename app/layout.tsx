import type { Metadata } from 'next'
import './globals.css'
import { Toaster } from "@/components/ui/toaster"

export const metadata: Metadata = {
  title: 'MaxApp - Gerador de Apps',
  description: 'Crie e gerencie seus aplicativos mobile com MaxApp',
  generator: 'v0.dev',
  manifest: '/manifest.json',
  themeColor: '#8241f9',
  viewport: 'width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'MaxApp'
  }
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="icon" type="image/png" href="/favicon2.png" />
        <link rel="shortcut icon" href="/favicon2.png" />
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#8241f9" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="MaxApp" />
        <link rel="apple-touch-icon" href="/favicon2.png" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              if ('serviceWorker' in navigator) {
                window.addEventListener('load', function() {
                  navigator.serviceWorker.register('/sw.js')
                    .then(function(registration) {
                      console.log('SW registrado com sucesso:', registration.scope);
                    })
                    .catch(function(registrationError) {
                      console.log('Falha no registro do SW:', registrationError);
                    });
                });
              }
            `,
          }}
        />
      </head>
      <body>
        <Toaster />
        {children}
      </body>
    </html>
  )
}
