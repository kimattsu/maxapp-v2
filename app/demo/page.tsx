"use client"

import React, { useState, useEffect } from "react"
import { Dialog, DialogContent } from "@/components/ui/dialog"
import { motion, AnimatePresence } from "framer-motion"
import { useRouter } from "next/navigation"
import { createClient } from "@supabase/supabase-js"

// Supabase client
const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)

// SVGs fictícios para logotipos dos apps de exemplo (fallback)
const logos = {
  fitlife: (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none"><circle cx="20" cy="20" r="20" fill="#34D399"/><path d="M13 27c2-4 6-8 7-13 1 5 5 9 7 13" stroke="#fff" strokeWidth="2" strokeLinecap="round"/><circle cx="20" cy="20" r="6" fill="#fff"/></svg>
  ),
  educapro: (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none"><rect width="40" height="40" rx="20" fill="#6366F1"/><path d="M12 28V16l8-4 8 4v12" stroke="#fff" strokeWidth="2"/><path d="M20 20v8" stroke="#fff" strokeWidth="2"/></svg>
  ),
  podcast: (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none"><rect width="40" height="40" rx="20" fill="#F59E42"/><circle cx="20" cy="20" r="7" stroke="#fff" strokeWidth="2"/><circle cx="20" cy="20" r="2" fill="#fff"/></svg>
  )
}

// Apps de exemplo (fallback quando não há apps criados)
const EXAMPLE_APPS = [
  {
    id: "fitlife",
    logo: logos.fitlife,
    name: "FitLife",
    color: "from-green-400 to-green-600",
    bg: "bg-gradient-to-br from-green-400 to-green-100",
    button: "bg-green-600 hover:bg-green-700",
    placeholder: "E-mail ou CPF",
    border: "border-green-500",
    bgImage: "/fitlife-bg.jpg",
    isExample: true
  },
  {
    id: "educapro",
    logo: logos.educapro,
    name: "EducaPro",
    color: "from-indigo-500 to-indigo-300",
    bg: "bg-gradient-to-br from-indigo-500 to-indigo-100",
    button: "bg-indigo-600 hover:bg-indigo-700",
    placeholder: "E-mail institucional",
    border: "border-indigo-500",
    bgImage: "/educapro-bg.jpg",
    isExample: true
  },
  {
    id: "podcast",
    logo: logos.podcast,
    name: "PodCast+",
    color: "from-orange-400 to-orange-300",
    bg: "bg-gradient-to-br from-orange-400 to-orange-100",
    button: "bg-orange-500 hover:bg-orange-600",
    placeholder: "Seu e-mail",
    border: "border-orange-500",
    bgImage: "/podcast-bg.jpg",
    isExample: true
  }
]

const SCREENS = ["login", "home"] as const

type Screen = typeof SCREENS[number]

// Hook para URLs de imagens estáveis
const useStableImageURL = (file: File | null) => {
  const [url, setUrl] = useState<string>('');
  
  useEffect(() => {
    if (typeof window === 'undefined' || !file) {
      setUrl('');
      return;
    }
    
    const objectUrl = URL.createObjectURL(file);
    setUrl(objectUrl);
    
    return () => URL.revokeObjectURL(objectUrl);
  }, [file]);
  
  return url;
};

function PhoneMockup({ app, onClick, tilt = 0, hovered = false, onMouseEnter, onMouseLeave }: any) {
  const transform = `rotateZ(${tilt}deg)${hovered ? ' scale(1.07) translateY(-12px)' : ''}`
  
  // Se for um app criado, usa dados reais
  if (!app.isExample) {
    return (
      <div
        className={`relative w-56 sm:w-64 md:w-72 aspect-[9/19] rounded-3xl shadow-2xl border-2 overflow-hidden flex items-center justify-center cursor-pointer transition-all duration-300 group
          ${hovered ? 'border-purple-500 shadow-2xl' : 'border-gray-700'}
        `}
        style={{ minHeight: 280, transform }}
        onClick={onClick}
        onMouseEnter={onMouseEnter}
        onMouseLeave={onMouseLeave}
        title={`Simular o app ${app.nome}`}
      >
        {/* Header personalizado com cor do usuário */}
        <div 
          className="absolute inset-0 z-0"
          style={{ backgroundColor: app.headerColor || '#1e40af' }}
        >
          {/* Logo personalizado */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-40 h-40 bg-white/10 rounded-full flex items-center justify-center backdrop-blur-sm">
              {app.logoFile ? (
                <img 
                  src={URL.createObjectURL(app.logoFile)} 
                  alt="Logo" 
                  className="w-32 h-32 rounded-full object-cover" 
                />
              ) : (
                <svg width="128" height="128" fill="none" viewBox="0 0 24 24" className="text-white">
                  <rect x="3" y="3" width="18" height="18" rx="3" fill="none" stroke="currentColor" strokeWidth="2"/>
                  <rect x="7" y="7" width="6" height="6" rx="1.5" fill="currentColor"/>
                </svg>
              )}
            </div>
          </div>
        </div>
        
        {/* Reflexo/brilho */}
        <div className="absolute left-0 top-0 w-full h-1/3 rounded-t-3xl bg-gradient-to-b from-white/40 to-transparent opacity-30 pointer-events-none z-10" />
        {/* Sombra decorativa */}
        <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-32 h-8 bg-black/40 blur-xl rounded-full z-0" />
        {/* Notch */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-20 h-3 bg-black/30 rounded-b-xl opacity-60 z-20" />
        
        {/* Conteúdo do mockup */}
        <div className="w-full h-full flex flex-col items-center justify-center px-3 sm:px-4 py-4 sm:py-6 z-20">
          <div className="mb-2">
            {app.logoFile ? (
              <img 
                src={URL.createObjectURL(app.logoFile)} 
                alt="Logo" 
                className="w-16 h-16 rounded-full object-cover" 
              />
            ) : (
              <svg width="64" height="64" fill="none" viewBox="0 0 24 24" className="text-white">
                <rect x="3" y="3" width="18" height="18" rx="3" fill="none" stroke="currentColor" strokeWidth="2"/>
                <rect x="7" y="7" width="6" height="6" rx="1.5" fill="currentColor"/>
              </svg>
            )}
          </div>
          <h2 className="text-sm sm:text-base md:text-lg font-bold text-white mb-2 drop-shadow-sm text-center">{app.nome}</h2>
          
          {/* Tela de login fake */}
          <form className="w-full flex flex-col gap-1.5 sm:gap-2">
            <input 
              type="text" 
              placeholder={app.cadastroGratuito ? "E-mail ou CPF" : "E-mail"} 
              className="rounded-lg px-2 sm:px-3 py-1.5 sm:py-2 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-opacity-50 text-xs sm:text-sm" 
              disabled 
            />
            <input 
              type="password" 
              placeholder="Senha" 
              className="rounded-lg px-2 sm:px-3 py-1.5 sm:py-2 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-opacity-50 text-xs sm:text-sm" 
              disabled 
            />
            <button 
              type="button" 
              className="mt-1 sm:mt-2 text-white font-semibold rounded-lg py-1.5 sm:py-2 transition-all bg-purple-600 hover:bg-purple-700 shadow-md opacity-80 text-xs sm:text-sm" 
              disabled
            >
              Entrar
            </button>
          </form>
        </div>
      </div>
    )
  }
  
  // Se for app de exemplo, usa o design original
  return (
    <div
      className={`relative w-56 sm:w-64 md:w-72 aspect-[9/19] rounded-3xl shadow-2xl border-2 overflow-hidden flex items-center justify-center cursor-pointer transition-all duration-300 group
        ${hovered ? `${app.border} shadow-2xl` : 'border-gray-700'}
      `}
      style={{ minHeight: 280, transform }}
      onClick={onClick}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      title={`Simular o app ${app.name}`}
    >
      {/* Imagem de fundo temática */}
      <div className="absolute inset-0 z-0">
        <img src={app.bgImage} alt="Fundo temático" className="w-full h-full object-cover" />
        {/* Overlay escuro para contraste */}
        <div className="absolute inset-0 bg-[#181C2A]/80" />
      </div>
      {/* Reflexo/brilho */}
      <div className="absolute left-0 top-0 w-full h-1/3 rounded-t-3xl bg-gradient-to-b from-white/40 to-transparent opacity-30 pointer-events-none z-10" />
      {/* Sombra decorativa */}
      <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-32 h-8 bg-black/40 blur-xl rounded-full z-0" />
      {/* Notch */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-20 h-3 bg-black/30 rounded-b-xl opacity-60 z-20" />
      <div className="w-full h-full flex flex-col items-center justify-center px-3 sm:px-4 py-4 sm:py-6 z-20">
        <div className="mb-2">{app.logo}</div>
        <h2 className="text-sm sm:text-base md:text-lg font-bold text-white mb-2 drop-shadow-sm text-center">{app.name}</h2>
        {/* Tela de login fake */}
        <form className="w-full flex flex-col gap-1.5 sm:gap-2">
          <input type="text" placeholder={app.placeholder} className="rounded-lg px-2 sm:px-3 py-1.5 sm:py-2 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-opacity-50 text-xs sm:text-sm" disabled />
          <input type="password" placeholder="Senha" className="rounded-lg px-2 sm:px-3 py-1.5 sm:py-2 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-opacity-50 text-xs sm:text-sm" disabled />
          <button type="button" className={`mt-1 sm:mt-2 text-white font-semibold rounded-lg py-1.5 sm:py-2 transition-all ${app.button} shadow-md opacity-80 text-xs sm:text-sm`} disabled>Entrar</button>
        </form>
      </div>
    </div>
  )
}

function AppSimulation({ app, open, onOpenChange }: any) {
  const [screen, setScreen] = useState<Screen>("login")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const router = useRouter()
  
  const nextScreen = () => {
    setScreen("home")
  }
  
  const prevScreen = () => {
    setScreen("login")
  }
  
  // Se for app criado, usa dados reais
  if (!app.isExample) {
    return (
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="max-w-sm sm:max-w-md w-full sm:w-auto p-0 bg-transparent border-0 shadow-none flex items-center justify-center mx-4">
          <motion.div layout className="w-[280px] sm:w-[320px] h-[560px] sm:h-[640px] rounded-[2rem] sm:rounded-[2.5rem] shadow-2xl border-2 border-gray-700 overflow-hidden flex flex-col bg-white"> 
            <AnimatePresence mode="wait">
              {screen === "login" && (
                <motion.div
                  key="login"
                  initial={{ opacity: 0, x: 60 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -60 }}
                  transition={{ duration: 0.4 }}
                  className="flex flex-col items-center justify-center h-full px-4 sm:px-6 md:px-8 relative overflow-hidden"
                >
                  {/* Header personalizado com cor do usuário */}
                  <div 
                    className="absolute inset-0 z-0"
                    style={{ backgroundColor: app.headerColor || '#1e40af' }}
                  >
                    {/* Logo personalizado */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-40 h-40 bg-white/10 rounded-full flex items-center justify-center backdrop-blur-sm">
                        {app.logoFile ? (
                          <img 
                            src={URL.createObjectURL(app.logoFile)} 
                            alt="Logo" 
                            className="w-32 h-32 rounded-full object-cover" 
                          />
                        ) : (
                          <svg width="128" height="128" fill="none" viewBox="0 0 24 24" className="text-white">
                            <rect x="3" y="3" width="18" height="18" rx="3" fill="none" stroke="currentColor" strokeWidth="2"/>
                            <rect x="7" y="7" width="6" height="6" rx="1.5" fill="currentColor"/>
                          </svg>
                        )}
                      </div>
                    </div>
                  </div>
                  
                  <div className="mb-4 z-10">
                    {app.logoFile ? (
                      <img 
                        src={URL.createObjectURL(app.logoFile)} 
                        alt="Logo" 
                        className="w-16 h-16 rounded-full object-cover" 
                      />
                    ) : (
                      <svg width="64" height="64" fill="none" viewBox="0 0 24 24" className="text-white">
                        <rect x="3" y="3" width="18" height="18" rx="3" fill="none" stroke="currentColor" strokeWidth="2"/>
                        <rect x="7" y="7" width="6" height="6" rx="1.5" fill="currentColor"/>
                      </svg>
                    )}
                  </div>
                  <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 mb-2 drop-shadow-sm z-10 text-center">{app.nome}</h2>
                  <form className="w-full flex flex-col gap-2 sm:gap-3 mb-4 z-10" onSubmit={e => { e.preventDefault(); nextScreen(); }}>
                    <input 
                      type="text" 
                      placeholder={app.cadastroGratuito ? "E-mail ou CPF" : "E-mail"} 
                      className="rounded-lg px-3 py-2 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-opacity-50 text-sm sm:text-base" 
                      value={email} 
                      onChange={e => setEmail(e.target.value)} 
                    />
                    <input 
                      type="password" 
                      placeholder="Senha" 
                      className="rounded-lg px-3 py-2 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-opacity-50 text-sm sm:text-base" 
                      value={password} 
                      onChange={e => setPassword(e.target.value)} 
                    />
                    <button 
                      type="submit" 
                      className="mt-2 text-white font-semibold rounded-lg py-2 transition-all bg-purple-600 hover:bg-purple-700 shadow-md text-sm sm:text-base"
                    >
                      Entrar
                    </button>
                  </form>
                  <button className="text-xs text-gray-700 hover:underline z-10" onClick={nextScreen}>Esqueceu a senha?</button>
                </motion.div>
              )}
              
              {screen === "home" && (
                <motion.div
                  key="home"
                  initial={{ opacity: 0, x: 60 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -60 }}
                  transition={{ duration: 0.4 }}
                  className="flex flex-col h-full px-6 py-8 items-center justify-center"
                >
                  {/* Header personalizado */}
                  <div 
                    className="w-full h-32 rounded-xl mb-6 flex items-center justify-center"
                    style={{ backgroundColor: app.headerColor || '#1e40af' }}
                  >
                    <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center">
                      {app.logoFile ? (
                        <img 
                          src={URL.createObjectURL(app.logoFile)} 
                          alt="Logo" 
                          className="w-16 h-16 rounded-full object-cover" 
                        />
                      ) : (
                        <svg width="64" height="64" fill="none" viewBox="0 0 24 24" className="text-white">
                          <rect x="3" y="3" width="18" height="18" rx="3" fill="none" stroke="currentColor" strokeWidth="2"/>
                          <rect x="7" y="7" width="6" height="6" rx="1.5" fill="currentColor"/>
                        </svg>
                      )}
                    </div>
                  </div>
                  
                  <h2 className="text-xl font-bold mb-4 text-gray-900">Bem-vindo ao {app.nome}!</h2>
                  
                  {/* Banners */}
                  {app.banners && app.banners.length > 0 && (
                    <div className="w-full mb-4">
                      <h3 className="text-sm font-medium text-gray-700 mb-2">Banners</h3>
                      <div className="space-y-2">
                        {app.banners.map((banner: any, idx: number) => (
                          <div key={idx} className="w-full h-16 bg-gray-100 rounded-lg flex items-center justify-center text-xs text-gray-500">
                            Banner {idx + 1}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                  
                  {/* Produtos */}
                  {app.tipoOferta && (
                    <div className="w-full mb-4">
                      <h3 className="text-sm font-medium text-gray-700 mb-2">Produto</h3>
                      <div className="w-full h-20 bg-gray-100 rounded-lg flex items-center justify-center text-xs text-gray-500">
                        {app.tipoOferta === 'produto_unico' ? 'Produto Único' : 'Múltiplos Produtos'}
                      </div>
                    </div>
                  )}
                  
                  <button className="mb-4 text-blue-600 underline" onClick={prevScreen}>Voltar ao login</button>
                  <button className="text-gray-700 underline" onClick={() => onOpenChange(false)}>Fechar</button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </DialogContent>
      </Dialog>
    )
  }
  
  // Se for app de exemplo, usa a simulação original
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-sm sm:max-w-md w-full sm:w-auto p-0 bg-transparent border-0 shadow-none flex items-center justify-center mx-4">
        <motion.div layout className={`w-[280px] sm:w-[320px] h-[560px] sm:h-[640px] rounded-[2rem] sm:rounded-[2.5rem] shadow-2xl border-2 border-gray-700 overflow-hidden flex flex-col ${app.bg}`}> 
          <AnimatePresence mode="wait">
            {screen === "login" && (
              <motion.div
                key="login"
                initial={{ opacity: 0, x: 60 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -60 }}
                transition={{ duration: 0.4 }}
                className="flex flex-col items-center justify-center h-full px-4 sm:px-6 md:px-8 relative overflow-hidden"
              >
                {/* Imagem de fundo temática */}
                <div className="absolute inset-0 z-0">
                  <img src={app.bgImage} alt="Fundo temático" className="w-full h-full object-cover" />
                  {/* Overlay escuro para contraste */}
                  <div className="absolute inset-0 bg-[#181C2A]/80" />
                </div>
                <div className="mb-4 z-10">{app.logo}</div>
                <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 mb-2 drop-shadow-sm z-10 text-center">{app.name}</h2>
                <form className="w-full flex flex-col gap-2 sm:gap-3 mb-4 z-10" onSubmit={e => { e.preventDefault(); nextScreen(); }}>
                  <input type="text" placeholder={app.placeholder} className="rounded-lg px-3 py-2 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-opacity-50 text-sm sm:text-base" value={email} onChange={e => setEmail(e.target.value)} />
                  <input type="password" placeholder="Senha" className="rounded-lg px-3 py-2 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-opacity-50 text-sm sm:text-base" value={password} onChange={e => setPassword(e.target.value)} />
                  <button type="submit" className={`mt-2 text-white font-semibold rounded-lg py-2 transition-all ${app.button} shadow-md text-sm sm:text-base`}>Entrar</button>
                </form>
                <button className="text-xs text-gray-700 hover:underline z-10" onClick={nextScreen}>Esqueceu a senha?</button>
              </motion.div>
            )}
            
            {screen === "home" && (
              <motion.div
                key="home"
                initial={{ opacity: 0, x: 60 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -60 }}
                transition={{ duration: 0.4 }}
                className="flex flex-col h-full px-6 py-8 items-center justify-center"
              >
                <div className="mb-2">{app.logo}</div>
                <h2 className="text-lg font-bold mb-1 text-gray-900">{app.name}</h2>
                <div className="mb-4 text-gray-700 text-sm">Bem-vindo ao app de demonstração!</div>
                <button className="mb-2 text-blue-600 underline" onClick={prevScreen}>Voltar ao login</button>
                <button className="text-gray-700 underline" onClick={() => onOpenChange(false)}>Fechar</button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </DialogContent>
    </Dialog>
  )
}

export default function DemoPage() {
  const [open, setOpen] = useState(false)
  const [selected, setSelected] = useState<number | null>(null)
  const [hovered, setHovered] = useState<number | null>(null)
  const [isMobile, setIsMobile] = useState(false)
  const [appsCriados, setAppsCriados] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768)
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  // Carregar apps criados do localStorage
  useEffect(() => {
    const loadApps = () => {
      try {
        const savedApps = localStorage.getItem('appsCriados')
        if (savedApps) {
          const parsedApps = JSON.parse(savedApps)
          setAppsCriados(parsedApps)
        }
      } catch (error) {
        console.error('Erro ao carregar apps:', error)
      } finally {
        setLoading(false)
      }
    }

    loadApps()
    
    // Listener para mudanças no localStorage
    const handleStorageChange = () => {
      loadApps()
    }
    
    window.addEventListener('storage', handleStorageChange)
    
    // Polling para detectar mudanças (fallback)
    const interval = setInterval(loadApps, 1000)
    
    return () => {
      window.removeEventListener('storage', handleStorageChange)
      clearInterval(interval)
    }
  }, [])

  // Determinar quais apps mostrar
  const appsToShow = appsCriados.length > 0 ? appsCriados : EXAMPLE_APPS

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center relative overflow-hidden px-2 py-8">
      {/* Top Bar/Header */}
      <header className="fixed top-0 left-0 w-full h-14 sm:h-16 flex items-center justify-between px-4 sm:px-6 z-20 bg-[#0B0C1C] border-b border-[#181C2A]">
        <div className="flex items-center gap-2">
          <a href="/" className="flex items-center gap-2 group">
            <div className="h-14 flex items-center justify-center">
              <img src="/minhalogotopo.png" alt="Logo MaxApp" className="h-14 object-contain" />
            </div>
          </a>
        </div>
        <div className="flex items-center gap-2">
          <button
            className="flex items-center gap-1 text-gray-200 hover:text-white px-2 py-1 rounded transition-colors text-sm sm:text-base"
            onClick={() => window.history.back()}
          >
            <svg width="16" height="16" fill="none" viewBox="0 0 24 24"><path d="M15 19l-7-7 7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
            <span className="hidden sm:inline">Voltar</span>
          </button>
          <button className="ml-2 sm:ml-4 border border-[#8241F9] text-[#8241F9] hover:bg-[#8241F9]/10 px-3 sm:px-5 py-1.5 rounded transition-colors font-medium text-sm sm:text-base">Login</button>
        </div>
      </header>
      
      {/* Espaço para header fixo */}
      <div className="h-14 sm:h-16 w-full" />
      
      {/* Fundo premium animado com shapes decorativos */}
      <div className="absolute inset-0 -z-10 animate-gradient bg-gradient-to-br from-[#181C2A] via-[#232946] to-[#0F1021]" style={{backgroundSize:'200% 200%'}} />
      <div className="absolute inset-0 pointer-events-none -z-10">
        <svg className="w-full h-full opacity-10" viewBox="0 0 1440 320"><defs><radialGradient id="g1" cx="50%" cy="50%" r="80%"><stop offset="0%" stopColor="#8241F9"/><stop offset="100%" stopColor="transparent"/></radialGradient></defs><circle cx="70%" cy="30%" r="400" fill="url(#g1)"/></svg>
        <svg className="absolute right-0 top-0 opacity-20" width="200" height="200"><circle cx="100" cy="100" r="80" fill="#34D399"/></svg>
        <svg className="absolute left-0 bottom-0 opacity-10" width="180" height="180"><rect width="180" height="180" rx="90" fill="#6366F1"/></svg>
      </div>
      
      {/* Hero Section centralizada e compacta */}
      <div className="flex flex-col items-center justify-center w-full max-w-2xl mx-auto mt-4 mb-8 md:mb-10 px-4 sm:px-6">
        <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-extrabold mb-3 md:mb-4 text-center drop-shadow-lg bg-gradient-to-r from-[#8241F9] via-[#a884fa] to-[#8241F9] bg-clip-text text-transparent leading-tight">
          {appsCriados.length > 0 ? 'Seus Apps Personalizados' : 'Demonstração Interativa de App para Infoprodutos'}
        </h1>
        <h2 className="text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl text-indigo-200 mb-2 md:mb-3 text-center font-medium">
          {appsCriados.length > 0 ? 'Teste seus apps criados no dashboard!' : 'Veja, clique e navegue como se fosse um app real!'}
        </h2>
        <p className="text-gray-300 text-center max-w-sm sm:max-w-md md:max-w-lg mx-auto text-xs sm:text-sm md:text-base leading-relaxed">
          {appsCriados.length > 0 
            ? 'Clique em qualquer app para simular a experiência completa, desde o login até o conteúdo personalizado.'
            : 'Esta página demonstra, de forma visual e interativa, como será a experiência do seu usuário em um app personalizado para cursos, podcasts ou conteúdos digitais. Clique em um mockup para simular a navegação real do app.'
          }
        </p>
      </div>
      
      {/* Loading state */}
      {loading && (
        <div className="flex items-center justify-center mb-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-500"></div>
          <span className="ml-2 text-gray-300">Carregando apps...</span>
        </div>
      )}
      
      {/* Mockups */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8 items-center justify-center mb-8 w-full max-w-4xl px-4 sm:px-6">
        {appsToShow.map((app, idx) => (
          <PhoneMockup
            key={app.id || app.name}
            app={app}
            tilt={isMobile ? 0 : (idx === 0 ? -8 : idx === 2 ? 8 : 0)}
            onClick={() => { setSelected(idx); setOpen(true); }}
            hovered={hovered === idx}
            onMouseEnter={() => setHovered(idx)}
            onMouseLeave={() => setHovered(null)}
          />
        ))}
      </div>
      
      {/* Modal de simulação do app */}
      {selected !== null && (
        <AppSimulation
          app={appsToShow[selected]}
          open={open}
          onOpenChange={(v: boolean) => {
            setOpen(v)
            if (!v) setTimeout(() => setSelected(null), 300)
          }}
        />
      )}
      
      {/* Rodapé */}
      <footer className="mt-8 sm:mt-12 text-center text-gray-400 text-xs sm:text-sm max-w-2xl px-4 sm:px-6">
        <div className="mb-3 sm:mb-4">
          {appsCriados.length > 0 
            ? 'Esta é uma demonstração dos seus apps criados. Clique em qualquer um para testar a experiência completa.'
            : 'Esta é uma página de demonstração. Nenhum dado é real ou será salvo.'
          }
        </div>
        <a
          href="/registro"
          className="inline-block mt-2 px-4 sm:px-5 py-2 sm:py-3 rounded-full bg-[#8241F9] text-white hover:bg-[#a884fa] transition-colors font-medium text-xs sm:text-sm shadow-sm min-h-[40px] flex items-center justify-center"
          style={{textDecoration: 'none'}}
        >
          Crie seu próprio app agora mesmo →
        </a>
      </footer>
    </div>
  )
} 