"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Search,
  BookOpen,
  MessageSquare,
  Phone,
  Mail,
  ChevronDown,
  ChevronRight,
  Play,
  FileText,
  Users,
  Settings,
  Zap,
  Star,
  HelpCircle,
  ExternalLink,
  Smartphone,
  Globe,
  Palette,
  CreditCard,
  Shield,
  Download,
  Share2,
  Bell,
  Lock,
  CheckCircle,
  AlertCircle,
  Info,
} from "lucide-react"
import Link from "next/link"
import React, { useState } from "react"

export default function AjudaPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [openCategory, setOpenCategory] = useState<string | null>(null)
  const [openFAQ, setOpenFAQ] = useState<number | null>(null)

  const categories = [
    {
      id: "primeiros-passos",
      title: "Primeiros Passos",
      icon: <Zap className="w-6 h-6" />,
      color: "from-blue-500 to-purple-500",
      articles: [
        {
          title: "Como criar meu primeiro app",
          description: "Guia completo para criar seu primeiro app no MaxApp",
          time: "5 min de leitura",
          difficulty: "Iniciante"
        },
        {
          title: "Configurando sua conta",
          description: "Aprenda a configurar sua conta e perfil",
          time: "3 min de leitura",
          difficulty: "Iniciante"
        },
        {
          title: "Escolhendo o plano ideal",
          description: "Descubra qual plano é melhor para seu negócio",
          time: "4 min de leitura",
          difficulty: "Iniciante"
        }
      ]
    },
    {
      id: "personalizacao",
      title: "Personalização",
      icon: <Palette className="w-6 h-6" />,
      color: "from-purple-500 to-pink-500",
      articles: [
        {
          title: "Personalizando cores e logo",
          description: "Como personalizar a aparência do seu app",
          time: "6 min de leitura",
          difficulty: "Intermediário"
        },
        {
          title: "Configurando domínio próprio",
          description: "Use seu próprio domínio no app",
          time: "8 min de leitura",
          difficulty: "Avançado"
        },
        {
          title: "Idiomas e localização",
          description: "Configure múltiplos idiomas no seu app",
          time: "4 min de leitura",
          difficulty: "Intermediário"
        }
      ]
    },
    {
      id: "conteudo",
      title: "Gerenciando Conteúdo",
      icon: <FileText className="w-6 h-6" />,
      color: "from-green-500 to-blue-500",
      articles: [
        {
          title: "Adicionando produtos",
          description: "Como adicionar e gerenciar seus produtos",
          time: "7 min de leitura",
          difficulty: "Intermediário"
        },
        {
          title: "Organizando conteúdo",
          description: "Estruturas recomendadas para seu conteúdo",
          time: "5 min de leitura",
          difficulty: "Intermediário"
        },
        {
          title: "Upload de arquivos",
          description: "Formatos suportados e limites de upload",
          time: "3 min de leitura",
          difficulty: "Iniciante"
        }
      ]
    },
    {
      id: "usuarios",
      title: "Usuários e Comunidade",
      icon: <Users className="w-6 h-6" />,
      color: "from-orange-500 to-red-500",
      articles: [
        {
          title: "Gerenciando usuários",
          description: "Como administrar seus usuários e permissões",
          time: "6 min de leitura",
          difficulty: "Intermediário"
        },
        {
          title: "Criando comunidades",
          description: "Configure fóruns e grupos de discussão",
          time: "8 min de leitura",
          difficulty: "Avançado"
        },
        {
          title: "Notificações push",
          description: "Envie notificações para seus usuários",
          time: "4 min de leitura",
          difficulty: "Intermediário"
        }
      ]
    },
    {
      id: "integracao",
      title: "Integrações",
      icon: <Globe className="w-6 h-6" />,
      color: "from-indigo-500 to-purple-500",
      articles: [
        {
          title: "Conectando com Kiwify",
          description: "Integre seus produtos do Kiwify",
          time: "5 min de leitura",
          difficulty: "Intermediário"
        },
        {
          title: "Integração com Hotmart",
          description: "Sincronize produtos do Hotmart",
          time: "5 min de leitura",
          difficulty: "Intermediário"
        },
        {
          title: "Outras plataformas",
          description: "Lista completa de integrações disponíveis",
          time: "3 min de leitura",
          difficulty: "Iniciante"
        }
      ]
    },
    {
      id: "pagamentos",
      title: "Pagamentos e Faturamento",
      icon: <CreditCard className="w-6 h-6" />,
      color: "from-emerald-500 to-teal-500",
      articles: [
        {
          title: "Configurando pagamentos",
          description: "Configure gateways de pagamento",
          time: "7 min de leitura",
          difficulty: "Intermediário"
        },
        {
          title: "Relatórios de vendas",
          description: "Acompanhe suas vendas e receita",
          time: "4 min de leitura",
          difficulty: "Intermediário"
        },
        {
          title: "Reembolsos e cancelamentos",
          description: "Como gerenciar reembolsos",
          time: "5 min de leitura",
          difficulty: "Intermediário"
        }
      ]
    }
  ]

  const faqs = [
    {
      question: "Preciso saber programar para usar o MaxApp?",
      answer: "Não! O MaxApp foi criado especificamente para pessoas sem conhecimento técnico. Nossa plataforma é 100% no-code, permitindo que você crie apps profissionais sem escrever uma linha de código. Tudo é feito através de uma interface intuitiva e amigável.",
      category: "Geral"
    },
    {
      question: "Quanto tempo leva para criar um app?",
      answer: "Em média, nossos usuários criam seus apps em menos de 3 minutos. O processo é totalmente automatizado e você só precisa seguir alguns passos simples: escolher um template, personalizar com suas cores e logo, e adicionar seu conteúdo.",
      category: "Primeiros Passos"
    },
    {
      question: "Como funciona o acesso ao meu app?",
      answer: "Seu app funciona como um PWA (Progressive Web App) que pode ser instalado diretamente no celular dos usuários. Eles acessam pelo navegador e podem adicionar à tela inicial como um app nativo. Não é necessário baixar da App Store ou Google Play.",
      category: "Técnico"
    },
    {
      question: "Posso personalizar meu app com minhas cores e logo?",
      answer: "Sim! Você tem controle total sobre a aparência do seu app. Pode personalizar cores, logo, domínio próprio e até mesmo o idioma. Seu app terá sua identidade visual única e profissional.",
      category: "Personalização"
    },
    {
      question: "Posso cancelar a qualquer momento?",
      answer: "Claro! Não há fidelidade. Você pode cancelar quando quiser e seus apps continuam funcionando até o fim do período pago. Não há taxas de cancelamento ou multas.",
      category: "Pagamentos"
    },
    {
      question: "Quais formatos de arquivo são suportados?",
      answer: "Suportamos PDF, MP4, MP3, JPG, PNG, DOC, DOCX, XLS, XLSX, PPT, PPTX e muitos outros formatos comuns. Para vídeos, recomendamos MP4 com resolução máxima de 1080p.",
      category: "Conteúdo"
    },
    {
      question: "Como funciona o suporte ao cliente?",
      answer: "Oferecemos suporte via WhatsApp, e-mail e chat em tempo real. Nossa equipe está disponível de segunda a sexta, das 8h às 18h. Para planos Enterprise, oferecemos suporte prioritário 24/7.",
      category: "Suporte"
    },
    {
      question: "Posso usar meu próprio domínio?",
      answer: "Sim! Nos planos Pro e Enterprise, você pode usar seu próprio domínio. Isso dá mais profissionalismo ao seu app e melhora a confiança dos seus clientes.",
      category: "Personalização"
    }
  ]

  const tutorials = [
    {
      title: "Criando seu primeiro app em 3 minutos",
      duration: "3:45",
      thumbnail: "/placeholder.jpg",
      description: "Aprenda a criar seu primeiro app profissional do zero"
    },
    {
      title: "Personalizando cores e identidade visual",
      duration: "5:20",
      thumbnail: "/placeholder.jpg",
      description: "Como deixar seu app com a cara da sua marca"
    },
    {
      title: "Adicionando produtos e conteúdo",
      duration: "7:15",
      thumbnail: "/placeholder.jpg",
      description: "Guia completo para adicionar seus produtos"
    },
    {
      title: "Configurando pagamentos",
      duration: "6:30",
      thumbnail: "/placeholder.jpg",
      description: "Como receber pagamentos pelos seus produtos"
    }
  ]

  const filteredFAQs = faqs.filter(faq =>
    faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
    faq.answer.toLowerCase().includes(searchTerm.toLowerCase())
  )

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
              <span className="text-white font-medium">Central de Ajuda</span>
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
            Como podemos te ajudar?
          </h1>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Encontre respostas rápidas, tutoriais detalhados e suporte especializado para tirar o máximo do MaxApp.
          </p>
          
          {/* Search Bar */}
          <div className="relative max-w-2xl mx-auto mb-12">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Busque por perguntas, tutoriais ou recursos..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-4 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            />
          </div>


        </div>
      </section>





      {/* Tutorials Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-white mb-12 text-center">Tutoriais em Vídeo</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {tutorials.map((tutorial, index) => (
              <Card key={index} className="bg-white/5 border-white/10 hover:bg-white/10 transition-all duration-300 group">
                <CardContent className="p-0">
                  <div className="relative">
                    <div className="w-full h-48 bg-gradient-to-br from-purple-500/20 to-blue-500/20 rounded-t-lg flex items-center justify-center">
                      <Play className="w-12 h-12 text-white opacity-80 group-hover:opacity-100 transition-opacity" />
                    </div>
                    <div className="absolute top-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded">
                      {tutorial.duration}
                    </div>
                  </div>
                  
                  <div className="p-4">
                    <h3 className="text-white font-semibold mb-2">{tutorial.title}</h3>
                    <p className="text-gray-400 text-sm mb-3">{tutorial.description}</p>
                    <Button variant="ghost" className="w-full text-purple-400 hover:text-purple-300">
                      Assistir
                      <ExternalLink className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-[#10122D]">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-8">Ainda precisa de ajuda?</h2>
          <p className="text-xl text-gray-300 mb-12">
            Nossa equipe está pronta para te ajudar. Entre em contato conosco!
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white/5 rounded-xl p-8 border border-white/10">
              <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <MessageSquare className="w-8 h-8 text-green-400" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">WhatsApp</h3>
              <p className="text-gray-400 mb-4">Resposta em até 5 minutos</p>
              <Button className="w-full bg-green-600 hover:bg-green-700">
                <MessageSquare className="w-4 h-4 mr-2" />
                Falar no WhatsApp
              </Button>
            </div>
            
            <div className="bg-white/5 rounded-xl p-8 border border-white/10">
              <div className="w-16 h-16 bg-blue-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Mail className="w-8 h-8 text-blue-400" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">E-mail</h3>
              <p className="text-gray-400 mb-4">Resposta em até 2 horas</p>
              <Button variant="outline" className="w-full border-blue-500/30 text-blue-400 hover:bg-blue-500/10">
                <Mail className="w-4 h-4 mr-2" />
                Enviar E-mail
              </Button>
            </div>
            
            <div className="bg-white/5 rounded-xl p-8 border border-white/10">
              <div className="w-16 h-16 bg-purple-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Phone className="w-8 h-8 text-purple-400" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Telefone</h3>
              <p className="text-gray-400 mb-4">Segunda a sexta, 8h às 18h</p>
              <Button variant="outline" className="w-full border-purple-500/30 text-purple-400 hover:bg-purple-500/10">
                <Phone className="w-4 h-4 mr-2" />
                Ligar Agora
              </Button>
            </div>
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