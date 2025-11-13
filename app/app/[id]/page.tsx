"use client"

import React, { useState, useEffect } from "react"
import { useParams } from "next/navigation"
import Image from "next/image"

// Função para buscar dados do app do localStorage
const getAppData = (appId: string) => {
  if (typeof window === 'undefined') return null;
  
  try {
    const appsData = localStorage.getItem('appmax_apps');
    if (appsData) {
      const apps = JSON.parse(appsData);
      return apps.find((app: any) => app.id === appId);
    }
  } catch (error) {
    console.error('Erro ao buscar dados do app:', error);
  }
  
  return null;
}

export default function AppLoginPage() {
  const params = useParams()
  const appId = params.id as string
  const [appData, setAppData] = useState<any>(null)
  const [isInstalled, setIsInstalled] = useState(false)
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [showInstallModal, setShowInstallModal] = useState(false)

  useEffect(() => {
    // Buscar dados do app do localStorage
    const app = getAppData(appId)
    if (app) {
      setAppData(app)
    } else {
      // Se não encontrar o app, criar um app padrão para demonstração
      setAppData({
        id: appId,
        nome: "MaxApp Demo",
        logo: "#8241F9",
        idioma: "Português",
        tipo: "Login Completo - E-mail e Senha",
        headerColor: "#0b0c20",
        secondaryColor: "#6c3ace",
        logoFile: null,
        banners: [],
        exibirNomes: true,
        desativarComunidade: false,
        cadastroGratuito: false
      })
    }

    // Verificar se o PWA já está instalado
    if (window.matchMedia('(display-mode: standalone)').matches) {
      setIsInstalled(true)
    }

    // Listener para o evento de instalação do PWA
    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault()
      setDeferredPrompt(e)
    }

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt)

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt)
    }
  }, [appId])

  const handleInstallPWA = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt()
      const { outcome } = await deferredPrompt.userChoice
      if (outcome === 'accepted') {
        setDeferredPrompt(null)
        setIsInstalled(true)
      }
    } else {
      setShowInstallModal(true)
    }
  }

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    
    // Simular login
    setTimeout(() => {
      setIsLoading(false)
      // Aqui você implementaria a lógica de login real
      alert('Login realizado com sucesso!')
    }, 2000)
  }

  if (!appData) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Carregando app...</p>
        </div>
      </div>
    )
  }

  if (appData.error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="text-center max-w-md mx-auto p-6">
          <div className="w-24 h-24 mx-auto mb-6 bg-red-100 rounded-full flex items-center justify-center">
            <svg width="48" height="48" fill="none" viewBox="0 0 24 24" className="text-red-600">
              <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
              <path d="M15 9l-6 6M9 9l6 6" stroke="currentColor" strokeWidth="2"/>
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-4">App não encontrado</h1>
          <p className="text-gray-600 mb-6">
            O aplicativo que você está tentando acessar não foi encontrado ou pode ter sido removido.
          </p>
          <button
            onClick={() => window.location.href = '/dashboard'}
            className="px-6 py-3 bg-purple-600 text-white rounded-lg font-medium hover:bg-purple-700 transition-colors"
          >
            Voltar ao Dashboard
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* Header com informações do app */}
      <div 
        className="w-full h-16 flex items-center justify-between px-6 shadow-lg"
        style={{ backgroundColor: '#0b0c20' }}
      >
        <div className="flex items-center gap-3">
          <img 
            src="/minhalogotopo.png" 
            alt="MaxApp Logo" 
            className="h-10 w-auto object-contain"
          />
        </div>
        
        {/* Botão de instalação do PWA */}
        {!isInstalled && (
          <button
            onClick={handleInstallPWA}
            className="px-4 py-2 text-white rounded-lg font-medium transition-all flex items-center gap-2"
            style={{ backgroundColor: '#8241F9' }}
            onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#6c2dd4')}
            onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#8241F9')}
          >
            <svg width="20" height="20" fill="none" viewBox="0 0 24 24">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" stroke="currentColor" strokeWidth="2"/>
            </svg>
            Instalar App
          </button>
        )}
      </div>

      {/* Conteúdo principal */}
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-md">
          {/* Card de login */}
          <div className="bg-white rounded-2xl shadow-2xl border border-gray-200 p-8">
            <div className="text-center mb-8">
              <div className="w-20 h-20 mx-auto mb-4 rounded-2xl flex items-center justify-center shadow-lg" style={{ backgroundColor: '#0b0c20' }}>
                {appData.logoFile ? (
                  <img 
                    src={appData.logoFile} 
                    alt="Logo" 
                    className="w-full h-full rounded-xl object-cover"
                  />
                ) : (
                  <div className="w-16 h-16 rounded-xl flex items-center justify-center" style={{ backgroundColor: appData.secondaryColor || '#6c3ace' }}>
                    <svg width="32" height="32" fill="none" viewBox="0 0 24 24" className="text-white">
                      <rect x="3" y="3" width="18" height="18" rx="3" fill="none" stroke="currentColor" strokeWidth="2"/>
                      <rect x="7" y="7" width="6" height="6" rx="1.5" fill="currentColor"/>
                    </svg>
                  </div>
                )}
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Bem-vindo ao {appData.nome}</h2>
              <p className="text-gray-600">Faça login para acessar seu aplicativo</p>
            </div>

            <form onSubmit={handleLogin} className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  E-mail
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                  placeholder="Digite seu e-mail"
                  required
                />
              </div>

              {appData.tipo === "Login Completo - E-mail e Senha" && (
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Senha
                  </label>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                    placeholder="Digite sua senha"
                    required
                  />
                </div>
              )}

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3 rounded-xl font-bold text-white transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
                style={{ 
                  background: `linear-gradient(to right, ${appData.secondaryColor || '#6c3ace'}, #0b0c20)`
                }}
              >
                {isLoading ? (
                  <div className="flex items-center justify-center gap-2">
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                    Entrando...
                  </div>
                ) : (
                  'Entrar'
                )}
              </button>
            </form>

            {/* Seção de download do app */}
            <div className="mt-8 pt-6 border-t border-gray-200">
              <div className="text-center">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Baixe o App</h3>
                <p className="text-sm mb-6" style={{ color: '#8241F9' }}>
                  Instale o aplicativo para uma experiência completa
                </p>
                
                <div className="space-y-3">
                  {/* Botão de instalação principal */}
                  {!isInstalled && deferredPrompt ? (
                    <button
                      onClick={handleInstallPWA}
                      className="w-full py-3 px-6 text-white rounded-xl font-bold transition-all transform hover:scale-105 flex items-center justify-center gap-3"
                      style={{ backgroundColor: '#8241F9' }}
                      onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#6c2dd4')}
                      onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#8241F9')}
                    >
                      <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" stroke="currentColor" strokeWidth="2"/>
                      </svg>
                      Instalar App Gratuitamente
                    </button>
                  ) : isInstalled && (
                    <div className="py-3 px-6 bg-green-100 text-green-800 rounded-xl font-medium flex items-center justify-center gap-3">
                      <svg width="20" height="20" fill="none" viewBox="0 0 24 24">
                        <path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                      App Instalado com Sucesso!
                    </div>
                  )}

                  {/* Instruções para diferentes dispositivos */}
                  <div className="text-xs text-gray-500 space-y-2">
                    <p><strong>Android:</strong> Toque em "Instalar App" ou use o menu do navegador</p>
                    <p><strong>iOS:</strong> Toque no botão de compartilhar e "Adicionar à Tela Inicial"</p>
                    <p><strong>Desktop:</strong> Clique no ícone de instalação na barra de endereços</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="text-center mt-8 text-gray-500 text-sm">
            <p>Powered by <span className="font-semibold text-purple-600">MaxApp</span></p>
          </div>
        </div>
      </div>

      {/* Modal de Instruções de Instalação */}
      {showInstallModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full mx-4 p-6">
            <div className="text-center mb-6">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-purple-100 flex items-center justify-center">
                <svg width="32" height="32" fill="none" viewBox="0 0 24 24" className="text-purple-600">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" fill="currentColor"/>
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Como Instalar</h3>
              <p className="text-gray-600 text-sm">Siga os passos para o seu dispositivo</p>
            </div>

            <div className="space-y-3 mb-6">
              {(() => {
                const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent)
                const isIOS = /iPhone|iPad|iPod/i.test(navigator.userAgent)
                
                if (isIOS) {
                  return (
                    <>
                      <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-xl">
                        <div className="w-8 h-8 rounded-full bg-purple-600 text-white flex items-center justify-center font-bold text-sm flex-shrink-0">1</div>
                        <p className="text-gray-700 text-sm flex-1 pt-1">Toque no botão de compartilhar (quadrado com seta)</p>
                      </div>
                      <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-xl">
                        <div className="w-8 h-8 rounded-full bg-purple-600 text-white flex items-center justify-center font-bold text-sm flex-shrink-0">2</div>
                        <p className="text-gray-700 text-sm flex-1 pt-1">Role até "Adicionar à Tela Inicial"</p>
                      </div>
                      <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-xl">
                        <div className="w-8 h-8 rounded-full bg-purple-600 text-white flex items-center justify-center font-bold text-sm flex-shrink-0">3</div>
                        <p className="text-gray-700 text-sm flex-1 pt-1">Toque em "Adicionar"</p>
                      </div>
                    </>
                  )
                } else if (isMobile) {
                  return (
                    <>
                      <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-xl">
                        <div className="w-8 h-8 rounded-full bg-purple-600 text-white flex items-center justify-center font-bold text-sm flex-shrink-0">1</div>
                        <p className="text-gray-700 text-sm flex-1 pt-1">Abra o menu do navegador (três pontos)</p>
                      </div>
                      <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-xl">
                        <div className="w-8 h-8 rounded-full bg-purple-600 text-white flex items-center justify-center font-bold text-sm flex-shrink-0">2</div>
                        <p className="text-gray-700 text-sm flex-1 pt-1">Toque em "Adicionar à tela inicial"</p>
                      </div>
                      <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-xl">
                        <div className="w-8 h-8 rounded-full bg-purple-600 text-white flex items-center justify-center font-bold text-sm flex-shrink-0">3</div>
                        <p className="text-gray-700 text-sm flex-1 pt-1">Toque em "Adicionar"</p>
                      </div>
                    </>
                  )
                } else {
                  return (
                    <>
                      <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-xl">
                        <div className="w-8 h-8 rounded-full bg-purple-600 text-white flex items-center justify-center font-bold text-sm flex-shrink-0">1</div>
                        <p className="text-gray-700 text-sm flex-1 pt-1">Procure o ícone de instalação na barra de endereços</p>
                      </div>
                      <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-xl">
                        <div className="w-8 h-8 rounded-full bg-purple-600 text-white flex items-center justify-center font-bold text-sm flex-shrink-0">2</div>
                        <p className="text-gray-700 text-sm flex-1 pt-1">Ou vá em Menu > Instalar App</p>
                      </div>
                      <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-xl">
                        <div className="w-8 h-8 rounded-full bg-purple-600 text-white flex items-center justify-center font-bold text-sm flex-shrink-0">3</div>
                        <p className="text-gray-700 text-sm flex-1 pt-1">Clique em "Instalar"</p>
                      </div>
                    </>
                  )
                }
              })()}
            </div>

            <button
              onClick={() => setShowInstallModal(false)}
              className="w-full py-3 px-6 text-white rounded-xl font-bold transition-all transform hover:scale-105"
              style={{ backgroundColor: '#8241F9' }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#6c2dd4')}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#8241F9')}
            >
              Entendi
            </button>
          </div>
        </div>
      )}
    </div>
  )
}