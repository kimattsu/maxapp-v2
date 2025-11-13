"use client"

import React, { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Separator } from "@/components/ui/separator"
import {
  Smartphone,
  Users,
  TrendingUp,
  Bell,
  Settings,
  Plus,
  Play,
  BookOpen,
  Headphones,
  MessageSquare,
  BarChart3,
  Upload,
  Globe,
  Zap,
  Target,
  Star,
  Crown,
  Activity,
  Calendar,
  Clock,
  Eye,
  Download,
  Share2,
  Edit,
  Trash2,
  MoreHorizontal,
  ChevronRight,
  ArrowUpRight,
  ArrowDownRight,
  CheckCircle,
  AlertCircle,
  Info,
  CreditCard,
  DollarSign,
  ShoppingCart,
  FileText,
  Video,
  Image,
  Music,
  FolderOpen,
  Search,
  Filter,
  RefreshCw,
  ExternalLink,
  Smartphone as AppIcon,
  Palette,
  Shield,
  HelpCircle,
  LogOut,
  User,
  Mail,
  Phone,
  MapPin,
  Building,
  Globe as DomainIcon,
  Palette as ThemeIcon,
  Settings as ConfigIcon,
  Bell as NotificationIcon,
  Users as CommunityIcon,
  BarChart3 as AnalyticsIcon,
  CreditCard as PaymentIcon,
  HelpCircle as SupportIcon,
} from "lucide-react"

// Dados mockados para demonstração
const mockData = {
  user: {
    name: "João Silva",
    email: "joao@exemplo.com",
    avatar: "/placeholder-user.jpg",
    plan: "Pro",
    appsCount: 3,
    totalUsers: 1247,
    monthlyRevenue: 8940,
  },
  apps: [
    {
      id: 1,
      name: "FitLife Pro",
      type: "Fitness",
      status: "active",
      users: 847,
      revenue: 5200,
      color: "from-green-400 to-green-600",
      icon: "💪",
      lastUpdate: "2 horas atrás",
      domain: "fitlife.appmax.com",
    },
    {
      id: 2,
      name: "EducaPro Academy",
      type: "Educação",
      status: "active",
      users: 324,
      revenue: 2800,
      color: "from-blue-400 to-blue-600",
      icon: "📚",
      lastUpdate: "1 dia atrás",
      domain: "educapro.appmax.com",
    },
    {
      id: 3,
      name: "PodCast+ Studio",
      type: "Podcast",
      status: "draft",
      users: 76,
      revenue: 940,
      color: "from-orange-400 to-orange-600",
      icon: "🎙️",
      lastUpdate: "3 dias atrás",
      domain: "podcast.appmax.com",
    },
  ],
  analytics: {
    totalViews: 15420,
    totalDownloads: 3247,
    activeUsers: 1247,
    conversionRate: 8.2,
    monthlyGrowth: 23.5,
    topContent: [
      { title: "Como vender mais online", views: 3247, type: "video" },
      { title: "Mindset de Sucesso", views: 2156, type: "audio" },
      { title: "Guia Completo de Marketing", views: 1892, type: "pdf" },
    ],
  },
  notifications: [
    { id: 1, type: "success", message: "Novo usuário registrado no FitLife Pro", time: "2 min atrás" },
    { id: 2, type: "info", message: "Atualização de conteúdo concluída", time: "15 min atrás" },
    { id: 3, type: "warning", message: "Limite de armazenamento próximo", time: "1 hora atrás" },
  ],
  recentActivity: [
    { id: 1, action: "Novo conteúdo adicionado", app: "FitLife Pro", time: "2 horas atrás" },
    { id: 2, action: "Usuário premium registrado", app: "EducaPro Academy", time: "4 horas atrás" },
    { id: 3, action: "Notificação push enviada", app: "FitLife Pro", time: "6 horas atrás" },
  ],
}

export default function DemoDashboard() {
  const [activeTab, setActiveTab] = useState("overview")
  const [selectedApp, setSelectedApp] = useState(mockData.apps[0])

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-500"
      case "draft":
        return "bg-yellow-500"
      case "paused":
        return "bg-red-500"
      default:
        return "bg-gray-500"
    }
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case "active":
        return "Ativo"
      case "draft":
        return "Rascunho"
      case "paused":
        return "Pausado"
      default:
        return "Desconhecido"
    }
  }

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(value)
  }

  const formatNumber = (value: number) => {
    return new Intl.NumberFormat("pt-BR").format(value)
  }

  return (
    <div className="min-h-screen bg-[#0B0C20] text-white">
      {/* Header */}
      <header className="border-b border-white/10 bg-[#10122D]/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <div className="h-14 flex items-center justify-center">
                  <img src="/minhalogotopo.png" alt="Logo MaxApp" className="h-14 object-contain" />
                </div>
              </div>
              <Separator orientation="vertical" className="h-6 bg-white/20" />
              <span className="text-sm text-gray-400">Dashboard</span>
            </div>

            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white">
                <Bell className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white">
                <Settings className="w-4 h-4" />
              </Button>
              <Avatar className="w-8 h-8">
                <AvatarImage src={mockData.user.avatar} />
                <AvatarFallback className="bg-purple-600 text-white">
                  {mockData.user.name.split(" ").map(n => n[0]).join("")}
                </AvatarFallback>
              </Avatar>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">
              Olá, {mockData.user.name}! 👋
            </h1>
            <p className="text-gray-400">
              Bem-vindo ao seu dashboard. Aqui você gerencia todos os seus apps e acompanha o desempenho.
            </p>
          </div>
          <Button style={{ backgroundColor: "#8241F9" }} className="w-full md:w-auto">
            <Plus className="w-4 h-4 mr-2" />
            Criar Novo App
          </Button>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-[#181A2A] border-white/10">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-400 mb-1">Apps Ativos</p>
                  <p className="text-2xl font-bold text-white">{mockData.user.appsCount}</p>
                </div>
                <div className="w-12 h-12 rounded-lg flex items-center justify-center bg-purple-500/20">
                  <AppIcon className="w-6 h-6 text-purple-400" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-[#181A2A] border-white/10">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-400 mb-1">Total de Usuários</p>
                  <p className="text-2xl font-bold text-white">{formatNumber(mockData.user.totalUsers)}</p>
                </div>
                <div className="w-12 h-12 rounded-lg flex items-center justify-center bg-blue-500/20">
                  <Users className="w-6 h-6 text-blue-400" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-[#181A2A] border-white/10">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-400 mb-1">Receita Mensal</p>
                  <p className="text-2xl font-bold text-white">{formatCurrency(mockData.user.monthlyRevenue)}</p>
                </div>
                <div className="w-12 h-12 rounded-lg flex items-center justify-center bg-green-500/20">
                  <DollarSign className="w-6 h-6 text-green-400" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-[#181A2A] border-white/10">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-400 mb-1">Crescimento</p>
                  <div className="flex items-center">
                    <ArrowUpRight className="w-4 h-4 text-green-400 mr-1" />
                    <p className="text-2xl font-bold text-white">+23.5%</p>
                  </div>
                </div>
                <div className="w-12 h-12 rounded-lg flex items-center justify-center bg-orange-500/20">
                  <TrendingUp className="w-6 h-6 text-orange-400" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-6 bg-[#181A2A] border border-white/10">
            <TabsTrigger value="dadosgerais" className="data-[state=active]:bg-purple-600 data-[state=active]:text-white">
              Dados Gerais
            </TabsTrigger>
            <TabsTrigger value="produto" className="data-[state=active]:bg-purple-600 data-[state=active]:text-white">
              Produto
            </TabsTrigger>
            <TabsTrigger value="conteudo" className="data-[state=active]:bg-purple-600 data-[state=active]:text-white">
              Conteúdo
            </TabsTrigger>
            <TabsTrigger value="meusapps" className="data-[state=active]:bg-purple-600 data-[state=active]:text-white">
              Meus Apps
            </TabsTrigger>
            <TabsTrigger value="integracoes" className="data-[state=active]:bg-purple-600 data-[state=active]:text-white">
              Integrações
            </TabsTrigger>
            <TabsTrigger value="suporte" className="data-[state=active]:bg-purple-600 data-[state=active]:text-white">
              Suporte
            </TabsTrigger>
          </TabsList>

          {/* Dados Gerais Tab */}
          <TabsContent value="dadosgerais" className="space-y-6">
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-white mb-2">Dados Gerais</h2>
              <p className="text-gray-400">Aqui você preenche as informações principais do seu app, como nome, descrição, categoria, etc.</p>
              {/* Adicione aqui os campos de dados gerais conforme necessário */}
            </div>
          </TabsContent>

          {/* Produto Tab */}
          <TabsContent value="produto" className="space-y-6">
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-white mb-2">Produto</h2>
              <p className="text-gray-400">Configure os detalhes do seu produto, como preço, plano, formas de pagamento, etc.</p>
              {/* Adicione aqui os campos de produto conforme necessário */}
            </div>
          </TabsContent>

          {/* Conteúdo Tab */}
          <TabsContent value="conteudo" className="space-y-6">
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-white mb-2">Conteúdo</h2>
              <p className="text-gray-400">Gerencie os conteúdos do seu app, como vídeos, áudios, PDFs, imagens, etc.</p>
              {/* Adicione aqui os campos de conteúdo conforme necessário */}
            </div>
          </TabsContent>

          {/* Meus Apps Tab */}
          <TabsContent value="meusapps" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-white">Meus Apps</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {mockData.apps.map((app) => (
                <Card key={app.id} className="bg-[#181A2A] border-white/10 hover:border-purple-500/50 transition-colors">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className={`w-12 h-12 rounded-lg flex items-center justify-center bg-gradient-to-r ${app.color}`}>
                        <span className="text-xl">{app.icon}</span>
                      </div>
                      <Badge className={getStatusColor(app.status)}>
                        {getStatusText(app.status)}
                      </Badge>
                    </div>
                    <h3 className="font-semibold text-white mb-2">{app.name}</h3>
                    <p className="text-sm text-gray-400 mb-4">{app.type}</p>
                    <div className="space-y-2 mb-4">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-400">Usuários:</span>
                        <span className="text-white">{formatNumber(app.users)}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-400">Receita:</span>
                        <span className="text-green-400">{formatCurrency(app.revenue)}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-400">Domínio:</span>
                        <span className="text-blue-400">{app.domain}</span>
                      </div>
                    </div>
                    <div className="flex space-x-2">
                      <Button variant="outline" size="sm" className="flex-1 border-white/20 text-white hover:bg-white/10">
                        <Edit className="w-4 h-4 mr-1" />
                        Editar
                      </Button>
                      <Button variant="outline" size="sm" className="border-white/20 text-white hover:bg-white/10">
                        <MoreHorizontal className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Integrações Tab */}
          <TabsContent value="integracoes" className="space-y-6">
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-white mb-2">Integrações</h2>
              <p className="text-gray-400">Configure integrações como pagamentos, notificações, domínio próprio, etc.</p>
              {/* Aproveite parte do conteúdo da aba Configurações se desejar */}
            </div>
          </TabsContent>

          {/* Suporte Tab */}
          <TabsContent value="suporte" className="space-y-6">
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-white mb-2">Suporte</h2>
              <p className="text-gray-400">Precisa de ajuda? Fale com nosso suporte via chat, e-mail ou acesse a central de ajuda.</p>
              {/* Aproveite parte do conteúdo da aba Configurações se desejar */}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
} 