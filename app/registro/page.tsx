"use client"

import React, { useState } from "react"
import Link from "next/link"

export default function RegistroPage() {
  const [nome, setNome] = useState("")
  const [email, setEmail] = useState("")
  const [telefone, setTelefone] = useState("")
  const [senha, setSenha] = useState("")
  const [confirmarSenha, setConfirmarSenha] = useState("")
  const [showSenha, setShowSenha] = useState(false)
  const [showConfirmarSenha, setShowConfirmarSenha] = useState(false)
  const [erro, setErro] = useState("")
  const [sucesso, setSucesso] = useState("")
  const [loading, setLoading] = useState(false)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setErro("")
    setSucesso("")
    if (!nome.trim() || !email.trim() || !telefone.trim() || !senha.trim() || !confirmarSenha.trim()) {
      setErro("Preencha todos os campos.")
      return
    }
    if (senha !== confirmarSenha) {
      setErro("As senhas não coincidem.")
      return
    }
    setLoading(true)
    
    // Salvar usuário no localStorage
    if (typeof window !== "undefined") {
      const usuariosSalvos = localStorage.getItem('appmax_usuarios');
      const usuarios = usuariosSalvos ? JSON.parse(usuariosSalvos) : [];
      
      // Verificar se email já existe
      const emailExiste = usuarios.some((u: any) => u.email === email);
      if (emailExiste) {
        setErro("Este e-mail já está cadastrado.")
        setLoading(false)
        return
      }
      
      // Adicionar novo usuário
      usuarios.push({
        nome: nome.trim(),
        email: email.trim(),
        telefone: telefone.trim(),
        senha: senha, // Em produção, isso deveria ser hash
        dataRegistro: new Date().toISOString()
      });
      
      localStorage.setItem('appmax_usuarios', JSON.stringify(usuarios));
    }
    
    setTimeout(() => {
      setLoading(false)
      setSucesso("Cadastro realizado com sucesso! Redirecionando para login...")
      // Limpar campos
      setNome("")
      setEmail("")
      setTelefone("")
      setSenha("")
      setConfirmarSenha("")
      // Redirecionar para login após 1.5 segundos
      setTimeout(() => {
        if (typeof window !== "undefined") {
          window.location.href = "/login"
        }
      }, 1500)
    }, 1500)
  }

      return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#181C2A] via-[#232946] to-[#0F1021] px-4 sm:px-6">
      <div className="w-full max-w-md bg-white/90 rounded-2xl shadow-2xl p-6 sm:p-8 md:p-10 flex flex-col items-center">
          <div className="flex items-center justify-center mb-6">
          <Link href="/">
            <img src="/minhalogotopo2.png" alt="Logo MaxApp" className="h-14 object-contain" />
          </Link>
        </div>
        <h1 className="text-xl sm:text-2xl font-bold text-[#232946] mb-2 text-center">Crie sua conta</h1>
        <p className="text-gray-500 mb-6 text-center text-sm sm:text-base">Preencha os dados abaixo para começar a usar a plataforma.</p>
        <form className="w-full flex flex-col gap-4" onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Nome completo"
            className="rounded-lg px-4 py-3 sm:py-4 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#8241F9] text-base bg-white/80 min-h-[48px]"
            value={nome}
            onChange={e => setNome(e.target.value)}
            autoFocus
          />
          <input
            type="email"
            placeholder="E-mail"
            className="rounded-lg px-4 py-3 sm:py-4 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#8241F9] text-base bg-white/80 min-h-[48px]"
            value={email}
            onChange={e => setEmail(e.target.value)}
          />
          <input
            type="tel"
            placeholder="Telefone (ex: (11) 99999-9999)"
            className="rounded-lg px-4 py-3 sm:py-4 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#8241F9] text-base bg-white/80 min-h-[48px]"
            value={telefone}
            onChange={e => {
              // Formatação automática do telefone
              let value = e.target.value.replace(/\D/g, '');
              if (value.length <= 11) {
                if (value.length > 10) {
                  value = value.replace(/^(\d{2})(\d{5})(\d{4}).*/, '($1) $2-$3');
                } else if (value.length > 6) {
                  value = value.replace(/^(\d{2})(\d{4})(\d{0,4}).*/, '($1) $2-$3');
                } else if (value.length > 2) {
                  value = value.replace(/^(\d{2})(\d{0,5})/, '($1) $2');
                } else if (value.length > 0) {
                  value = value.replace(/^(\d*)/, '($1');
                }
                setTelefone(value);
              }
            }}
          />
          <div className="relative">
            <input
              type={showSenha ? "text" : "password"}
              placeholder="Senha"
              className="w-full rounded-lg px-4 py-3 sm:py-4 pr-12 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#8241F9] text-base bg-white/80 min-h-[48px]"
              value={senha}
              onChange={e => setSenha(e.target.value)}
            />
            <button
              type="button"
              onClick={() => setShowSenha(!showSenha)}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-[#8241F9] transition-colors"
            >
              {showSenha ? (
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
          </div>
          <div className="relative">
            <input
              type={showConfirmarSenha ? "text" : "password"}
              placeholder="Confirmar senha"
              className="w-full rounded-lg px-4 py-3 sm:py-4 pr-12 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#8241F9] text-base bg-white/80 min-h-[48px]"
              value={confirmarSenha}
              onChange={e => setConfirmarSenha(e.target.value)}
            />
            <button
              type="button"
              onClick={() => setShowConfirmarSenha(!showConfirmarSenha)}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-[#8241F9] transition-colors"
            >
              {showConfirmarSenha ? (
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
          </div>
          {erro && <div className="text-red-500 text-sm text-center mt-1">{erro}</div>}
          {sucesso && <div className="text-green-600 text-sm text-center mt-1">{sucesso}</div>}
          <button
            type="submit"
            className="mt-2 bg-[#8241F9] hover:bg-[#5E32D3] text-white font-bold rounded-lg py-3 sm:py-4 transition-all shadow-md disabled:opacity-60 min-h-[48px] text-base"
            disabled={loading}
          >
            {loading ? "Registrando..." : "Registrar"}
          </button>
        </form>
        <div className="mt-6 text-sm text-gray-500 text-center">
          Já tem uma conta?{' '}
          <Link href="/login" className="text-[#8241F9] font-semibold hover:underline">Entrar</Link>
        </div>
      </div>
    </div>
  )
} 