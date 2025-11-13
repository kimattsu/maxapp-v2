"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  MessageSquare,
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  CheckCircle,
  AlertCircle,
  Info,
  Smartphone,
  Globe,
  Users,
  Zap,
  Star,
  ExternalLink,
  ArrowRight,
  Building,
  Headphones,
  Shield,
  Award,
} from "lucide-react"
import Link from "next/link"
import React, { useState, useEffect, ChangeEvent, FormEvent } from "react"

export default function ContatoPage() {
  const [form, setForm] = useState({ 
    nome: "", 
    email: "", 
    telefone: "",
    empresa: "",
    assunto: "", 
    mensagem: "",
    tipo: "geral"
  })
  const [enviado, setEnviado] = useState(false)
  const [loading, setLoading] = useState(false)
  const [supportWhatsapp, setSupportWhatsapp] = useState("")
  const [supportEmail, setSupportEmail] = useState("")

  // Carregar configurações de suporte do localStorage
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const savedWhatsapp = localStorage.getItem('appmax_support_whatsapp')
      const savedEmail = localStorage.getItem('appmax_support_email')
      if (savedWhatsapp) setSupportWhatsapp(savedWhatsapp)
      if (savedEmail) setSupportEmail(savedEmail)
    }
  }, [])

  function handleChange(e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    
    // Simular envio
    setTimeout(() => {
      setEnviado(true)
      setLoading(false)
      setForm({ nome: "", email: "", telefone: "", empresa: "", assunto: "", mensagem: "", tipo: "geral" })
    }, 2000)
  }

  // Função para formatar número do WhatsApp para exibição
  const formatWhatsappNumber = (number: string) => {
    if (!number) return "+55 (11) 99999-9999"
    // Remove caracteres não numéricos
    const cleaned = number.replace(/\D/g, '')
    // Formata: +55 (11) 99999-9999
    if (cleaned.length >= 12) {
      const country = cleaned.substring(0, 2)
      const area = cleaned.substring(2, 4)
      const part1 = cleaned.substring(4, 9)
      const part2 = cleaned.substring(9, 13)
      return `+${country} (${area}) ${part1}-${part2}`
    }
    return number
  }

  // Função para gerar link do WhatsApp
  const getWhatsappLink = (number: string) => {
    if (!number) return "https://wa.me/5511999999999"
    const cleaned = number.replace(/\D/g, '')
    return `https://wa.me/${cleaned}`
  }

  const contactMethods = [
    {
      icon: <MessageSquare className="w-8 h-8" />,
      title: "WhatsApp",
      description: "Resposta em até 5 minutos",
      contact: formatWhatsappNumber(supportWhatsapp),
      color: "from-green-500 to-emerald-500",
      bgColor: "bg-green-500/20",
      textColor: "text-green-400",
      action: "Falar no WhatsApp",
      href: getWhatsappLink(supportWhatsapp)
    },
    {
      icon: <Mail className="w-8 h-8" />,
      title: "E-mail",
      description: "Resposta em até 2 horas",
      contact: supportEmail || "contato@appmax.com.br",
      color: "from-blue-500 to-cyan-500",
      bgColor: "bg-blue-500/20",
      textColor: "text-blue-400",
      action: "Enviar E-mail",
      href: `mailto:${supportEmail || "contato@appmax.com.br"}`
    },
    {
      icon: <Phone className="w-8 h-8" />,
      title: "Telefone",
      description: "Segunda a sexta, 8h às 18h",
      contact: "+55 (11) 3333-3333",
      color: "from-purple-500 to-pink-500",
      bgColor: "bg-purple-500/20",
      textColor: "text-purple-400",
      action: "Ligar Agora",
      href: "tel:+551133333333"
    }
  ]

  const faqs = [
    {
      question: "Qual o tempo de resposta do suporte?",
      answer: "Via WhatsApp respondemos em até 5 minutos, por e-mail em até 2 horas, e por telefone de segunda a sexta das 8h às 18h."
    },
    {
      question: "Vocês atendem finais de semana?",
      answer: "Nosso suporte por WhatsApp funciona 24/7, mas o atendimento por telefone é apenas em dias úteis das 8h às 18h."
    },
    {
      question: "Como funciona o suporte para planos Enterprise?",
      answer: "Planos Enterprise incluem suporte prioritário 24/7, consultoria personalizada e um gerente de conta dedicado."
    },
    {
      question: "Posso agendar uma demonstração?",
      answer: "Sim! Entre em contato conosco e agendaremos uma demonstração personalizada do MaxApp para seu negócio."
    }
  ]

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#0B0C20" }}>
      {/* Header */}
      <header className="bg-[#10122D] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link href="/" className="flex items-center space-x-2">
                <div className="h-14 flex items-center justify-center">
                  <img src="/minhalogotopo.png" alt="Logo MaxApp" className="h-14 object-contain" />
                </div>
              </Link>
              <span className="text-gray-400">/</span>
              <span className="text-white font-medium">Contato</span>
            </div>
            <Button variant="outline" className="border-white/20 text-white">
              <MessageSquare className="w-4 h-4 mr-2" />
              Suporte
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-[#10122D]">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Fale Conosco
          </h1>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Nossa equipe está pronta para te ajudar a transformar seus infoprodutos em apps premium. 
            Entre em contato e vamos conversar sobre seu projeto!
          </p>
          
          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto mb-12">
            <div className="bg-white/5 rounded-xl p-6 border border-white/10">
              <div className="text-3xl font-bold text-green-400 mb-2">5 min</div>
              <div className="text-gray-300">Tempo médio de resposta</div>
            </div>
            <div className="bg-white/5 rounded-xl p-6 border border-white/10">
              <div className="text-3xl font-bold text-blue-400 mb-2">24/7</div>
              <div className="text-gray-300">Suporte disponível</div>
            </div>
            <div className="bg-white/5 rounded-xl p-6 border border-white/10">
              <div className="text-3xl font-bold text-purple-400 mb-2">98%</div>
              <div className="text-gray-300">Satisfação dos clientes</div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-white mb-12 text-center">Formas de Contato</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {contactMethods.map((method, index) => (
              <Card key={index} className="bg-white/5 border-white/10 hover:bg-white/10 transition-all duration-300 group">
                <CardContent className="p-8 text-center">
                  <div className={`w-16 h-16 rounded-full bg-gradient-to-r ${method.color} flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    {method.icon}
                  </div>
                  
                  <h3 className="text-xl font-semibold text-white mb-2">{method.title}</h3>
                  <p className="text-gray-400 mb-4">{method.description}</p>
                  <p className={`font-medium ${method.textColor} mb-6`}>{method.contact}</p>
                  
                  <Button asChild className={`w-full ${method.bgColor} ${method.textColor} hover:bg-opacity-30`}>
                    <a href={method.href} target="_blank" rel="noopener noreferrer">
                      {method.action}
                      <ExternalLink className="w-4 h-4 ml-2" />
                    </a>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-[#10122D]">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">Envie sua Mensagem</h2>
            <p className="text-xl text-gray-300">
              Preencha o formulário abaixo e nossa equipe entrará em contato o mais breve possível.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Form */}
            <Card className="bg-white/5 border-white/10">
              <CardContent className="p-8">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="nome" className="block text-sm font-medium text-white mb-2">
                        Nome Completo *
                      </label>
                      <input
                        type="text"
                        id="nome"
                        name="nome"
                        required
                        value={form.nome}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                        placeholder="Seu nome completo"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-white mb-2">
                        E-mail *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        value={form.email}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                        placeholder="seu@email.com"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="telefone" className="block text-sm font-medium text-white mb-2">
                        Telefone
                      </label>
                      <input
                        type="tel"
                        id="telefone"
                        name="telefone"
                        value={form.telefone}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                        placeholder="(11) 99999-9999"
                      />
                    </div>
                    <div>
                      <label htmlFor="empresa" className="block text-sm font-medium text-white mb-2">
                        Empresa
                      </label>
                      <input
                        type="text"
                        id="empresa"
                        name="empresa"
                        value={form.empresa}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                        placeholder="Nome da empresa"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="tipo" className="block text-sm font-medium text-white mb-2">
                      Tipo de Contato *
                    </label>
                    <select
                      id="tipo"
                      name="tipo"
                      required
                      value={form.tipo}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    >
                      <option value="geral">Geral</option>
                      <option value="suporte">Suporte Técnico</option>
                      <option value="vendas">Vendas</option>
                      <option value="parceria">Parceria</option>
                      <option value="demonstracao">Demonstração</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="assunto" className="block text-sm font-medium text-white mb-2">
                      Assunto *
                    </label>
                    <input
                      type="text"
                      id="assunto"
                      name="assunto"
                      required
                      value={form.assunto}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      placeholder="Assunto da mensagem"
                    />
                  </div>

                  <div>
                    <label htmlFor="mensagem" className="block text-sm font-medium text-white mb-2">
                      Mensagem *
                    </label>
                    <textarea
                      id="mensagem"
                      name="mensagem"
                      required
                      value={form.mensagem}
                      onChange={handleChange}
                      rows={6}
                      className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none"
                      placeholder="Conte-nos como podemos te ajudar..."
                    />
                  </div>

                  <Button
                    type="submit"
                    disabled={loading}
                    className="w-full py-4 text-lg font-semibold bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white rounded-lg transition-all duration-300 shadow-lg hover:shadow-purple-500/25"
                  >
                    {loading ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                        Enviando...
                      </>
                    ) : (
                      <>
                        <Send className="w-5 h-5 mr-2" />
                        Enviar Mensagem
                      </>
                    )}
                  </Button>

                  {enviado && (
                    <div className="flex items-center justify-center p-4 bg-green-500/20 border border-green-500/30 rounded-lg">
                      <CheckCircle className="w-5 h-5 text-green-400 mr-2" />
                      <span className="text-green-400 font-medium">
                        Mensagem enviada com sucesso! Entraremos em contato em breve.
                      </span>
                    </div>
                  )}
                </form>
              </CardContent>
            </Card>

            {/* Info Sidebar */}
            <div className="space-y-6">
              <Card className="bg-white/5 border-white/10">
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold text-white mb-4">Informações de Contato</h3>
                  <div className="space-y-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-blue-500/20 rounded-full flex items-center justify-center">
                        <Mail className="w-5 h-5 text-blue-400" />
                      </div>
                      <div>
                        <p className="text-white font-medium">E-mail</p>
                        <p className="text-gray-400">contato@appmax.com.br</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-green-500/20 rounded-full flex items-center justify-center">
                        <MessageSquare className="w-5 h-5 text-green-400" />
                      </div>
                      <div>
                        <p className="text-white font-medium">WhatsApp</p>
                        <p className="text-gray-400">+55 (11) 99999-9999</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-purple-500/20 rounded-full flex items-center justify-center">
                        <Phone className="w-5 h-5 text-purple-400" />
                      </div>
                      <div>
                        <p className="text-white font-medium">Telefone</p>
                        <p className="text-gray-400">+55 (11) 3333-3333</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-orange-500/20 rounded-full flex items-center justify-center">
                        <Clock className="w-5 h-5 text-orange-400" />
                      </div>
                      <div>
                        <p className="text-white font-medium">Horário de Atendimento</p>
                        <p className="text-gray-400">Segunda a sexta, 8h às 18h</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white/5 border-white/10">
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold text-white mb-4">Por que escolher o MaxApp?</h3>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3">
                      <CheckCircle className="w-5 h-5 text-green-400" />
                      <span className="text-gray-300">Suporte 24/7 via WhatsApp</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <CheckCircle className="w-5 h-5 text-green-400" />
                      <span className="text-gray-300">Resposta em até 5 minutos</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <CheckCircle className="w-5 h-5 text-green-400" />
                      <span className="text-gray-300">Equipe especializada</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <CheckCircle className="w-5 h-5 text-green-400" />
                      <span className="text-gray-300">Consultoria gratuita</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-white mb-12 text-center">Perguntas Frequentes</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {faqs.map((faq, index) => (
              <Card key={index} className="bg-white/5 border-white/10">
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold text-white mb-3">{faq.question}</h3>
                  <p className="text-gray-300 leading-relaxed">{faq.answer}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0B0C20] border-t border-white/10 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: "#8241F9" }}>
                  <Smartphone className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold text-white">MaxApp</span>
              </div>
              <p className="text-gray-400">
                Transformando infoprodutos em apps premium desde 2024.
              </p>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4">Produto</h4>
              <ul className="space-y-2">
                <li>
                  <Link href="/#recursos" className="text-gray-400 hover:text-white transition-colors">
                    Recursos
                  </Link>
                </li>
                <li>
                  <Link href="/#planos" className="text-gray-400 hover:text-white transition-colors">
                    Preços
                  </Link>
                </li>
                <li>
                  <Link href="/#integracoes" className="text-gray-400 hover:text-white transition-colors">
                    Integrações
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4">Suporte</h4>
              <ul className="space-y-2">
                <li>
                  <Link href="/ajuda" className="text-gray-400 hover:text-white transition-colors">
                    Central de Ajuda
                  </Link>
                </li>
                <li>
                  <Link href="/contato" className="text-gray-400 hover:text-white transition-colors">
                    Contato
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4">Legal</h4>
              <ul className="space-y-2">
                <li>
                  <Link href="/termos" className="text-gray-400 hover:text-white transition-colors">
                    Termos de Uso
                  </Link>
                </li>
                <li>
                  <Link href="/privacidade" className="text-gray-400 hover:text-white transition-colors">
                    Privacidade
                  </Link>
                </li>
                <li>
                  <Link href="/cookies" className="text-gray-400 hover:text-white transition-colors">
                    Cookies
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/10 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400">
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