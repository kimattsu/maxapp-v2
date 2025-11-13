"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  FileText,
  Shield,
  Users,
  CreditCard,
  AlertTriangle,
  CheckCircle,
  Clock,
  Smartphone,
  ExternalLink,
  ChevronDown,
  ChevronRight,
  BookOpen,
  Lock,
  Eye,
  Download,
  Mail,
  Phone,
  MessageSquare,
} from "lucide-react"
import Link from "next/link"
import React, { useState } from "react"

export default function TermosPage() {
  const [openSection, setOpenSection] = useState<string | null>("aceitacao")

  const sections = [
    {
      id: "aceitacao",
      title: "1. Aceitação dos Termos",
      icon: <CheckCircle className="w-5 h-5" />,
      content: `
        <p>Ao acessar e utilizar o MaxApp, você concorda em cumprir e estar vinculado a estes Termos de Uso. Se você não concordar com qualquer parte destes termos, não deve utilizar nossos serviços.</p>
        
        <h4>1.1 Elegibilidade</h4>
        <p>Para utilizar o MaxApp, você deve ter pelo menos 18 anos de idade e capacidade legal para celebrar contratos. Se você for menor de idade, deve ter o consentimento de seus pais ou responsáveis legais.</p>
        
        <h4>1.2 Modificações</h4>
        <p>Reservamo-nos o direito de modificar estes termos a qualquer momento. As modificações entrarão em vigor imediatamente após sua publicação. É sua responsabilidade revisar periodicamente os termos.</p>
      `
    },
    {
      id: "servicos",
      title: "2. Descrição dos Serviços",
      icon: <Smartphone className="w-5 h-5" />,
      content: `
        <p>O MaxApp é uma plataforma que permite a criação de aplicativos móveis para infoprodutos, cursos online, ebooks e outros conteúdos digitais.</p>
        
        <h4>2.1 Funcionalidades</h4>
        <ul>
          <li>Criação de aplicativos personalizados</li>
          <li>Upload e gerenciamento de conteúdo</li>
          <li>Integração com plataformas de pagamento</li>
          <li>Analytics e relatórios de uso</li>
          <li>Suporte técnico</li>
        </ul>
        
        <h4>2.2 Disponibilidade</h4>
        <p>Nos esforçamos para manter o serviço disponível 24/7, mas não garantimos disponibilidade ininterrupta. Podemos realizar manutenções programadas com aviso prévio.</p>
      `
    },
    {
      id: "conta",
      title: "3. Criação e Uso da Conta",
      icon: <Users className="w-5 h-5" />,
      content: `
        <p>Para utilizar nossos serviços, você deve criar uma conta fornecendo informações precisas e atualizadas.</p>
        
        <h4>3.1 Responsabilidades da Conta</h4>
        <ul>
          <li>Manter a confidencialidade de suas credenciais</li>
          <li>Notificar imediatamente sobre uso não autorizado</li>
          <li>Ser responsável por todas as atividades em sua conta</li>
          <li>Manter informações de contato atualizadas</li>
        </ul>
        
        <h4>3.2 Segurança</h4>
        <p>Você é responsável por manter a segurança de sua conta. Recomendamos o uso de senhas fortes e autenticação de dois fatores quando disponível.</p>
      `
    },
    {
      id: "conteudo",
      title: "4. Conteúdo do Usuário",
      icon: <FileText className="w-5 h-5" />,
      content: `
        <p>Você mantém a propriedade do conteúdo que envia através do MaxApp, mas nos concede licença para utilizá-lo conforme necessário para prestar nossos serviços.</p>
        
        <h4>4.1 Direitos de Propriedade</h4>
        <p>Você garante que possui todos os direitos necessários sobre o conteúdo enviado e que não viola direitos de terceiros.</p>
        
        <h4>4.2 Conteúdo Proibido</h4>
        <p>É proibido enviar conteúdo que:</p>
        <ul>
          <li>Seja ilegal, ofensivo ou inadequado</li>
          <li>Viole direitos autorais ou propriedade intelectual</li>
          <li>Contenha malware ou código malicioso</li>
          <li>Promova atividades ilegais</li>
        </ul>
        
        <h4>4.3 Moderação</h4>
        <p>Reservamo-nos o direito de remover conteúdo que viole estes termos ou seja inadequado, sem aviso prévio.</p>
      `
    },
    {
      id: "pagamentos",
      title: "5. Pagamentos e Faturamento",
      icon: <CreditCard className="w-5 h-5" />,
      content: `
        <p>Nossos serviços são oferecidos mediante pagamento de taxas conforme os planos disponíveis.</p>
        
        <h4>5.1 Preços e Cobrança</h4>
        <ul>
          <li>Os preços são cobrados mensalmente ou anualmente</li>
          <li>As taxas são não reembolsáveis, exceto conforme previsto</li>
          <li>Reservamo-nos o direito de alterar preços com aviso prévio</li>
        </ul>
        
        <h4>5.2 Cancelamento</h4>
        <p>Você pode cancelar sua assinatura a qualquer momento. O acesso aos serviços continuará até o fim do período pago.</p>
        
        <h4>5.3 Reembolsos</h4>
        <p>Reembolsos podem ser concedidos em casos específicos, conforme nossa política de reembolso. Entre em contato conosco para solicitar um reembolso.</p>
      `
    },
    {
      id: "privacidade",
      title: "6. Privacidade e Dados",
      icon: <Shield className="w-5 h-5" />,
      content: `
        <p>O tratamento de seus dados pessoais é regido por nossa Política de Privacidade, que faz parte integrante destes termos.</p>
        
        <h4>6.1 Coleta de Dados</h4>
        <p>Coletamos apenas os dados necessários para prestar nossos serviços e melhorar sua experiência.</p>
        
        <h4>6.2 Uso dos Dados</h4>
        <p>Utilizamos seus dados para:</p>
        <ul>
          <li>Prestar e melhorar nossos serviços</li>
          <li>Processar pagamentos</li>
          <li>Enviar comunicações importantes</li>
          <li>Cumprir obrigações legais</li>
        </ul>
        
        <h4>6.3 Segurança</h4>
        <p>Implementamos medidas de segurança adequadas para proteger seus dados contra acesso não autorizado, alteração ou destruição.</p>
      `
    },
    {
      id: "limitacoes",
      title: "7. Limitações de Responsabilidade",
      icon: <AlertTriangle className="w-5 h-5" />,
      content: `
        <p>Em nenhuma circunstância o MaxApp será responsável por danos indiretos, incidentais, especiais ou consequenciais.</p>
        
        <h4>7.1 Limitação de Danos</h4>
        <p>Nossa responsabilidade total será limitada ao valor pago por você nos 12 meses anteriores ao evento que deu origem à reclamação.</p>
        
        <h4>7.2 Exclusões</h4>
        <p>Estas limitações não se aplicam a:</p>
        <ul>
          <li>Danos causados por nossa negligência grave</li>
          <li>Violação de direitos de propriedade intelectual</li>
          <li>Obrigações que não podem ser limitadas por lei</li>
        </ul>
      `
    },
    {
      id: "rescisao",
      title: "8. Rescisão",
      icon: <Clock className="w-5 h-5" />,
      content: `
        <p>Estes termos permanecerão em vigor até serem rescindidos por você ou por nós.</p>
        
        <h4>8.1 Rescisão pelo Usuário</h4>
        <p>Você pode rescindir estes termos a qualquer momento cancelando sua conta através do painel de controle.</p>
        
        <h4>8.2 Rescisão pelo MaxApp</h4>
        <p>Podemos rescindir estes termos imediatamente se você:</p>
        <ul>
          <li>Violar qualquer disposição destes termos</li>
          <li>Não pagar as taxas devidas</li>
          <li>Usar nossos serviços de forma inadequada</li>
        </ul>
        
        <h4>8.3 Efeitos da Rescisão</h4>
        <p>Após a rescisão, você perderá acesso aos serviços e seus dados poderão ser excluídos conforme nossa política de retenção.</p>
      `
    }
  ]

  const lastUpdated = "15 de março de 2024"

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#0B0C20" }}>
      {/* Header */}
      <header className="bg-[#10122D] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link href="/" className="flex items-center space-x-2">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: "#8241F9" }}>
                  <Smartphone className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold text-white">MaxApp</span>
              </Link>
              <span className="text-gray-400">/</span>
              <span className="text-white font-medium">Termos de Uso</span>
            </div>
            <div className="flex items-center space-x-4">
              <Badge variant="outline" className="border-green-500/30 text-green-400">
                <Clock className="w-3 h-3 mr-1" />
                Atualizado em {lastUpdated}
              </Badge>
              <Button variant="outline" className="border-white/20 text-white">
                <Download className="w-4 h-4 mr-2" />
                Baixar PDF
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-[#10122D]">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Termos de Uso
          </h1>
          <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
            Ao utilizar o MaxApp, você concorda com estes termos de uso. Leia atentamente para entender seus direitos e responsabilidades como usuário da plataforma.
          </p>
          

        </div>
      </section>



      {/* Terms Sections */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto space-y-8">
          {sections.map((section) => (
            <Card key={section.id} className="bg-white/5 border-white/10">
              <CardContent className="p-8">
                <div className="flex items-center space-x-4 mb-6">
                  <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-blue-500 rounded-xl flex items-center justify-center">
                    {section.icon}
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-white">{section.title}</h2>
                    <p className="text-gray-400">Seção {section.id.split('-')[0]}</p>
                  </div>
                </div>
                
                <div 
                  className="prose prose-invert max-w-none text-white [&>*]:text-white [&_p]:text-white [&_h4]:text-white [&_ul]:text-white [&_li]:text-white [&_strong]:text-white"
                  style={{ color: '#FFFFFF' }}
                  dangerouslySetInnerHTML={{ __html: section.content }}
                />
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-[#10122D]">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-8">Dúvidas sobre os Termos?</h2>
          <p className="text-xl text-gray-300 mb-12">
            Nossa equipe jurídica está disponível para esclarecer qualquer dúvida sobre estes termos de uso.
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