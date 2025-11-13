"use client"

import Link from "next/link"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { createClient } from "@supabase/supabase-js"

export default function LoginPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const router = useRouter()

  const supabase = (process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY)
    ? createClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
      )
    : null as any

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    // BYPASS TEMPORÁRIO: permite acesso com qualquer e-mail/senha
    // Salvar dados do usuário no localStorage
    if (typeof window !== "undefined") {
      // Buscar dados do usuário pelo email (se existir no localStorage)
      const usuariosSalvos = localStorage.getItem('appmax_usuarios');
      let nomeUsuario = email.split('@')[0]; // Fallback: usar parte do email
      let telefoneUsuario = '';
      let planoUsuario = '';
      let usuariosLista: any[] = [];
      let usuarioIndex = -1;
      
      if (usuariosSalvos) {
        try {
          const usuarios = JSON.parse(usuariosSalvos);
          if (Array.isArray(usuarios)) {
            usuariosLista = usuarios;
            usuarioIndex = usuariosLista.findIndex((u: any) => u.email === email);
            if (usuarioIndex !== -1) {
              const usuario = usuariosLista[usuarioIndex];
              if (usuario.nome) {
                nomeUsuario = usuario.nome;
              }
              if (usuario.telefone) {
                telefoneUsuario = usuario.telefone;
              }
              if (usuario.plano) {
                planoUsuario = usuario.plano;
              }
            }
          }
        } catch (error) {
          console.error('Erro ao buscar usuário:', error);
        }
      }
      
      const planoSelecionadoStorage = localStorage.getItem('appmax_plano_selecionado');
      if (planoSelecionadoStorage) {
        planoUsuario = planoSelecionadoStorage;
        if (usuarioIndex !== -1) {
          usuariosLista[usuarioIndex] = {
            ...usuariosLista[usuarioIndex],
            plano: planoSelecionadoStorage
          };
          localStorage.setItem('appmax_usuarios', JSON.stringify(usuariosLista));
        }
        localStorage.removeItem('appmax_plano_selecionado');
      }
      
      // Salvar dados da sessão atual
      const usuarioLogadoData: {nome: string, email: string, telefone?: string, plano?: string} = {
        nome: nomeUsuario,
        email: email
      };
      if (telefoneUsuario) {
        usuarioLogadoData.telefone = telefoneUsuario;
      }
      if (planoUsuario) {
        usuarioLogadoData.plano = planoUsuario;
      }
      localStorage.setItem('appmax_usuario_logado', JSON.stringify(usuarioLogadoData));
    }
    
    setLoading(false)
    try {
      router.replace("/dashboard")
      // Fallback para garantir navegação mesmo se o router falhar
      setTimeout(() => {
        if (typeof window !== "undefined" && window.location.pathname !== "/dashboard") {
          window.location.assign("/dashboard")
        }
      }, 50)
    } catch {
      if (typeof window !== "undefined") window.location.assign("/dashboard")
    }
  }

  return (
    <div className="min-h-screen relative flex items-center justify-center bg-[#0A0A0F] overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0A0A0F] via-[#1A1A2E] to-[#16213E]"></div>
      
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-indigo-500/5 rounded-full blur-2xl animate-pulse delay-500"></div>
      </div>

      {/* Grid Pattern */}
      <div className="absolute inset-0 opacity-30">
        <div className="w-full h-full" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%239C92AC' fill-opacity='0.03'%3E%3Ccircle cx='30' cy='30' r='1'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }}></div>
      </div>

      <div className="relative z-10 w-full max-w-md px-4 sm:px-6">
        {/* Login Form */}
        <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 shadow-2xl p-6 sm:p-8">
          {/* Logo inside form */}
          <div className="text-center mb-8 flex flex-col items-center justify-center">
            <Link href="/" className="flex items-center gap-3">
              <span className="flex items-center justify-center">
                <img src="/minhalogotopo.png" alt="Logo MaxApp" className="h-14 object-contain" />
              </span>
            </Link>
          </div>

          <form className="space-y-6" onSubmit={handleLogin}>
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-200">
                E-mail
              </label>
              <div className="relative">
                <input
                  type="email"
                  className="w-full px-4 py-3 sm:py-3.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500/50 transition-all duration-300 text-base"
                  placeholder="seu@email.com"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  required
                />
                <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-blue-500/20 rounded-xl opacity-0 focus-within:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-200">
                Senha
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  className="w-full px-4 py-3 sm:py-3.5 pr-12 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500/50 transition-all duration-300 text-base"
                  placeholder="Sua senha"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white transition-colors"
                >
                  {showPassword ? (
                    <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L3 3m6.878 6.878L21 21" />
                    </svg>
                  ) : (
                    <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  )}
                </button>
                <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-blue-500/20 rounded-xl opacity-0 focus-within:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
              </div>
            </div>

            <button
              type="submit"
              className="w-full relative group bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-semibold rounded-xl py-3 sm:py-4 text-base sm:text-lg shadow-lg transition-all duration-300 transform hover:scale-[1.02] disabled:opacity-60 disabled:cursor-not-allowed disabled:transform-none min-h-[48px]"
              disabled={loading}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl blur opacity-30 group-hover:opacity-50 transition-opacity"></div>
              <div className="relative flex items-center justify-center gap-2">
                {loading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    Entrando...
                  </>
                ) : (
                  <>
                    <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
                    </svg>
                    Entrar
                  </>
                )}
              </div>
            </button>
          </form>

          {/* Links */}
          <div className="flex justify-between items-center mt-8 pt-6 border-t border-white/10">
            <Link 
              href="/registro" 
              className="text-sm text-purple-400 hover:text-purple-300 transition-colors duration-200 hover:underline"
            >
              Criar conta
            </Link>
            <Link 
              href="#" 
              className="text-sm text-gray-400 hover:text-white transition-colors duration-200 hover:underline"
            >
              Esqueci minha senha
            </Link>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-8">
          <p className="text-xs text-gray-500">
            Ao continuar, você concorda com nossos{" "}
            <Link href="/termos" className="text-purple-400 hover:underline">Termos de Serviço</Link>
            {" "}e{" "}
            <Link href="/privacidade" className="text-purple-400 hover:underline">Política de Privacidade</Link>
          </p>
        </div>
      </div>
    </div>
  )
} 