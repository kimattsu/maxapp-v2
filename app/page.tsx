"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Smartphone,
  Zap,
  Users,
  BookOpen,
  Headphones,
  MessageSquare,
  Check,
  ChevronDown,
  Play,
  ArrowRight,
  Sparkles,
  Target,
  TrendingUp,
  Star,
  Crown,
  Gem,
  Rocket,
  Store,
  Bell,
  Globe,
  Mic,
  Shield,
} from "lucide-react"
import Link from "next/link"
import React, { useState, useCallback } from "react"

export default function MaxAppLanding() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const handleSelectPlan = useCallback((plano: "49.90" | "97.00") => {
    if (typeof window === "undefined") return

    try {
      localStorage.setItem("appmax_plano_selecionado", plano)

      const usuarioLogadoRaw = localStorage.getItem("appmax_usuario_logado")
      if (usuarioLogadoRaw) {
        try {
          const usuarioLogado = JSON.parse(usuarioLogadoRaw) || {}
          usuarioLogado.plano = plano
          localStorage.setItem("appmax_usuario_logado", JSON.stringify(usuarioLogado))

          if (usuarioLogado.email) {
            const usuariosSalvos = localStorage.getItem("appmax_usuarios")
            if (usuariosSalvos) {
              try {
                const usuarios = JSON.parse(usuariosSalvos)
                if (Array.isArray(usuarios)) {
                  const usuarioIndex = usuarios.findIndex((u: any) => u.email === usuarioLogado.email)
                  if (usuarioIndex !== -1) {
                    usuarios[usuarioIndex] = {
                      ...usuarios[usuarioIndex],
                      plano,
                    }
                    localStorage.setItem("appmax_usuarios", JSON.stringify(usuarios))
                  }
                }
              } catch (error) {
                console.error("Erro ao atualizar plano do usuário:", error)
              }
            }
          }
        } catch (error) {
          console.error("Erro ao atualizar plano logado:", error)
        }
      }

      const nomePlano = plano === "49.90" ? "Popular (R$ 49,90)" : "Premium (R$ 97,00)"
      alert(`Plano ${nomePlano} selecionado! Faça login para continuar.`)
    } catch (error) {
      console.error("Erro ao selecionar plano:", error)
    }
  }, [])
  
  return (
    <div className="min-h-screen" style={{ backgroundColor: "#0B0C20" }}>
      {/* Navbar */}
      <nav
        className="fixed top-0 w-full z-50 backdrop-blur-md border-b border-white/10"
        style={{ backgroundColor: "rgba(11, 12, 32, 0.8)" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <div
                className="h-14 flex items-center justify-center"
              >
                <img src="/minhalogotopo.png" alt="Logo MaxApp" className="h-14 object-contain" />
              </div>
            </div>

            {/* Desktop Menu */}
            <div className="hidden lg:flex items-center space-x-8">
              <a
                href="#inicio"
                style={{ color: "#C3C7DB" }}
                className="hover:text-white transition-colors cursor-pointer"
                onClick={e => {
                  e.preventDefault();
                  const el = document.getElementById('inicio');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                Início
              </a>
              <a
                href="#integracoes"
                style={{ color: "#C3C7DB" }}
                className="hover:text-white transition-colors cursor-pointer"
                onClick={e => {
                  e.preventDefault();
                  const el = document.getElementById('integracoes');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                Integrações
              </a>
              <a
                href="#recursos"
                style={{ color: "#C3C7DB" }}
                className="hover:text-white transition-colors cursor-pointer"
                onClick={e => {
                  e.preventDefault();
                  const el = document.getElementById('recursos');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                Recursos
              </a>
              <a
                href="#planos"
                style={{ color: "#C3C7DB" }}
                className="hover:text-white transition-colors cursor-pointer"
                onClick={e => {
                  e.preventDefault();
                  const el = document.getElementById('planos');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                Planos
              </a>
              <a
                href="#depoimentos"
                style={{ color: "#C3C7DB" }}
                className="hover:text-white transition-colors cursor-pointer"
                onClick={e => {
                  e.preventDefault();
                  const el = document.getElementById('depoimentos');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                Depoimentos
              </a>
              <a
                href="#faq"
                style={{ color: "#C3C7DB" }}
                className="hover:text-white transition-colors cursor-pointer"
                onClick={e => {
                  e.preventDefault();
                  const el = document.getElementById('faq');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                FAQ
              </a>
            </div>

            {/* Desktop Buttons */}
            <div className="hidden md:flex items-center space-x-4">
              <Link href="/login">
                <Button variant="ghost" className="text-gray-300 hover:text-white" style={{ color: "#C3C7DB" }}>
                  Login
                </Button>
              </Link>
              <Link href="/registro">
                <Button variant="outline" className="text-white px-6 border-white/20" style={{ borderColor: '#8241F9', color: '#8241F9' }}>
                  Registre-se
                </Button>
              </Link>
              <Link href="/login">
                <Button
                  className="text-white px-6"
                  style={{ backgroundColor: "#8241F9" }}
                  onMouseEnter={(e) => ((e.currentTarget as HTMLButtonElement).style.backgroundColor = "#5E32D3")}
                  onMouseLeave={(e) => ((e.currentTarget as HTMLButtonElement).style.backgroundColor = "#8241F9")}
                >
                  Criar Meu App Agora
                </Button>
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center space-x-2">
              <Link href="/login">
                <Button variant="ghost" size="sm" className="text-gray-300 hover:text-white" style={{ color: "#C3C7DB" }}>
                  Login
                </Button>
              </Link>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="text-gray-300 hover:text-white transition-colors p-2"
                aria-label="Menu"
              >
                <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  {mobileMenuOpen ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden border-t border-white/10 bg-black/50 backdrop-blur-md">
              <div className="px-2 pt-2 pb-3 space-y-1">
                <a
                  href="#inicio"
                  style={{ color: "#C3C7DB" }}
                  className="block px-3 py-2 text-base font-medium hover:text-white transition-colors cursor-pointer"
                  onClick={e => {
                    e.preventDefault();
                    const el = document.getElementById('inicio');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                    setMobileMenuOpen(false);
                  }}
                >
                  Início
                </a>
                <a
                  href="#integracoes"
                  style={{ color: "#C3C7DB" }}
                  className="block px-3 py-2 text-base font-medium hover:text-white transition-colors cursor-pointer"
                  onClick={e => {
                    e.preventDefault();
                    const el = document.getElementById('integracoes');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                    setMobileMenuOpen(false);
                  }}
                >
                  Integrações
                </a>
                <a
                  href="#recursos"
                  style={{ color: "#C3C7DB" }}
                  className="block px-3 py-2 text-base font-medium hover:text-white transition-colors cursor-pointer"
                  onClick={e => {
                    e.preventDefault();
                    const el = document.getElementById('recursos');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                    setMobileMenuOpen(false);
                  }}
                >
                  Recursos
                </a>
                <a
                  href="#planos"
                  style={{ color: "#C3C7DB" }}
                  className="block px-3 py-2 text-base font-medium hover:text-white transition-colors cursor-pointer"
                  onClick={e => {
                    e.preventDefault();
                    const el = document.getElementById('planos');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                    setMobileMenuOpen(false);
                  }}
                >
                  Planos
                </a>
                <a
                  href="#depoimentos"
                  style={{ color: "#C3C7DB" }}
                  className="block px-3 py-2 text-base font-medium hover:text-white transition-colors cursor-pointer"
                  onClick={e => {
                    e.preventDefault();
                    const el = document.getElementById('depoimentos');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                    setMobileMenuOpen(false);
                  }}
                >
                  Depoimentos
                </a>
                <a
                  href="#faq"
                  style={{ color: "#C3C7DB" }}
                  className="block px-3 py-2 text-base font-medium hover:text-white transition-colors cursor-pointer"
                  onClick={e => {
                    e.preventDefault();
                    const el = document.getElementById('faq');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                    setMobileMenuOpen(false);
                  }}
                >
                  FAQ
                </a>
                <div className="pt-4 space-y-2">
                  <Link href="/registro" className="block">
                    <Button variant="outline" className="w-full text-white border-white/20" style={{ borderColor: '#8241F9', color: '#8241F9' }}>
                      Registre-se
                    </Button>
                  </Link>
                  <Link href="/login" className="block">
                    <Button
                      className="w-full text-white"
                      style={{ backgroundColor: "#8241F9" }}
                      onMouseEnter={(e) => ((e.currentTarget as HTMLButtonElement).style.backgroundColor = "#5E32D3")}
                      onMouseLeave={(e) => ((e.currentTarget as HTMLButtonElement).style.backgroundColor = "#8241F9")}
                    >
                      Criar Meu App Agora
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section
        id="inicio"
        className="pt-20 md:pt-32 pb-16 md:pb-32 px-4 sm:px-6 lg:px-8 relative overflow-hidden"
        style={{ backgroundColor: "#0B0C20" }}
      >
        <div className="absolute inset-0" style={{ backgroundColor: "#0B0C20" }}></div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-purple-900/10 via-transparent to-transparent"></div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center max-w-5xl mx-auto">
            {/* Video/Content Area - Smaller and above headline */}
            <div className="mb-8 max-w-2xl mx-auto px-4">
              <div className="relative w-full aspect-video rounded-xl overflow-hidden border border-white/10 group hover:border-white/20 transition-all duration-500">
                <video 
                  className="w-full h-full object-cover"
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="auto"
                >
                  <source src="/videapresentacao.mp4" type="video/mp4" />
                  Seu navegador não suporta o elemento de vídeo.
                </video>
              </div>
            </div>

            <h1
              className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-white mb-6 leading-tight px-4"
              style={{ color: "#FFFFFF" }}
            >
              Transforme seus infoprodutos{" "}
              <br className="hidden sm:block" />
              <span className="text-gradient">em App Premium</span>
            </h1>

            {/* Barra com destaque */}
            <div className="mb-8 px-4">
              <div className="inline-block bg-gradient-to-r from-purple-600/20 via-pink-600/20 to-purple-600/20 backdrop-blur-sm border border-purple-500/30 rounded-xl px-6 md:px-8 py-1 md:py-2">
                <p className="text-lg md:text-xl lg:text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-300 to-purple-400 text-center">
                  Aumente suas Vendas em 300%
                </p>
              </div>
            </div>

            <p
              className="text-lg md:text-xl text-gray-300 mb-8 leading-relaxed max-w-2xl mx-auto px-4"
              style={{ color: "#C3C7DB" }}
            >
              Entregue seus cursos, ebooks e mentorias através de aplicativos profissionais. Seus clientes vão amar a experiência premium.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4 mb-8 px-4">
                <div className="flex -space-x-2">
                  <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full border-2 border-white"></div>
                  <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full border-2 border-white"></div>
                  <div className="w-8 h-8 bg-gradient-to-r from-pink-500 to-red-500 rounded-full border-2 border-white"></div>
                </div>
              <div className="text-sm text-gray-400" style={{ color: "#C3C7DB" }}>
                  <span className="text-white font-bold" style={{ color: "#FFFFFF" }}>
                    1.200+
                  </span>{" "}
                  Criadores aumentaram suas vendas
                </div>
              </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12 md:mb-16 px-4 max-w-2xl mx-auto">
                <Link href="/login" className="w-full sm:w-auto">
                  <Button
                    size="lg"
                    className="text-white px-6 sm:px-8 md:px-10 py-3 sm:py-4 md:py-5 text-sm sm:text-base md:text-lg w-full sm:w-auto min-h-[48px] sm:min-h-[56px]"
                    style={{ backgroundColor: "#8241F9" }}
                    onMouseEnter={(e) => ((e.currentTarget as HTMLButtonElement).style.backgroundColor = "#5E32D3")}
                    onMouseLeave={(e) => ((e.currentTarget as HTMLButtonElement).style.backgroundColor = "#8241F9")}
                  >
                    Criar Meu App Agora
                  </Button>
                </Link>
                <Link href="/demo" className="w-full sm:w-auto">
                  <Button
                    variant="outline"
                    size="lg"
                    className="px-6 sm:px-8 md:px-10 py-3 sm:py-4 md:py-5 text-sm sm:text-base md:text-lg border-white/20 text-white hover:bg-white/10 hover:text-purple-400 bg-transparent w-full sm:w-auto min-h-[48px] sm:min-h-[56px]"
                    style={{ color: "#FFFFFF" }}
                    onMouseEnter={(e) => ((e.currentTarget as HTMLButtonElement).style.color = "#A78BFA")}
                    onMouseLeave={(e) => ((e.currentTarget as HTMLButtonElement).style.color = "#FFFFFF")}
                  >
                    Ver Demonstração
                  </Button>
                </Link>
            </div>
          </div>

          {/* Stats Row - RESPONSIVE VERSION */}
          <div className="mt-12 md:mt-20 pt-8 md:pt-12">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
              {/* Stat 1 - 3 min */}
              <div className="group relative">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-500"></div>
                <div className="relative bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl border border-white/10 rounded-2xl p-4 md:p-6 group-hover:scale-105 transition-all duration-500">
                  {/* Icon */}
                  <div className="flex items-center justify-center mb-3 md:mb-4">
                    <div className="relative">
                      <div className="w-10 h-10 md:w-12 md:h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                        <Zap className="w-5 h-5 md:w-6 md:h-6 text-white" />
                      </div>
                      <div className="absolute -top-1 -right-1 w-3 h-3 md:w-4 md:h-4 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full animate-pulse"></div>
                    </div>
                  </div>

                  {/* Number */}
                  <div className="text-center mb-2">
                    <span className="text-2xl md:text-3xl lg:text-4xl font-bold text-gradient">
                      3 min
                    </span>
                  </div>

                  {/* Description */}
                  <p
                    className="text-center text-xs md:text-sm text-gray-300 leading-relaxed"
                    style={{ color: "#C3C7DB" }}
                  >
                    Para transformar qualquer infoproduto
                  </p>

                  {/* Badge */}
                  <div className="flex items-center justify-center mt-2 md:mt-3">
                    <div className="inline-flex items-center space-x-1 bg-blue-500/20 text-blue-300 px-2 md:px-3 py-1 rounded-full text-xs border border-blue-500/30">
                      <Star className="w-2.5 h-2.5 md:w-3 md:h-3 fill-current" />
                      <span className="text-xs">Velocidade Recorde</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Stat 2 - 0 código */}
              <div className="group relative">
                <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-500"></div>
                <div className="relative bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl border border-white/10 rounded-2xl p-4 md:p-6 group-hover:scale-105 transition-all duration-500">
                  {/* Icon */}
                  <div className="flex items-center justify-center mb-3 md:mb-4">
                    <div className="relative">
                      <div className="w-10 h-10 md:w-12 md:h-12 bg-gradient-to-r from-purple-500 to-pink-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                        <Sparkles className="w-5 h-5 md:w-6 md:h-6 text-white" />
                      </div>
                      <div className="absolute -top-1 -right-1 w-3 h-3 md:w-4 md:h-4 bg-gradient-to-r from-green-400 to-emerald-400 rounded-full animate-pulse"></div>
                    </div>
                  </div>

                  {/* Number */}
                  <div className="text-center mb-2">
                    <span className="text-2xl md:text-3xl lg:text-4xl font-bold text-gradient">
                      0 código
                    </span>
                  </div>

                  {/* Description */}
                  <p
                    className="text-center text-xs md:text-sm text-gray-300 leading-relaxed"
                    style={{ color: "#C3C7DB" }}
                  >
                    Você não precisa saber programar
                  </p>

                  {/* Badge */}
                  <div className="flex items-center justify-center mt-2 md:mt-3">
                    <div className="inline-flex items-center space-x-1 bg-purple-500/20 text-purple-300 px-2 md:px-3 py-1 rounded-full text-xs border border-purple-500/30">
                      <Crown className="w-2.5 h-2.5 md:w-3 md:h-3 fill-current" />
                      <span className="text-xs">100% No-Code</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Stat 3 - ∞ possibilidades */}
              <div className="group relative">
                <div className="absolute inset-0 bg-gradient-to-r from-pink-500/10 to-red-500/10 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-500"></div>
                <div className="relative bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl border border-white/10 rounded-2xl p-4 md:p-6 group-hover:scale-105 transition-all duration-500">
                  {/* Icon */}
                  <div className="flex items-center justify-center mb-3 md:mb-4">
                    <div className="relative">
                      <div className="w-10 h-10 md:w-12 md:h-12 bg-gradient-to-r from-pink-500 to-red-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                        <Target className="w-5 h-5 md:w-6 md:h-6 text-white" />
                      </div>
                      <div className="absolute -top-1 -right-1 w-3 h-3 md:w-4 md:h-4 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full animate-pulse"></div>
                    </div>
                  </div>

                  {/* Number */}
                  <div className="text-center mb-2">
                    <span className="text-2xl md:text-3xl lg:text-4xl font-bold text-gradient">
                      ∞ possibilidades
                    </span>
                  </div>

                  {/* Description */}
                  <p
                    className="text-center text-xs md:text-sm text-gray-300 leading-relaxed"
                    style={{ color: "#C3C7DB" }}
                  >
                    De entregar seus produtos
                  </p>

                  {/* Badge */}
                  <div className="flex items-center justify-center mt-2 md:mt-3">
                    <div className="inline-flex items-center space-x-1 bg-pink-500/20 text-pink-300 px-2 md:px-3 py-1 rounded-full text-xs border border-pink-500/30">
                      <Gem className="w-2.5 h-2.5 md:w-3 md:h-3 fill-current" />
                      <span className="text-xs">Potencial Ilimitado</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Como Funciona Section */}
      <section className="py-8 md:py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden" style={{ backgroundColor: "#10122D" }}>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6" style={{ color: "#FFFFFF" }}>
              Como funciona?
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto" style={{ color: "#C3C7DB" }}>
              Transformar seu infoproduto em app profissional nunca foi tão fácil.<br />
              Basta seguir estes passos simples:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {/* Passo 1 */}
            <div className="bg-[#181A2A] border border-white/10 rounded-2xl p-8 hover:border-[#8241F9]/50 transition-all duration-300 hover:scale-105">
              <div className="flex items-center justify-between mb-6">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold text-xl" style={{ background: "linear-gradient(135deg, #6a1bea 0%, #d01eff 100%)" }}>
                  1
                </div>
              </div>
              <h3 className="text-2xl font-bold text-white mb-4" style={{ color: "#FFFFFF" }}>
                Escolha seu produto
              </h3>
              <p className="text-gray-300 leading-relaxed" style={{ color: "#C3C7DB" }}>
                Conecte sua conta do Hotmart, Kiwify ou outra plataforma e selecione os produtos que deseja transformar em app.
              </p>
            </div>

            {/* Passo 2 */}
            <div className="bg-[#181A2A] border border-white/10 rounded-2xl p-8 hover:border-[#8241F9]/50 transition-all duration-300 hover:scale-105">
              <div className="flex items-center justify-between mb-6">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold text-xl" style={{ background: "linear-gradient(135deg, #6a1bea 0%, #d01eff 100%)" }}>
                  2
                </div>
              </div>
              <h3 className="text-2xl font-bold text-white mb-4" style={{ color: "#FFFFFF" }}>
                Personalize seu app
              </h3>
              <p className="text-gray-300 leading-relaxed" style={{ color: "#C3C7DB" }}>
                Escolha cores, logos e configurações. Nossa plataforma cria o design perfeito para sua marca ou produto.
              </p>
            </div>

            {/* Passo 3 */}
            <div className="bg-[#181A2A] border border-white/10 rounded-2xl p-8 hover:border-[#8241F9]/50 transition-all duration-300 hover:scale-105">
              <div className="flex items-center justify-between mb-6">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold text-xl" style={{ background: "linear-gradient(135deg, #6a1bea 0%, #d01eff 100%)" }}>
                  3
                </div>
              </div>
              <h3 className="text-2xl font-bold text-white mb-4" style={{ color: "#FFFFFF" }}>
                Publique e venda
              </h3>
              <p className="text-gray-300 leading-relaxed" style={{ color: "#C3C7DB" }}>
                Seu app é publicado como PWA, facilitando o acesso e permitindo que seus alunos ou usuários baixem e comecem a usar imediatamente.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Future of Apps Section - RESPONSIVE VERSION */}
      <section
        id="recursos"
        className="py-8 md:py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden"
        style={{ backgroundColor: "#10122D" }}
      >
        {/* Background Elements */}
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/5 via-transparent to-blue-900/5"></div>
        <div className="absolute top-10 md:top-20 left-5 md:left-10 w-48 h-48 md:w-72 md:h-72 bg-gradient-to-r from-purple-500/10 to-blue-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 md:bottom-20 right-5 md:right-10 w-64 h-64 md:w-96 md:h-96 bg-gradient-to-r from-pink-500/10 to-purple-500/10 rounded-full blur-3xl"></div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-12 md:mb-20">
            <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-purple-600/20 to-blue-600/20 rounded-full px-4 md:px-6 py-2 md:py-3 mb-6 md:mb-8 border border-purple-500/30">
              <Crown className="w-4 h-4 md:w-5 md:h-5 text-purple-400" />
              <span className="text-purple-300 font-medium text-sm md:text-base">Tecnologia Premium</span>
            </div>

            <h2
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 md:mb-8 px-4"
              style={{ color: "#FFFFFF" }}
            >
              Leve o seu Produto Digital a outro nível
            </h2>
            <p
              className="text-lg md:text-xl lg:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed px-4"
              style={{ color: "#C3C7DB" }}
            >
              Com o MaxApp, você entrega muito mais do que conteúdo. Você entrega uma experiência profissional,
              personalizada e escalável — direto na palma da mão do seu público.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-12 md:mb-20">
            {/* Card 1 - Personalização Total */}
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
              <div className="relative bg-gradient-to-br from-[#1A1B3A] to-[#15152D] border border-white/5 rounded-2xl p-6 hover:border-purple-500/30 transition-all duration-500 h-full">
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-gradient-to-br from-purple-600 to-pink-600 flex-shrink-0">
                    <Sparkles className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-white mb-2">Personalização Total</h3>
                    <p className="text-gray-400 text-sm leading-relaxed">
                      Personalize seu app, sua marca. Ajuste cores, logo, idioma e todo conteudo para tranformar seu infoproduto em uma experiência premium.
                    </p>
                  </div>
                </div>
                <div className="pt-4 border-t border-white/5">
                  <div className="flex items-center">
                    <span className="text-purple-400 text-sm font-medium">Marca única</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Card 2 - Chat e Suporte */}
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
              <div className="relative bg-gradient-to-br from-[#1A1B3A] to-[#15152D] border border-white/5 rounded-2xl p-6 hover:border-purple-500/30 transition-all duration-500 h-full">
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-gradient-to-br from-blue-600 to-cyan-600 flex-shrink-0">
                    <MessageSquare className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-white mb-2">Chat e Suporte em Tempo Real</h3>
                    <p className="text-gray-400 text-sm leading-relaxed">
                      Conecte-se com seus usuários através de chat integrado e resolva dúvidas instantaneamente
                    </p>
                  </div>
                </div>
                <div className="pt-4 border-t border-white/5">
                  <div className="flex items-center">
                    <span className="text-blue-400 text-sm font-medium">Suporte premium</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Card 3 - Notificações Push */}
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-br from-green-500/20 to-emerald-500/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
              <div className="relative bg-gradient-to-br from-[#1A1B3A] to-[#15152D] border border-white/5 rounded-2xl p-6 hover:border-purple-500/30 transition-all duration-500 h-full">
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-gradient-to-br from-green-600 to-emerald-600 flex-shrink-0">
                    <Bell className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-white mb-2">Notificações Push Inteligentes</h3>
                    <p className="text-gray-400 text-sm leading-relaxed">
                      Mantenha seus usuários engajados com notificações personalizadas
                    </p>
                  </div>
                </div>
                <div className="pt-4 border-t border-white/5">
                  <div className="flex items-center">
                    <span className="text-green-400 text-sm font-medium">Engajamento garantido</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Card 4 - Analytics Avançado */}
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-br from-orange-500/20 to-yellow-500/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
              <div className="relative bg-gradient-to-br from-[#1A1B3A] to-[#15152D] border border-white/5 rounded-2xl p-6 hover:border-purple-500/30 transition-all duration-500 h-full">
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-gradient-to-br from-orange-600 to-yellow-600 flex-shrink-0">
                    <TrendingUp className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-white mb-2">Analytics Avançado</h3>
                    <p className="text-gray-400 text-sm leading-relaxed">
                      Acompanhe o desempenho do seu app em tempo real com métricas detalhadas
                    </p>
                  </div>
                </div>
                <div className="pt-4 border-t border-white/5">
                  <div className="flex items-center">
                    <span className="text-orange-400 text-sm font-medium">Dados precisos</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Card 5 - Integrações */}
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-br from-pink-500/20 to-rose-500/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
              <div className="relative bg-gradient-to-br from-[#1A1B3A] to-[#15152D] border border-white/5 rounded-2xl p-6 hover:border-purple-500/30 transition-all duration-500 h-full">
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-gradient-to-br from-pink-600 to-rose-600 flex-shrink-0">
                    <Globe className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-white mb-2">Integrações Ilimitadas</h3>
                    <p className="text-gray-400 text-sm leading-relaxed">
                      Conecte com Hotmart, Kiwify, PerfectPay e muito mais. Automatize seu fluxo de vendas
                    </p>
                  </div>
                </div>
                <div className="pt-4 border-t border-white/5">
                  <div className="flex items-center">
                    <span className="text-pink-400 text-sm font-medium">Automação total</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Card 6 - Segurança */}
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
              <div className="relative bg-gradient-to-br from-[#1A1B3A] to-[#15152D] border border-white/5 rounded-2xl p-6 hover:border-purple-500/30 transition-all duration-500 h-full">
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-gradient-to-br from-emerald-600 to-cyan-600 flex-shrink-0">
                    <Shield className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-white mb-2">Segurança de Nível Empresarial</h3>
                    <p className="text-gray-400 text-sm leading-relaxed">
                      Dados protegidos com criptografia SSL e conformidade com LGPD
                    </p>
                  </div>
                </div>
                <div className="pt-4 border-t border-white/5">
                  <div className="flex items-center">
                    <span className="text-emerald-400 text-sm font-medium">100% seguro</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Solutions Section - PREMIUM VERSION */}
      <section className="py-8 md:py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden" style={{ backgroundColor: "#10122D" }}>
        {/* Premium Background Effects */}
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/5 via-blue-900/5 to-pink-900/5"></div>
        <div className="absolute top-20 right-20 w-80 h-80 bg-gradient-to-r from-purple-500/10 to-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-gradient-to-r from-blue-500/10 to-pink-500/10 rounded-full blur-3xl animate-pulse"></div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-20">
            <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-purple-600/20 to-pink-600/20 rounded-full px-6 py-3 mb-8 border border-purple-500/30">
              <Sparkles className="w-5 h-5 text-purple-400" />
              <span className="text-purple-300 font-medium">Soluções Ilimitadas</span>
            </div>

            <h2 className="text-5xl md:text-6xl font-bold text-white mb-8" style={{ color: "#FFFFFF" }}>
              Feito Pra Quem Vive do Que Ensina
            </h2>
            <p className="text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed" style={{ color: "#C3C7DB" }}>
              O MaxApp foi pensado pra quem transforma conhecimento em valor.
            </p>
          </div>

          {/* Modern Grid Layout - Inspired by Template */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
            {/* Item 01 - Infoprodutores */}
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
              <div className="relative bg-gradient-to-br from-[#1A1B3A] to-[#15152D] border border-white/5 rounded-2xl p-8 hover:border-purple-500/30 transition-all duration-500 h-full">
                <div className="flex items-start gap-6 mb-6">
                  <div className="w-14 h-14 rounded-xl flex items-center justify-center bg-gradient-to-br from-purple-600 to-pink-600 flex-shrink-0">
                    <BookOpen className="w-7 h-7 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-white mb-2">Infoprodutores</h3>
                    <p className="text-gray-400 text-sm leading-relaxed">
                      Transforme seus ebooks e materiais digitais em um aplicativo próprio
                    </p>
                  </div>
                </div>
                <div className="pt-6 border-t border-white/5">
                  <div className="flex items-center justify-between">
                    <span className="text-purple-400 text-sm font-medium">Sua marca própria</span>
                    <ArrowRight className="w-5 h-5 text-purple-400 opacity-50 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                  </div>
                </div>
              </div>
            </div>

            {/* Item 02 - Criadores de Conteúdo */}
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-br from-pink-500/20 to-purple-500/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
              <div className="relative bg-gradient-to-br from-[#1A1B3A] to-[#15152D] border border-white/5 rounded-2xl p-8 hover:border-purple-500/30 transition-all duration-500 h-full">
                <div className="flex items-start gap-6 mb-6">
                  <div className="w-14 h-14 rounded-xl flex items-center justify-center bg-gradient-to-br from-pink-600 to-rose-600 flex-shrink-0">
                    <Users className="w-7 h-7 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-white mb-2">Criadores de Conteúdo</h3>
                    <p className="text-gray-400 text-sm leading-relaxed">
                      Disponibilize suas aulas, vídeos e conteúdos premium de forma segura
                    </p>
                  </div>
                </div>
                <div className="pt-6 border-t border-white/5">
                  <div className="flex items-center justify-between">
                    <span className="text-pink-400 text-sm font-medium">Conteúdo premium</span>
                    <ArrowRight className="w-5 h-5 text-pink-400 opacity-50 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                  </div>
                </div>
              </div>
            </div>

            {/* Item 03 - Mentores e Coaches */}
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
              <div className="relative bg-gradient-to-br from-[#1A1B3A] to-[#15152D] border border-white/5 rounded-2xl p-8 hover:border-purple-500/30 transition-all duration-500 h-full">
                <div className="flex items-start gap-6 mb-6">
                  <div className="w-14 h-14 rounded-xl flex items-center justify-center bg-gradient-to-br from-blue-600 to-cyan-600 flex-shrink-0">
                    <Gem className="w-7 h-7 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-white mb-2">Mentores e Coaches</h3>
                    <p className="text-gray-400 text-sm leading-relaxed">
                      Ofereça seus programas com alto valor e comunicação direta
                    </p>
                  </div>
                </div>
                <div className="pt-6 border-t border-white/5">
                  <div className="flex items-center justify-between">
                    <span className="text-blue-400 text-sm font-medium">Programas premium</span>
                    <ArrowRight className="w-5 h-5 text-blue-400 opacity-50 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                  </div>
                </div>
              </div>
            </div>

            {/* Item 04 - Podcasters */}
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-br from-green-500/20 to-emerald-500/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
              <div className="relative bg-gradient-to-br from-[#1A1B3A] to-[#15152D] border border-white/5 rounded-2xl p-8 hover:border-purple-500/30 transition-all duration-500 h-full">
                <div className="flex items-start gap-6 mb-6">
                  <div className="w-14 h-14 rounded-xl flex items-center justify-center bg-gradient-to-br from-green-600 to-emerald-600 flex-shrink-0">
                    <Mic className="w-7 h-7 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-white mb-2">Podcasters</h3>
                    <p className="text-gray-400 text-sm leading-relaxed">
                      Centralize episódios, extras e materiais exclusivos num app completo
                    </p>
                  </div>
                </div>
                <div className="pt-6 border-t border-white/5">
                  <div className="flex items-center justify-between">
                    <span className="text-green-400 text-sm font-medium">Sua marca própria</span>
                    <ArrowRight className="w-5 h-5 text-green-400 opacity-50 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                  </div>
                </div>
              </div>
            </div>

            {/* Item 05 - Especialistas e Consultores */}
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/20 to-orange-500/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
              <div className="relative bg-gradient-to-br from-[#1A1B3A] to-[#15152D] border border-white/5 rounded-2xl p-8 hover:border-purple-500/30 transition-all duration-500 h-full">
                <div className="flex items-start gap-6 mb-6">
                  <div className="w-14 h-14 rounded-xl flex items-center justify-center bg-gradient-to-br from-yellow-600 to-orange-600 flex-shrink-0">
                    <Crown className="w-7 h-7 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-white mb-2">Especialistas e Consultores</h3>
                    <p className="text-gray-400 text-sm leading-relaxed">
                      Monetize sua experiência com um app próprio e fortaleça sua marca
                    </p>
                  </div>
                </div>
                <div className="pt-6 border-t border-white/5">
                  <div className="flex items-center justify-between">
                    <span className="text-yellow-400 text-sm font-medium">Sua marca própria</span>
                    <ArrowRight className="w-5 h-5 text-yellow-400 opacity-50 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                  </div>
                </div>
              </div>
            </div>

            {/* Item 06 - Comunidade Exclusiva */}
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/20 to-purple-500/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
              <div className="relative bg-gradient-to-br from-[#1A1B3A] to-[#15152D] border border-white/5 rounded-2xl p-8 hover:border-purple-500/30 transition-all duration-500 h-full">
                <div className="flex items-start gap-6 mb-6">
                  <div className="w-14 h-14 rounded-xl flex items-center justify-center bg-gradient-to-br from-indigo-600 to-purple-600 flex-shrink-0">
                    <Sparkles className="w-7 h-7 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-white mb-2">Comunidade Exclusiva</h3>
                    <p className="text-gray-400 text-sm leading-relaxed">
                      Crie uma comunidade exclusiva com fóruns, eventos e suporte premium
                    </p>
                  </div>
                </div>
                <div className="pt-6 border-t border-white/5">
                  <div className="flex items-center justify-between">
                    <span className="text-indigo-400 text-sm font-medium">Exclusividade</span>
                    <ArrowRight className="w-5 h-5 text-indigo-400 opacity-50 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Seção de Integrações */}
      <section id="integracoes" className="py-12 md:py-16 px-4 sm:px-6 lg:px-8 bg-[#13142A]">
        <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-12">Integra com suas plataformas favoritas</h2>
        <div className="overflow-hidden w-full">
          <div className="flex items-center gap-12 animate-marquee whitespace-nowrap" style={{ animation: 'marquee 30s linear infinite' }}>
            {/* Bloco de logos - 1ª vez */}
            {[
              { src: "/logos/kiwify.png", alt: "Kiwify" },
              { src: "/logos/perfectpay.png", alt: "PerfectPay" },
              { src: "/logos/cartpanda.png", alt: "Cartpanda" },
              { src: "/logos/lastlink.png", alt: "Lastlink" },
              { src: "/logos/kirvano.png", alt: "Kirvano" },
              { src: "/logos/cakto.png", alt: "Cakto" },
              { src: "/logos/eduzz.png", alt: "Eduzz" },
              { src: "/logos/hotmart.png", alt: "Hotmart" },
            ].map((logo, idx) => (
              <div key={logo.alt + idx} className="flex flex-col items-center justify-center min-w-[180px]">
                <img src={logo.src} alt={logo.alt} className="h-20 max-h-20 w-auto object-contain mb-4" />
                <span className="text-white font-bold text-base text-center">{logo.alt}</span>
              </div>
            ))}
            {/* Bloco de logos - 2ª vez (duplicado para efeito infinito) */}
            {[
              { src: "/logos/kiwify.png", alt: "Kiwify" },
              { src: "/logos/perfectpay.png", alt: "PerfectPay" },
              { src: "/logos/cartpanda.png", alt: "Cartpanda" },
              { src: "/logos/lastlink.png", alt: "Lastlink" },
              { src: "/logos/kirvano.png", alt: "Kirvano" },
              { src: "/logos/cakto.png", alt: "Cakto" },
              { src: "/logos/eduzz.png", alt: "Eduzz" },
              { src: "/logos/hotmart.png", alt: "Hotmart" },
            ].map((logo, idx) => (
              <div key={logo.alt + 'dup' + idx} className="flex flex-col items-center justify-center min-w-[180px]">
                <img src={logo.src} alt={logo.alt} className="h-20 max-h-20 w-auto object-contain mb-4" />
                <span className="text-white font-bold text-base text-center">{logo.alt}</span>
              </div>
            ))}
          </div>
        </div>
        <style>{`
          @keyframes marquee {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
        `}</style>
      </section>

      {/* Seção de Planos */}
      <section id="planos" className="py-12 md:py-16 px-4 sm:px-6 lg:px-8 bg-[#13142A]">
        <div className="text-center mb-8">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-2">
            Escolha seu <span className="text-gradient">Plano</span>
          </h2>
          <p className="text-lg text-gray-300 mb-8">Escolha o plano ideal para seu negócio crescer com o MaxApp.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 max-w-6xl mx-auto">
          {/* Starter */}
          <div className="bg-[#181A2A] hover:bg-gradient-to-br hover:from-[#1E1B4B] hover:to-[#312E81] border-2 border-[#8B5CF6] rounded-3xl p-6 sm:p-8 flex flex-col items-center relative z-10 shadow-lg shadow-purple-900/20 transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-purple-700/30">
            <span className="absolute -top-5 left-1/2 -translate-x-1/2 bg-[#3B2ED0] text-white text-xs font-bold px-4 py-1 rounded-full shadow flex items-center gap-2 animate-pulse">
              <span role="img" aria-label="fogo">🔥</span> Mais Popular
            </span>
            <h3 className="text-xl font-bold text-white mb-2">Starter</h3>
            <div className="text-3xl font-bold text-white mb-1">R$ 49,90<span className="text-base font-normal">/mês</span></div>
            <p className="text-gray-400 mb-6">Perfeito para começar</p>
            <ul className="text-gray-300 text-sm space-y-2 mb-8 text-left w-full max-w-xs mx-auto">
              <li>✔ 1 aplicativo</li>
              <li>✔ 400 novos usuários por mês</li>
              <li>✔ Produtos ilimitados</li>
              <li>✔ Conteúdos ilimitados</li>
              <li>✔ Posts no feed ilimitados</li>
              <li>✔ Notificações Push ilimitadas</li>
              <li>✔ Posts na comunidade ilimitados</li>
              <li>✔ Suporte WhatsApp</li>
            </ul>
            <button onClick={() => handleSelectPlan("49.90")} className="w-full py-3 rounded-2xl font-bold text-white bg-[#8B5CF6] hover:bg-[#A084E8] transition-all duration-300 shadow hover:shadow-purple-500/30 hover:brightness-110">Começar agora</button>
          </div>
          {/* Pro */}
          <div className="bg-[#181A2A] hover:bg-gradient-to-br hover:from-[#1E1B4B] hover:to-[#312E81] border border-[#2B254A] rounded-3xl p-6 sm:p-8 flex flex-col items-center shadow-lg shadow-black/10 transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-purple-900/20">
            <h3 className="text-xl font-bold text-white mb-2">Pro</h3>
            <div className="text-3xl font-bold text-white mb-1">R$ 97<span className="text-base font-normal">/mês</span></div>
            <p className="text-gray-400 mb-6">Para criadores sérios</p>
            <ul className="text-gray-300 text-sm space-y-2 mb-8 text-left w-full max-w-xs mx-auto">
              <li>✔ 3 aplicativos</li>
              <li>✔ 1000 novos usuários por mês</li>
              <li>✔ Produtos ilimitados</li>
              <li>✔ Conteúdos ilimitados</li>
              <li>✔ Posts no feed ilimitados</li>
              <li>✔ Notificações Push ilimitadas</li>
              <li>✔ Posts na comunidade ilimitados</li>
              <li>✔ Suporte WhatsApp</li>
            </ul>
            <button onClick={() => handleSelectPlan("97.00")} className="w-full py-3 rounded-2xl font-bold text-white bg-[#8B5CF6] hover:bg-[#A084E8] transition-all duration-300 shadow hover:shadow-purple-500/30 hover:brightness-110">Começar Agora</button>
          </div>
          {/* Enterprise */}
          <div className="bg-[#181A2A] hover:bg-gradient-to-br hover:from-[#1E1B4B] hover:to-[#312E81] border border-[#2B254A] rounded-3xl p-6 sm:p-8 flex flex-col items-center shadow-lg shadow-black/10 transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-purple-900/20 sm:col-span-2 lg:col-span-1">
            <h3 className="text-xl font-bold text-white mb-2">Enterprise</h3>
            <p className="text-gray-400 mb-6">Para grandes negócios</p>
            <ul className="text-gray-300 text-sm space-y-2 mb-8 text-left w-full max-w-xs mx-auto">
              <li>✔ 12 aplicativos</li>
              <li>✔ 8000 novos usuários por mês</li>
              <li>✔ Produtos ilimitados</li>
              <li>✔ Conteúdos ilimitados</li>
              <li>✔ Posts no feed ilimitados</li>
              <li>✔ Notificações Push ilimitadas</li>
              <li>✔ Posts na comunidade ilimitados</li>
              <li>✔ Suporte WhatsApp</li>
              <li>✔ Consultoria personalizada</li>
            </ul>
            <button className="w-full py-3 rounded-2xl font-bold text-white bg-[#8B5CF6] hover:bg-[#A084E8] transition-all duration-300 shadow hover:shadow-purple-500/30 hover:brightness-110">Fale conosco</button>
          </div>
        </div>
        <style>{`
          @keyframes fade-up {
            0% { opacity: 0; transform: translateY(32px); }
            100% { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-up {
            animation: fade-up 0.8s cubic-bezier(0.22, 1, 0.36, 1) forwards;
          }
        `}</style>
      </section>

      {/* Seção de Depoimentos */}
      <section id="depoimentos" className="py-12 md:py-16 px-4 sm:px-6 lg:px-8" style={{ backgroundColor: "#0F1129" }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6" style={{ color: "#FFFFFF" }}>
              O que nossos <span className="text-gradient">clientes</span> dizem
            </h2>
            <p className="text-lg text-gray-300 mb-8">Depoimentos reais de quem já transformou seu negócio com o MaxApp</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Depoimento 1 */}
            <div className="bg-gradient-to-br from-purple-900/20 to-blue-900/20 rounded-2xl p-6 border border-purple-500/20 hover:border-purple-400/40 transition-all duration-300">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-r from-purple-500 to-blue-500 flex items-center justify-center text-white font-bold text-lg">
                  M
                </div>
                <div className="ml-4">
                  <h4 className="text-white font-semibold">Maria Silva</h4>
                  <p className="text-gray-400 text-sm">CEO, TechStart</p>
                </div>
              </div>
              <div className="flex mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                ))}
              </div>
              <p className="text-gray-300 leading-relaxed">
                "O MaxApp revolucionou nossa empresa! Conseguimos aumentar nossas vendas em 300% em apenas 3 meses. A plataforma é incrível e o suporte é excepcional."
              </p>
            </div>

            {/* Depoimento 2 */}
            <div className="bg-gradient-to-br from-purple-900/20 to-blue-900/20 rounded-2xl p-6 border border-purple-500/20 hover:border-purple-400/40 transition-all duration-300">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-r from-purple-500 to-blue-500 flex items-center justify-center text-white font-bold text-lg">
                  J
                </div>
                <div className="ml-4">
                  <h4 className="text-white font-semibold">João Santos</h4>
                  <p className="text-gray-400 text-sm">Fundador, DigitalPro</p>
                </div>
              </div>
              <div className="flex mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                ))}
              </div>
              <p className="text-gray-300 leading-relaxed">
                "Nunca pensei que seria tão fácil criar um app profissional. O MaxApp me permitiu focar no que realmente importa: meu negócio. Recomendo para todos!"
              </p>
            </div>

            {/* Depoimento 3 */}
            <div className="bg-gradient-to-br from-purple-900/20 to-blue-900/20 rounded-2xl p-6 border border-purple-500/20 hover:border-purple-400/40 transition-all duration-300">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-r from-purple-500 to-blue-500 flex items-center justify-center text-white font-bold text-lg">
                  A
                </div>
                <div className="ml-4">
                  <h4 className="text-white font-semibold">Ana Costa</h4>
                  <p className="text-gray-400 text-sm">Diretora, Inovatec</p>
                </div>
              </div>
              <div className="flex mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                ))}
              </div>
              <p className="text-gray-300 leading-relaxed">
                "A integração com múltiplas plataformas de pagamento foi um diferencial enorme. Agora atendemos clientes de todo o Brasil com facilidade!"
              </p>
            </div>

            {/* Depoimento 4 */}
            <div className="bg-gradient-to-br from-purple-900/20 to-blue-900/20 rounded-2xl p-6 border border-purple-500/20 hover:border-purple-400/40 transition-all duration-300">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-r from-purple-500 to-blue-500 flex items-center justify-center text-white font-bold text-lg">
                  C
                </div>
                <div className="ml-4">
                  <h4 className="text-white font-semibold">Carlos Lima</h4>
                  <p className="text-gray-400 text-sm">Empreendedor</p>
                </div>
              </div>
              <div className="flex mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                ))}
              </div>
              <p className="text-gray-300 leading-relaxed">
                "O ROI do MaxApp foi impressionante. Em 2 meses já recuperei o investimento e agora tenho uma fonte de receita recorrente fantástica!"
              </p>
            </div>

            {/* Depoimento 5 */}
            <div className="bg-gradient-to-br from-purple-900/20 to-blue-900/20 rounded-2xl p-6 border border-purple-500/20 hover:border-purple-400/40 transition-all duration-300">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-r from-purple-500 to-blue-500 flex items-center justify-center text-white font-bold text-lg">
                  L
                </div>
                <div className="ml-4">
                  <h4 className="text-white font-semibold">Lucas Oliveira</h4>
                  <p className="text-gray-400 text-sm">CEO, StartupX</p>
                </div>
              </div>
              <div className="flex mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                ))}
              </div>
              <p className="text-gray-300 leading-relaxed">
                "A interface é intuitiva e o suporte técnico é de primeira qualidade. Conseguimos lançar nosso app em tempo recorde!"
              </p>
            </div>

            {/* Depoimento 6 */}
            <div className="bg-gradient-to-br from-purple-900/20 to-blue-900/20 rounded-2xl p-6 border border-purple-500/20 hover:border-purple-400/40 transition-all duration-300">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-r from-purple-500 to-blue-500 flex items-center justify-center text-white font-bold text-lg">
                  F
                </div>
                <div className="ml-4">
                  <h4 className="text-white font-semibold">Fernanda Rocha</h4>
                  <p className="text-gray-400 text-sm">Fundadora, EduTech</p>
                </div>
              </div>
              <div className="flex mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                ))}
              </div>
              <p className="text-gray-300 leading-relaxed">
                "O MaxApp transformou completamente nossa estratégia digital. Agora temos um app profissional que nossos alunos adoram!"
              </p>
            </div>
          </div>

          <div className="text-center mt-12">
            <p className="text-gray-400 mb-6">Junte-se a mais de 10.000 empresas que já confiam no MaxApp</p>
            <Link href="/registro">
              <Button
                className="text-white px-8 py-3 text-lg font-semibold"
                style={{ backgroundColor: "#8241F9" }}
                onMouseEnter={(e) => ((e.currentTarget as HTMLButtonElement).style.backgroundColor = "#5E32D3")}
                onMouseLeave={(e) => ((e.currentTarget as HTMLButtonElement).style.backgroundColor = "#8241F9")}
              >
                Comece Agora Mesmo
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-12 md:py-16 px-4 sm:px-6 lg:px-8" style={{ backgroundColor: "#10122D" }}>
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6" style={{ color: "#FFFFFF" }}>
              Perguntas Frequentes
            </h2>
          </div>

          <FAQInteractive />
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-12 md:py-16 px-4 sm:px-6 lg:px-8" style={{ backgroundColor: "#10122D" }}>
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6" style={{ color: "#FFFFFF" }}>
            Pronto para transformar seu{" "}
            <span className="text-gradient">
              infoproduto em app?
            </span>
          </h2>
          <p className="text-xl text-gray-300 mb-8" style={{ color: "#C3C7DB" }}>
            Junte-se a mais de 1.200 criadores que já estão faturando com apps
          </p>
          <Link href="/registro">
            <Button
              size="lg"
              className="text-white px-12 py-4 text-lg"
              style={{ backgroundColor: "#8241F9" }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLButtonElement).style.backgroundColor = "#5E32D3")}
              onMouseLeave={(e) => ((e.currentTarget as HTMLButtonElement).style.backgroundColor = "#8241F9")}
            >
              Criar Meu App Agora
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer
        className="backdrop-blur-sm border-t border-white/10 py-12 px-4 sm:px-6 lg:px-8"
        style={{ backgroundColor: "#10122D" }}
      >
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="h-14 flex items-center justify-center">
                  <img 
                    src="/minhalogorodape.png" 
                    alt="Logo MaxApp" 
                    className="h-14 object-contain"
                  />
                </div>
              </div>
              <p className="text-gray-400" style={{ color: "#C3C7DB" }}>
                Transformando infoprodutos em apps premium desde 2024.
              </p>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4" style={{ color: "#FFFFFF" }}>
                Produto
              </h4>
              <ul className="space-y-2">
                <li>
                  <a
                    href="#recursos"
                    className="text-gray-400 hover:text-white"
                    style={{ color: "#C3C7DB" }}
                    onClick={e => {
                      e.preventDefault();
                      const el = document.getElementById('recursos');
                      if (el) el.scrollIntoView({ behavior: 'smooth' });
                    }}
                  >
                    Recursos
                  </a>
                </li>
                <li>
                  <a
                    href="#planos"
                    className="text-gray-400 hover:text-white"
                    style={{ color: "#C3C7DB" }}
                    onClick={e => {
                      e.preventDefault();
                      const el = document.getElementById('planos');
                      if (el) el.scrollIntoView({ behavior: 'smooth' });
                    }}
                  >
                    Preços
                  </a>
                </li>
                <li>
                  <a
                    href="#integracoes"
                    className="text-gray-400 hover:text-white"
                    style={{ color: "#C3C7DB" }}
                    onClick={e => {
                      e.preventDefault();
                      const el = document.getElementById('integracoes');
                      if (el) el.scrollIntoView({ behavior: 'smooth' });
                    }}
                  >
                    Integrações
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4" style={{ color: "#FFFFFF" }}>
                Suporte
              </h4>
              <ul className="space-y-2">
                <li>
                  <Link href="/ajuda" className="text-gray-400 hover:text-white cursor-pointer transition-colors" style={{ color: "#C3C7DB" }}>
                    Central de Ajuda
                  </Link>
                </li>
                <li>
                  <Link href="/contato" className="text-gray-400 hover:text-white cursor-pointer transition-colors" style={{ color: "#C3C7DB" }}>
                    Contato
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4" style={{ color: "#FFFFFF" }}>
                Legal
              </h4>
              <ul className="space-y-2">
                <li>
                  <Link href="/termos" className="text-gray-400 hover:text-white cursor-pointer transition-colors" style={{ color: "#C3C7DB" }}>
                    Termos de Uso
                  </Link>
                </li>
                <li>
                  <Link href="/privacidade" className="text-gray-400 hover:text-white cursor-pointer transition-colors" style={{ color: "#C3C7DB" }}>
                    Privacidade
                  </Link>
                </li>
                <li>
                  <Link href="/cookies" className="text-gray-400 hover:text-white cursor-pointer transition-colors" style={{ color: "#C3C7DB" }}>
                    Cookies
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/10 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400" style={{ color: "#C3C7DB" }}>
              © 2024 MaxApp. Todos os direitos reservados.
            </p>
            <div className="flex items-center space-x-4 mt-4 md:mt-0">
              <Badge className="bg-green-500/20 text-green-300 border-green-500/30">
                <div className="w-2 h-2 bg-green-400 rounded-full mr-2"></div>
                Todos os sistemas operacionais
              </Badge>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

function FAQInteractive() {
  const faqs = [
    {
      question: "Preciso saber programar para usar o MaxApp?",
      answer:
        "Não! O MaxApp foi criado especificamente para pessoas sem conhecimento técnico. Nossa IA cuida de toda a parte técnica para você.",
    },
    {
      question: "Quanto tempo leva para criar um app?",
      answer:
        "Em média, nossos usuários criam seus apps em menos de 3 minutos. O processo é totalmente automatizado.",
    },
    {
      question: "Como funciona o acesso ao meu app?",
      answer:
        "Seu app funciona como um PWA (Progressive Web App) que pode ser instalado diretamente no celular dos usuários. Eles acessam pelo navegador e podem adicionar à tela inicial como um app nativo.",
    },
    {
      question: "Posso personalizar meu app com minhas cores e logo?",
      answer:
        "Sim! Você tem controle total sobre a aparência do seu app. Pode personalizar cores, logo, domínio próprio e até mesmo o idioma. Seu app terá sua identidade visual única.",
    },
    {
      question: "Posso cancelar a qualquer momento?",
      answer:
        "Claro! Não há fidelidade. Você pode cancelar quando quiser e seus apps continuam funcionando até o fim do período pago.",
    },
  ];
  const [open, setOpen] = useState<number|null>(null);
  return (
    <div className="space-y-4">
      {faqs.map((faq, idx) => (
        <Card key={idx} className="bg-white/5 backdrop-blur-sm border-white/10">
          <CardContent className="p-6">
            <button
              className="flex justify-between items-center w-full cursor-pointer focus:outline-none"
              onClick={() => setOpen(open === idx ? null : idx)}
              aria-expanded={open === idx}
              aria-controls={`faq-answer-${idx}`}
            >
              <h3 className="text-lg font-semibold text-white text-left" style={{ color: "#FFFFFF" }}>
                {faq.question}
              </h3>
              <span className={`transition-transform duration-300 ${open === idx ? "rotate-180" : "rotate-0"}`}>
                <ChevronDown className="w-5 h-5 text-gray-400" />
              </span>
            </button>
            {open === idx && (
              <p
                id={`faq-answer-${idx}`}
                className="text-gray-300 mt-4" style={{ color: "#C3C7DB" }}
              >
                {faq.answer}
              </p>
            )}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
