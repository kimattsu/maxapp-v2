"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Shield,
  Eye,
  Lock,
  Users,
  Database,
  Globe,
  Clock,
  Smartphone,
  ExternalLink,
  ChevronDown,
  CheckCircle,
  AlertTriangle,
  Download,
  Mail,
  Phone,
  MessageSquare,
  FileText,
  Settings,
  Trash2,
  Key,
} from "lucide-react"
import Link from "next/link"
import React, { useState } from "react"

export default function PrivacidadePage() {
  const [openSection, setOpenSection] = useState<string | null>("coleta")

  const sections = [
    {
      id: "coleta",
      title: "1. Coleta de Dados",
      icon: <Database className="w-5 h-5" />,
      content: `
        <p>Coletamos apenas os dados necessários para prestar nossos serviços e melhorar sua experiência no MaxApp.</p>
        
        <h4>1.1 Dados que Coletamos</h4>
        <ul>
          <li><strong>Dados de identificação:</strong> Nome, e-mail, telefone</li>
          <li><strong>Dados de conta:</strong> Senha, configurações de perfil</li>
          <li><strong>Dados de uso:</strong> Logs de acesso, interações com a plataforma</li>
          <li><strong>Dados de pagamento:</strong> Informações de faturamento (processadas por terceiros seguros)</li>
          <li><strong>Dados de conteúdo:</strong> Arquivos que você envia para seus apps</li>
        </ul>
        
        <h4>1.2 Como Coletamos</h4>
        <p>Coletamos dados através de:</p>
        <ul>
          <li>Formulários de cadastro e contato</li>
          <li>Cookies e tecnologias similares</li>
          <li>Interações com nossa plataforma</li>
          <li>Comunicações por e-mail e chat</li>
        </ul>
      `
    },
    {
      id: "uso",
      title: "2. Uso dos Dados",
      icon: <Settings className="w-5 h-5" />,
      content: `
        <p>Utilizamos seus dados pessoais exclusivamente para os fins descritos nesta política.</p>
        
        <h4>2.1 Finalidades Principais</h4>
        <ul>
          <li><strong>Prestação de serviços:</strong> Criar e gerenciar seus apps</li>
          <li><strong>Processamento de pagamentos:</strong> Cobrar e processar transações</li>
          <li><strong>Suporte ao cliente:</strong> Responder dúvidas e resolver problemas</li>
          <li><strong>Melhorias:</strong> Analisar uso para melhorar nossos serviços</li>
          <li><strong>Comunicações:</strong> Enviar informações importantes sobre sua conta</li>
        </ul>
        
        <h4>2.2 Finalidades Secundárias</h4>
        <ul>
          <li>Marketing (apenas com seu consentimento)</li>
          <li>Análise de mercado e pesquisas</li>
          <li>Prevenção de fraudes e segurança</li>
          <li>Cumprimento de obrigações legais</li>
        </ul>
        
        <h4>2.3 Base Legal</h4>
        <p>Processamos seus dados com base em:</p>
        <ul>
          <li><strong>Execução de contrato:</strong> Para prestar nossos serviços</li>
          <li><strong>Interesse legítimo:</strong> Para melhorar nossos serviços</li>
          <li><strong>Consentimento:</strong> Para marketing e finalidades opcionais</li>
          <li><strong>Obrigação legal:</strong> Para cumprir leis aplicáveis</li>
        </ul>
      `
    },
    {
      id: "compartilhamento",
      title: "3. Compartilhamento de Dados",
      icon: <Users className="w-5 h-5" />,
      content: `
        <p>Não vendemos, alugamos ou comercializamos seus dados pessoais. Compartilhamos dados apenas nas situações descritas abaixo.</p>
        
        <h4>3.1 Prestadores de Serviços</h4>
        <p>Podemos compartilhar dados com:</p>
        <ul>
          <li><strong>Processadores de pagamento:</strong> Para processar transações</li>
          <li><strong>Provedores de hospedagem:</strong> Para armazenar seus dados</li>
          <li><strong>Serviços de análise:</strong> Para melhorar nossos serviços</li>
          <li><strong>Ferramentas de suporte:</strong> Para atendimento ao cliente</li>
        </ul>
        
        <h4>3.2 Requisitos Legais</h4>
        <p>Podemos divulgar dados quando:</p>
        <ul>
          <li>Exigido por lei ou processo legal</li>
          <li>Para proteger nossos direitos e propriedade</li>
          <li>Para proteger a segurança de nossos usuários</li>
          <li>Em caso de fusão ou aquisição da empresa</li>
        </ul>
        
        <h4>3.3 Transferências Internacionais</h4>
        <p>Seus dados podem ser transferidos para outros países, sempre com proteções adequadas conforme a LGPD.</p>
      `
    },
    {
      id: "seguranca",
      title: "4. Segurança dos Dados",
      icon: <Lock className="w-5 h-5" />,
      content: `
        <p>Implementamos medidas de segurança robustas para proteger seus dados contra acesso não autorizado, alteração ou destruição.</p>
        
        <h4>4.1 Medidas de Segurança</h4>
        <ul>
          <li><strong>Criptografia:</strong> Dados criptografados em trânsito e em repouso</li>
          <li><strong>Controle de acesso:</strong> Acesso restrito apenas a pessoal autorizado</li>
          <li><strong>Monitoramento:</strong> Sistemas de detecção de intrusão 24/7</li>
          <li><strong>Backups:</strong> Cópias de segurança regulares e seguras</li>
          <li><strong>Atualizações:</strong> Manutenção regular de sistemas de segurança</li>
        </ul>
        
        <h4>4.2 Incidentes de Segurança</h4>
        <p>Em caso de incidente de segurança que possa afetar seus dados:</p>
        <ul>
          <li>Notificaremos você em até 72 horas</li>
          <li>Tomaremos medidas imediatas para mitigar riscos</li>
          <li>Cooperaremos com autoridades competentes</li>
          <li>Documentaremos e investigaremos o incidente</li>
        </ul>
        
        <h4>4.3 Sua Responsabilidade</h4>
        <p>Você também é responsável por:</p>
        <ul>
          <li>Manter suas credenciais seguras</li>
          <li>Usar senhas fortes e únicas</li>
          <li>Ativar autenticação de dois fatores quando disponível</li>
          <li>Não compartilhar suas credenciais com terceiros</li>
        </ul>
      `
    },
    {
      id: "retencao",
      title: "5. Retenção de Dados",
      icon: <Clock className="w-5 h-5" />,
      content: `
        <p>Mantemos seus dados apenas pelo tempo necessário para cumprir as finalidades descritas nesta política.</p>
        
        <h4>5.1 Períodos de Retenção</h4>
        <ul>
          <li><strong>Dados da conta:</strong> Enquanto sua conta estiver ativa + 3 anos</li>
          <li><strong>Dados de uso:</strong> 2 anos para análise e melhorias</li>
          <li><strong>Dados de pagamento:</strong> 7 anos (obrigação legal)</li>
          <li><strong>Logs de segurança:</strong> 1 ano para auditoria</li>
          <li><strong>Dados de marketing:</strong> Até revogação do consentimento</li>
        </ul>
        
        <h4>5.2 Exclusão de Dados</h4>
        <p>Seus dados serão excluídos:</p>
        <ul>
          <li>Ao solicitar a exclusão de sua conta</li>
          <li>Ao revogar consentimento para marketing</li>
          <li>Ao final do período de retenção</li>
          <li>Quando não mais necessários para as finalidades declaradas</li>
        </ul>
        
        <h4>5.3 Anonimização</h4>
        <p>Alguns dados podem ser anonimizados para fins de pesquisa e análise, sem possibilidade de identificação pessoal.</p>
      `
    },
    {
      id: "direitos",
      title: "6. Seus Direitos",
      icon: <CheckCircle className="w-5 h-5" />,
      content: `
        <p>A LGPD garante diversos direitos relacionados aos seus dados pessoais. Você pode exercer esses direitos a qualquer momento.</p>
        
        <h4>6.1 Direitos Garantidos</h4>
        <ul>
          <li><strong>Acesso:</strong> Saber quais dados temos sobre você</li>
          <li><strong>Correção:</strong> Corrigir dados incompletos ou incorretos</li>
          <li><strong>Exclusão:</strong> Solicitar a exclusão de seus dados</li>
          <li><strong>Portabilidade:</strong> Receber seus dados em formato estruturado</li>
          <li><strong>Oposição:</strong> Opor-se ao processamento de dados</li>
          <li><strong>Revogação:</strong> Revogar consentimento a qualquer momento</li>
          <li><strong>Revisão:</strong> Revisar decisões automatizadas</li>
        </ul>
        
        <h4>6.2 Como Exercer Seus Direitos</h4>
        <p>Para exercer seus direitos:</p>
        <ul>
          <li>Entre em contato através do e-mail: privacidade@appmax.com.br</li>
          <li>Use o painel de controle da sua conta</li>
          <li>Entre em contato com nosso DPO</li>
        </ul>
        
        <h4>6.3 Prazo de Resposta</h4>
        <p>Responderemos suas solicitações em até 15 dias, prorrogáveis por mais 15 dias quando necessário.</p>
        
        <h4>6.4 Gratuidade</h4>
        <p>O exercício de seus direitos é gratuito, exceto em casos de solicitações manifestamente infundadas ou excessivas.</p>
      `
    },
    {
      id: "cookies",
      title: "7. Cookies e Tecnologias Similares",
      icon: <Globe className="w-5 h-5" />,
      content: `
        <p>Utilizamos cookies e tecnologias similares para melhorar sua experiência e fornecer funcionalidades essenciais.</p>
        
        <h4>7.1 Tipos de Cookies</h4>
        <ul>
          <li><strong>Essenciais:</strong> Necessários para o funcionamento da plataforma</li>
          <li><strong>Funcionais:</strong> Para lembrar suas preferências</li>
          <li><strong>Analíticos:</strong> Para entender como você usa nossos serviços</li>
          <li><strong>Marketing:</strong> Para mostrar anúncios relevantes (apenas com consentimento)</li>
        </ul>
        
        <h4>7.2 Controle de Cookies</h4>
        <p>Você pode controlar cookies através de:</p>
        <ul>
          <li>Configurações do seu navegador</li>
          <li>Nosso banner de consentimento</li>
          <li>Configurações da sua conta</li>
        </ul>
        
        <h4>7.3 Cookies de Terceiros</h4>
        <p>Alguns cookies são definidos por nossos parceiros para:</p>
        <ul>
          <li>Análise de tráfego (Google Analytics)</li>
          <li>Processamento de pagamentos</li>
          <li>Ferramentas de suporte ao cliente</li>
        </ul>
      `
    },
    {
      id: "menores",
      title: "8. Proteção de Menores",
      icon: <Shield className="w-5 h-5" />,
      content: `
        <p>O MaxApp não é destinado a menores de 18 anos. Tomamos medidas especiais para proteger menores que possam acessar nossos serviços.</p>
        
        <h4>8.1 Idade Mínima</h4>
        <p>Para usar nossos serviços, você deve ter pelo menos 18 anos. Se você for menor de idade, deve ter o consentimento de seus pais ou responsáveis legais.</p>
        
        <h4>8.2 Verificação de Idade</h4>
        <p>Podemos solicitar documentos para verificar sua idade quando necessário.</p>
        
        <h4>8.3 Dados de Menores</h4>
        <p>Se descobrirmos que coletamos dados de menores sem consentimento adequado, excluiremos imediatamente essas informações.</p>
        
        <h4>8.4 Responsabilidade dos Pais</h4>
        <p>Os pais ou responsáveis legais são responsáveis por supervisionar o uso da plataforma por menores sob sua responsabilidade.</p>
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
              <span className="text-white font-medium">Política de Privacidade</span>
            </div>
            <div className="flex items-center space-x-4">
              <Badge variant="outline" className="border-green-500/30 text-green-400">
                <Shield className="w-3 h-3 mr-1" />
                LGPD Conforme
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
            Política de Privacidade
          </h1>
          <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
            Sua privacidade é nossa prioridade. Esta política explica como coletamos, usamos e protegemos seus dados pessoais em conformidade com a LGPD.
          </p>
          

        </div>
      </section>



      {/* Privacy Sections */}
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
          <h2 className="text-3xl font-bold text-white mb-8">Dúvidas sobre Privacidade?</h2>
          <p className="text-xl text-gray-300 mb-12">
            Nossa equipe de privacidade está disponível para esclarecer qualquer dúvida sobre o tratamento de seus dados.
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
              <p className="text-gray-400 mb-4">privacidade@appmax.com.br</p>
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