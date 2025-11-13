"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@supabase/supabase-js";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/components/ui/use-toast";
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

const MODULES = [
  { key: "dashboard", label: "Dashboard Principal" },
  { key: "apps", label: "Gerenciamento de Aplicativos" },
  { key: "users", label: "Gerenciamento de Usuários" },
  { key: "content", label: "Gerenciamento de Conteúdo" },
  { key: "payments", label: "Sistema de Pagamentos" },
  { key: "analytics", label: "Analytics e Relatórios" },
  { key: "settings", label: "Configurações Técnicas" },
  { key: "support", label: "Suporte e Comunicação" },
  { key: "security", label: "Segurança e Compliance" },
  { key: "marketplace", label: "Marketplace e Distribuição" },
  { key: "automation", label: "Automação e Workflows" },
];

export default function AdminPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [users, setUsers] = useState<any[]>([]);
  const [selectedModule, setSelectedModule] = useState("dashboard");
  const [loading, setLoading] = useState(true);
  const [session, setSession] = useState<any>(null);

  // Proteção: só admin pode acessar
  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      if (!data.session) {
        router.replace("/login");
        return;
      }
      supabase
        .from("users")
        .select("role_id")
        .eq("id", data.session.user.id)
        .single()
        .then(({ data: user }) => {
          if (!user || user.role_id !== 1) {
            router.replace("/");
          }
        });
    });
  }, [router]);

  // Buscar usuários (para cards do dashboard)
  useEffect(() => {
    if (selectedModule === "dashboard" || selectedModule === "users") {
      setLoading(true);
      supabase
        .from("users")
        .select("id, username, email, is_active, created_at, last_login_at, first_name, last_name, role_id")
        .then(({ data }) => {
          setUsers(data || []);
          setLoading(false);
        });
    }
  }, [selectedModule]);

  // Mock de aplicativos para gerenciamento
  const [apps, setApps] = useState([
    {
      id: 1,
      name: 'FitLife',
      status: 'Publicado',
      created_at: '2024-05-01',
    },
    {
      id: 2,
      name: 'EducaPro',
      status: 'Em Revisão',
      created_at: '2024-05-10',
    },
    {
      id: 3,
      name: 'PodcastX',
      status: 'Rascunho',
      created_at: '2024-05-15',
    },
    {
      id: 4,
      name: 'CozinhaFácil',
      status: 'Rejeitado',
      created_at: '2024-05-20',
    },
  ]);
  const [appStatusFilter, setAppStatusFilter] = useState('Todos');
  const statusOptions = ['Todos', 'Rascunho', 'Em Revisão', 'Publicado', 'Rejeitado'];
  const filteredApps = appStatusFilter === 'Todos' ? apps : apps.filter(app => app.status === appStatusFilter);

  // Mock de usuários para gerenciamento
  const [userList, setUserList] = useState([
    {
      id: 1,
      name: 'João Silva',
      email: 'joao@email.com',
      status: 'Ativo',
      plan: 'Pro',
      created_at: '2024-05-01',
    },
    {
      id: 2,
      name: 'Maria Souza',
      email: 'maria@email.com',
      status: 'Inativo',
      plan: 'Starter',
      created_at: '2024-05-10',
    },
    {
      id: 3,
      name: 'Carlos Lima',
      email: 'carlos@email.com',
      status: 'Ativo',
      plan: 'Enterprise',
      created_at: '2024-05-15',
    },
    {
      id: 4,
      name: 'Ana Paula',
      email: 'ana@email.com',
      status: 'Ativo',
      plan: 'Pro',
      created_at: '2024-05-20',
    },
  ]);
  const [userStatusFilter, setUserStatusFilter] = useState('Todos');
  const [userPlanFilter, setUserPlanFilter] = useState('Todos');
  const userStatusOptions = ['Todos', 'Ativo', 'Inativo'];
  const userPlanOptions = ['Todos', 'Starter', 'Pro', 'Enterprise'];
  const filteredUserList = userList.filter(user =>
    (userStatusFilter === 'Todos' || user.status === userStatusFilter) &&
    (userPlanFilter === 'Todos' || user.plan === userPlanFilter)
  );

  // Mock de conteúdos para gerenciamento
  const [contentList, setContentList] = useState([
    {
      id: 1,
      title: 'Curso de React',
      type: 'Curso',
      category: 'Programação',
      status: 'Publicado',
      published_at: '2024-05-01',
    },
    {
      id: 2,
      title: 'Ebook Marketing Digital',
      type: 'Ebook',
      category: 'Marketing',
      status: 'Em Revisão',
      published_at: '2024-05-10',
    },
    {
      id: 3,
      title: 'Aula de Yoga',
      type: 'Vídeo',
      category: 'Saúde',
      status: 'Rascunho',
      published_at: '2024-05-15',
    },
    {
      id: 4,
      title: 'Template de Apresentação',
      type: 'Template',
      category: 'Design',
      status: 'Rejeitado',
      published_at: '2024-05-20',
    },
  ]);
  const [contentTypeFilter, setContentTypeFilter] = useState('Todos');
  const [contentStatusFilter, setContentStatusFilter] = useState('Todos');
  const contentTypeOptions = ['Todos', 'Curso', 'Ebook', 'Vídeo', 'Template'];
  const contentStatusOptions = ['Todos', 'Publicado', 'Em Revisão', 'Rascunho', 'Rejeitado'];
  const filteredContentList = contentList.filter(content =>
    (contentTypeFilter === 'Todos' || content.type === contentTypeFilter) &&
    (contentStatusFilter === 'Todos' || content.status === contentStatusFilter)
  );

  // Mock de pagamentos para gerenciamento
  const [paymentList, setPaymentList] = useState([
    {
      id: 1,
      user: 'João Silva',
      type: 'Assinatura',
      value: 99.9,
      status: 'Pago',
      date: '2024-05-01',
    },
    {
      id: 2,
      user: 'Maria Souza',
      type: 'Pagamento Único',
      value: 199.9,
      status: 'Pendente',
      date: '2024-05-10',
    },
    {
      id: 3,
      user: 'Carlos Lima',
      type: 'Assinatura',
      value: 299.9,
      status: 'Reembolsado',
      date: '2024-05-15',
    },
    {
      id: 4,
      user: 'Ana Paula',
      type: 'Assinatura',
      value: 99.9,
      status: 'Inadimplente',
      date: '2024-05-20',
    },
  ]);
  const [paymentTypeFilter, setPaymentTypeFilter] = useState('Todos');
  const [paymentStatusFilter, setPaymentStatusFilter] = useState('Todos');
  const paymentTypeOptions = ['Todos', 'Assinatura', 'Pagamento Único'];
  const paymentStatusOptions = ['Todos', 'Pago', 'Pendente', 'Reembolsado', 'Inadimplente'];
  const filteredPaymentList = paymentList.filter(payment =>
    (paymentTypeFilter === 'Todos' || payment.type === paymentTypeFilter) &&
    (paymentStatusFilter === 'Todos' || payment.status === paymentStatusFilter)
  );

  // Mock de relatórios para analytics
  const [reportList, setReportList] = useState([
    {
      id: 1,
      name: 'Relatório de Vendas',
      type: 'Vendas',
      period: 'Últimos 30 dias',
      generated_at: '2024-05-20',
    },
    {
      id: 2,
      name: 'Conversões por Categoria',
      type: 'Conversões',
      period: 'Últimos 7 dias',
      generated_at: '2024-05-18',
    },
    {
      id: 3,
      name: 'Retenção de Usuários',
      type: 'Retenção',
      period: 'Últimos 90 dias',
      generated_at: '2024-05-15',
    },
    {
      id: 4,
      name: 'Engajamento de Apps',
      type: 'Engajamento',
      period: 'Últimos 30 dias',
      generated_at: '2024-05-10',
    },
  ]);
  const [reportTypeFilter, setReportTypeFilter] = useState('Todos');
  const [reportPeriodFilter, setReportPeriodFilter] = useState('Todos');
  const reportTypeOptions = ['Todos', 'Vendas', 'Conversões', 'Retenção', 'Engajamento'];
  const reportPeriodOptions = ['Todos', 'Últimos 7 dias', 'Últimos 30 dias', 'Últimos 90 dias'];
  const filteredReportList = reportList.filter(report =>
    (reportTypeFilter === 'Todos' || report.type === reportTypeFilter) &&
    (reportPeriodFilter === 'Todos' || report.period === reportPeriodFilter)
  );
  // Mock de métricas
  const analyticsMetrics = [
    { label: 'Total de Vendas', value: 1240, color: 'from-green-600 to-green-900' },
    { label: 'Conversões', value: 320, color: 'from-purple-700 to-indigo-900' },
    { label: 'Retenção (%)', value: '78%', color: 'from-blue-700 to-blue-900' },
    { label: 'Engajamento', value: 890, color: 'from-yellow-500 to-yellow-900' },
  ];

  // Mock de integrações/APIs para configurações técnicas
  const [integrationList, setIntegrationList] = useState([
    {
      id: 1,
      name: 'API de Pagamentos',
      type: 'REST',
      status: 'Ativo',
      updated_at: '2024-05-20',
    },
    {
      id: 2,
      name: 'Webhook Hotmart',
      type: 'Webhook',
      status: 'Ativo',
      updated_at: '2024-05-18',
    },
    {
      id: 3,
      name: 'Notificações Push',
      type: 'Push',
      status: 'Inativo',
      updated_at: '2024-05-15',
    },
    {
      id: 4,
      name: 'Backup Diário',
      type: 'Backup',
      status: 'Ativo',
      updated_at: '2024-05-10',
    },
  ]);
  // Mock de status técnicos
  const technicalStatus = [
    { label: 'Servidor', value: 'Online', color: 'from-green-600 to-green-900' },
    { label: 'Cache', value: 'Ativo', color: 'from-blue-700 to-blue-900' },
    { label: 'Backup', value: 'OK', color: 'from-purple-700 to-indigo-900' },
    { label: 'Push', value: 'Ativo', color: 'from-yellow-500 to-yellow-900' },
    { label: 'Logs', value: 'Atualizado', color: 'from-gray-700 to-gray-900' },
  ];

  // Mock de tickets de suporte
  const [supportList, setSupportList] = useState([
    {
      id: 101,
      user: 'João Silva',
      subject: 'Problema no login',
      status: 'Aberto',
      date: '2024-05-20',
    },
    {
      id: 102,
      user: 'Maria Souza',
      subject: 'Dúvida sobre pagamento',
      status: 'Fechado',
      date: '2024-05-18',
    },
    {
      id: 103,
      user: 'Carlos Lima',
      subject: 'Erro ao publicar app',
      status: 'Em Andamento',
      date: '2024-05-17',
    },
    {
      id: 104,
      user: 'Ana Paula',
      subject: 'Sugestão de melhoria',
      status: 'Aberto',
      date: '2024-05-15',
    },
  ]);
  // Mock de métricas de suporte
  const supportMetrics = [
    { label: 'Tickets Abertos', value: 12, color: 'from-yellow-500 to-yellow-900' },
    { label: 'Tickets Fechados', value: 34, color: 'from-green-600 to-green-900' },
    { label: 'Tempo Médio de Resposta', value: '2h 15m', color: 'from-blue-700 to-blue-900' },
    { label: 'Notificações Pendentes', value: 3, color: 'from-red-700 to-red-900' },
  ];

  // Estatísticas
  const totalUsers = users.length;
  const activeUsers = users.filter(u => u.is_active).length;
  const inactiveUsers = users.filter(u => !u.is_active).length;
  const adminUsers = users.filter(u => u.role_id === 1).length;

  // Mock para gráfico de performance
  const performanceData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [
      {
        label: 'Receita (R$)',
        data: [1200, 1900, 1700, 2200, 2000, 2500],
        backgroundColor: 'rgba(130, 65, 249, 0.7)',
        borderRadius: 8,
      },
      {
        label: 'Conversões',
        data: [30, 45, 40, 60, 55, 70],
        backgroundColor: 'rgba(34,197,94,0.7)',
        borderRadius: 8,
      },
    ],
  };
  const performanceOptions = {
    responsive: true,
    plugins: {
      legend: { position: 'top' as const },
      title: { display: true, text: 'Performance e Tendências' },
    },
    scales: {
      y: { beginAtZero: true },
    },
  };

  return (
    <div className="min-h-screen flex flex-col text-white" style={{ background: '#0b0c20' }}>
      <header className="w-full h-16 flex items-center justify-between px-4 md:px-12 border-b border-gray-700 shadow-lg z-30 bg-gradient-to-r from-[#0b0c20] to-[#181a2a]">
        <div className="flex items-center gap-4">
          <a href="/" className="flex items-center gap-2">
            <div className="h-12 flex items-center justify-center shadow-lg">
              <img src="/minhalogotopo.png" alt="Logo MaxApp" className="h-12 object-contain" />
            </div>
          </a>
          <span className="text-xl font-bold text-purple-300 ml-4 tracking-wide">Painel Admin</span>
        </div>
        <div className="flex items-center gap-4">
          <Button onClick={() => supabase.auth.signOut().then(() => router.replace("/login"))} className="bg-[#8241f9] hover:bg-[#6c3ace] text-white font-bold px-5 py-2 rounded-xl shadow-lg">Sair</Button>
        </div>
      </header>
      <div className="flex flex-1 min-h-0">
        {/* Sidebar */}
        <aside className="hidden md:flex w-64 min-w-[220px] bg-gradient-to-b from-[#181a2a] to-[#0b0c20] border-r border-[#23243a] flex-col py-8 px-4 gap-2 shadow-2xl z-20">
          {MODULES.map(mod => (
            <button
              key={mod.key}
              className={`w-full text-left px-4 py-3 rounded-xl font-semibold text-base transition-all mb-1 ${selectedModule === mod.key ? 'bg-gradient-to-r from-purple-700 to-indigo-900 text-white shadow-lg' : 'text-purple-200 hover:bg-[#23243a]'}`}
              onClick={() => setSelectedModule(mod.key)}
            >
              {mod.label}
            </button>
          ))}
        </aside>
        {/* Mobile sidebar */}
        <aside className="md:hidden fixed left-0 top-16 w-56 bg-[#181a2a] border-r border-[#23243a] flex flex-col py-6 px-2 gap-2 shadow-2xl z-30">
          {MODULES.map(mod => (
            <button
              key={mod.key}
              className={`w-full text-left px-3 py-2 rounded-lg font-semibold text-base transition-all mb-1 ${selectedModule === mod.key ? 'bg-gradient-to-r from-purple-700 to-indigo-900 text-white shadow-lg' : 'text-purple-200 hover:bg-[#23243a]'}`}
              onClick={() => setSelectedModule(mod.key)}
            >
              {mod.label}
            </button>
          ))}
        </aside>
        {/* Conteúdo principal */}
        <main className="flex-1 flex flex-col items-center py-8 px-2 md:px-12 overflow-y-auto">
          {selectedModule === "dashboard" && (
            <>
              {/* Cards de estatísticas */}
              <div className="w-full max-w-6xl grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-6 mb-8">
                <div className="bg-gradient-to-br from-purple-700 to-indigo-900 rounded-2xl p-6 shadow-xl flex flex-col items-center min-w-[120px]">
                  <span className="text-3xl font-bold text-white">{totalUsers}</span>
                  <span className="text-purple-200 mt-2 font-medium">Usuários</span>
                </div>
                <div className="bg-gradient-to-br from-green-600 to-green-900 rounded-2xl p-6 shadow-xl flex flex-col items-center min-w-[120px]">
                  <span className="text-3xl font-bold text-white">{activeUsers}</span>
                  <span className="text-green-100 mt-2 font-medium">Ativos</span>
                </div>
                <div className="bg-gradient-to-br from-red-600 to-red-900 rounded-2xl p-6 shadow-xl flex flex-col items-center min-w-[120px]">
                  <span className="text-3xl font-bold text-white">{inactiveUsers}</span>
                  <span className="text-red-100 mt-2 font-medium">Inativos</span>
                </div>
                <div className="bg-gradient-to-br from-yellow-500 to-yellow-900 rounded-2xl p-6 shadow-xl flex flex-col items-center min-w-[120px]">
                  <span className="text-3xl font-bold text-white">{adminUsers}</span>
                  <span className="text-yellow-100 mt-2 font-medium">Admins</span>
                </div>
              </div>
              {/* Gráfico de performance */}
              <div className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div className="bg-[#23243a] rounded-2xl p-6 shadow-xl min-h-[260px] flex flex-col items-center justify-center">
                  <Bar data={performanceData} options={performanceOptions} className="w-full h-48" />
                </div>
                <div className="bg-[#23243a] rounded-2xl p-6 shadow-xl min-h-[260px] flex flex-col items-center justify-center">
                  <span className="text-yellow-200 text-lg font-semibold">[Alertas e notificações importantes]</span>
                </div>
              </div>
              {/* Resumo de atividades */}
              <div className="w-full max-w-6xl bg-[#181a2a] border border-[#23243a] rounded-2xl p-6 shadow-xl mb-8">
                <span className="text-purple-200 font-semibold">Resumo de atividades recentes (em breve)</span>
              </div>
            </>
          )}
          {selectedModule === "apps" && (
            <div className="w-full max-w-6xl bg-[#181a2a] border border-[#23243a] rounded-2xl p-8 shadow-xl flex flex-col min-h-[400px]">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 gap-4">
                <span className="text-2xl font-bold text-purple-300">Gerenciamento de Aplicativos</span>
                <div className="flex gap-2 items-center">
                  <span className="text-purple-200">Status:</span>
                  <select
                    className="bg-[#23243a] text-purple-100 rounded-lg px-3 py-2 border border-[#23243a] focus:outline-none"
                    value={appStatusFilter}
                    onChange={e => setAppStatusFilter(e.target.value)}
                  >
                    {statusOptions.map(opt => (
                      <option key={opt} value={opt}>{opt}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="min-w-full text-left text-purple-100">
                  <thead>
                    <tr className="bg-[#23243a]">
                      <th className="py-3 px-4 rounded-tl-lg">Nome do App</th>
                      <th className="py-3 px-4">Status</th>
                      <th className="py-3 px-4">Data de Criação</th>
                      <th className="py-3 px-4 rounded-tr-lg">Ações</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredApps.length === 0 && (
                      <tr>
                        <td colSpan={4} className="py-6 text-center text-purple-400">Nenhum aplicativo encontrado.</td>
                      </tr>
                    )}
                    {filteredApps.map(app => (
                      <tr key={app.id} className="border-b border-[#23243a] hover:bg-[#23243a]/60 transition-all">
                        <td className="py-3 px-4 font-semibold">{app.name}</td>
                        <td className="py-3 px-4">
                          <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                            app.status === 'Publicado' ? 'bg-green-700 text-green-100' :
                            app.status === 'Em Revisão' ? 'bg-yellow-700 text-yellow-100' :
                            app.status === 'Rascunho' ? 'bg-gray-700 text-gray-200' :
                            'bg-red-700 text-red-100'
                          }`}>
                            {app.status}
                          </span>
                        </td>
                        <td className="py-3 px-4">{app.created_at}</td>
                        <td className="py-3 px-4 flex gap-2">
                          <Button size="sm" className="bg-blue-700 hover:bg-blue-800 text-white">Preview</Button>
                          {app.status === 'Em Revisão' && (
                            <>
                              <Button size="sm" className="bg-green-700 hover:bg-green-800 text-white">Aprovar</Button>
                              <Button size="sm" className="bg-red-700 hover:bg-red-800 text-white">Rejeitar</Button>
                            </>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
          {selectedModule === "users" && (
            <div className="w-full max-w-6xl bg-[#181a2a] border border-[#23243a] rounded-2xl p-8 shadow-xl flex flex-col min-h-[400px]">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 gap-4">
                <span className="text-2xl font-bold text-purple-300">Gerenciamento de Usuários</span>
                <div className="flex gap-2 items-center flex-wrap">
                  <span className="text-purple-200">Status:</span>
                  <select
                    className="bg-[#23243a] text-purple-100 rounded-lg px-3 py-2 border border-[#23243a] focus:outline-none"
                    value={userStatusFilter}
                    onChange={e => setUserStatusFilter(e.target.value)}
                  >
                    {userStatusOptions.map(opt => (
                      <option key={opt} value={opt}>{opt}</option>
                    ))}
                  </select>
                  <span className="text-purple-200 ml-4">Plano:</span>
                  <select
                    className="bg-[#23243a] text-purple-100 rounded-lg px-3 py-2 border border-[#23243a] focus:outline-none"
                    value={userPlanFilter}
                    onChange={e => setUserPlanFilter(e.target.value)}
                  >
                    {userPlanOptions.map(opt => (
                      <option key={opt} value={opt}>{opt}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="min-w-full text-left text-purple-100">
                  <thead>
                    <tr className="bg-[#23243a]">
                      <th className="py-3 px-4 rounded-tl-lg">Nome</th>
                      <th className="py-3 px-4">Email</th>
                      <th className="py-3 px-4">Status</th>
                      <th className="py-3 px-4">Plano</th>
                      <th className="py-3 px-4">Data de Cadastro</th>
                      <th className="py-3 px-4 rounded-tr-lg">Ações</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredUserList.length === 0 && (
                      <tr>
                        <td colSpan={6} className="py-6 text-center text-purple-400">Nenhum usuário encontrado.</td>
                      </tr>
                    )}
                    {filteredUserList.map(user => (
                      <tr key={user.id} className="border-b border-[#23243a] hover:bg-[#23243a]/60 transition-all">
                        <td className="py-3 px-4 font-semibold">{user.name}</td>
                        <td className="py-3 px-4">{user.email}</td>
                        <td className="py-3 px-4">
                          <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                            user.status === 'Ativo' ? 'bg-green-700 text-green-100' : 'bg-red-700 text-red-100'
                          }`}>
                            {user.status}
                          </span>
                        </td>
                        <td className="py-3 px-4">
                          <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                            user.plan === 'Pro' ? 'bg-purple-700 text-purple-100' :
                            user.plan === 'Enterprise' ? 'bg-blue-700 text-blue-100' :
                            'bg-gray-700 text-gray-200'
                          }`}>
                            {user.plan}
                          </span>
                        </td>
                        <td className="py-3 px-4">{user.created_at}</td>
                        <td className="py-3 px-4 flex gap-2">
                          <Button size="sm" className={user.status === 'Ativo' ? 'bg-red-700 hover:bg-red-800 text-white' : 'bg-green-700 hover:bg-green-800 text-white'}>
                            {user.status === 'Ativo' ? 'Bloquear' : 'Desbloquear'}
                          </Button>
                          <Button size="sm" className="bg-blue-700 hover:bg-blue-800 text-white">Ver Perfil</Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
          {selectedModule === "content" && (
            <div className="w-full max-w-6xl bg-[#181a2a] border border-[#23243a] rounded-2xl p-8 shadow-xl flex flex-col min-h-[400px]">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 gap-4">
                <span className="text-2xl font-bold text-purple-300">Gerenciamento de Conteúdo</span>
                <div className="flex gap-2 items-center flex-wrap">
                  <span className="text-purple-200">Tipo:</span>
                  <select
                    className="bg-[#23243a] text-purple-100 rounded-lg px-3 py-2 border border-[#23243a] focus:outline-none"
                    value={contentTypeFilter}
                    onChange={e => setContentTypeFilter(e.target.value)}
                  >
                    {contentTypeOptions.map(opt => (
                      <option key={opt} value={opt}>{opt}</option>
                    ))}
                  </select>
                  <span className="text-purple-200 ml-4">Status:</span>
                  <select
                    className="bg-[#23243a] text-purple-100 rounded-lg px-3 py-2 border border-[#23243a] focus:outline-none"
                    value={contentStatusFilter}
                    onChange={e => setContentStatusFilter(e.target.value)}
                  >
                    {contentStatusOptions.map(opt => (
                      <option key={opt} value={opt}>{opt}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="min-w-full text-left text-purple-100">
                  <thead>
                    <tr className="bg-[#23243a]">
                      <th className="py-3 px-4 rounded-tl-lg">Título</th>
                      <th className="py-3 px-4">Tipo</th>
                      <th className="py-3 px-4">Categoria</th>
                      <th className="py-3 px-4">Status</th>
                      <th className="py-3 px-4">Data de Publicação</th>
                      <th className="py-3 px-4 rounded-tr-lg">Ações</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredContentList.length === 0 && (
                      <tr>
                        <td colSpan={6} className="py-6 text-center text-purple-400">Nenhum conteúdo encontrado.</td>
                      </tr>
                    )}
                    {filteredContentList.map(content => (
                      <tr key={content.id} className="border-b border-[#23243a] hover:bg-[#23243a]/60 transition-all">
                        <td className="py-3 px-4 font-semibold">{content.title}</td>
                        <td className="py-3 px-4">{content.type}</td>
                        <td className="py-3 px-4">{content.category}</td>
                        <td className="py-3 px-4">
                          <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                            content.status === 'Publicado' ? 'bg-green-700 text-green-100' :
                            content.status === 'Em Revisão' ? 'bg-yellow-700 text-yellow-100' :
                            content.status === 'Rascunho' ? 'bg-gray-700 text-gray-200' :
                            'bg-red-700 text-red-100'
                          }`}>
                            {content.status}
                          </span>
                        </td>
                        <td className="py-3 px-4">{content.published_at}</td>
                        <td className="py-3 px-4 flex gap-2 flex-wrap">
                          {content.status === 'Em Revisão' && (
                            <>
                              <Button size="sm" className="bg-green-700 hover:bg-green-800 text-white">Aprovar</Button>
                              <Button size="sm" className="bg-red-700 hover:bg-red-800 text-white">Rejeitar</Button>
                            </>
                          )}
                          <Button size="sm" className="bg-blue-700 hover:bg-blue-800 text-white">Editar</Button>
                          <Button size="sm" className="bg-purple-700 hover:bg-purple-800 text-white">Preview</Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
          {selectedModule === "payments" && (
            <div className="w-full max-w-6xl bg-[#181a2a] border border-[#23243a] rounded-2xl p-8 shadow-xl flex flex-col min-h-[400px]">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 gap-4">
                <span className="text-2xl font-bold text-purple-300">Sistema de Pagamentos</span>
                <div className="flex gap-2 items-center flex-wrap">
                  <span className="text-purple-200">Tipo:</span>
                  <select
                    className="bg-[#23243a] text-purple-100 rounded-lg px-3 py-2 border border-[#23243a] focus:outline-none"
                    value={paymentTypeFilter}
                    onChange={e => setPaymentTypeFilter(e.target.value)}
                  >
                    {paymentTypeOptions.map(opt => (
                      <option key={opt} value={opt}>{opt}</option>
                    ))}
                  </select>
                  <span className="text-purple-200 ml-4">Status:</span>
                  <select
                    className="bg-[#23243a] text-purple-100 rounded-lg px-3 py-2 border border-[#23243a] focus:outline-none"
                    value={paymentStatusFilter}
                    onChange={e => setPaymentStatusFilter(e.target.value)}
                  >
                    {paymentStatusOptions.map(opt => (
                      <option key={opt} value={opt}>{opt}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="min-w-full text-left text-purple-100">
                  <thead>
                    <tr className="bg-[#23243a]">
                      <th className="py-3 px-4 rounded-tl-lg">Usuário</th>
                      <th className="py-3 px-4">Tipo</th>
                      <th className="py-3 px-4">Valor</th>
                      <th className="py-3 px-4">Status</th>
                      <th className="py-3 px-4">Data</th>
                      <th className="py-3 px-4 rounded-tr-lg">Ações</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredPaymentList.length === 0 && (
                      <tr>
                        <td colSpan={6} className="py-6 text-center text-purple-400">Nenhum pagamento encontrado.</td>
                      </tr>
                    )}
                    {filteredPaymentList.map(payment => (
                      <tr key={payment.id} className="border-b border-[#23243a] hover:bg-[#23243a]/60 transition-all">
                        <td className="py-3 px-4 font-semibold">{payment.user}</td>
                        <td className="py-3 px-4">{payment.type}</td>
                        <td className="py-3 px-4">R$ {payment.value.toFixed(2)}</td>
                        <td className="py-3 px-4">
                          <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                            payment.status === 'Pago' ? 'bg-green-700 text-green-100' :
                            payment.status === 'Pendente' ? 'bg-yellow-700 text-yellow-100' :
                            payment.status === 'Reembolsado' ? 'bg-blue-700 text-blue-100' :
                            'bg-red-700 text-red-100'
                          }`}>
                            {payment.status}
                          </span>
                        </td>
                        <td className="py-3 px-4">{payment.date}</td>
                        <td className="py-3 px-4 flex gap-2 flex-wrap">
                          <Button size="sm" className="bg-blue-700 hover:bg-blue-800 text-white">Ver Detalhes</Button>
                          {payment.status === 'Pago' && (
                            <Button size="sm" className="bg-red-700 hover:bg-red-800 text-white">Reembolsar</Button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
          {selectedModule === "analytics" && (
            <div className="w-full max-w-6xl flex flex-col min-h-[400px]">
              {/* Cards de métricas */}
              <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-6 mb-8">
                {analyticsMetrics.map((metric, idx) => (
                  <div key={idx} className={`bg-gradient-to-br ${metric.color} rounded-2xl p-6 shadow-xl flex flex-col items-center min-w-[120px]`}>
                    <span className="text-3xl font-bold text-white">{metric.value}</span>
                    <span className="text-purple-200 mt-2 font-medium">{metric.label}</span>
                  </div>
                ))}
              </div>
              {/* Filtros e tabela de relatórios */}
              <div className="bg-[#181a2a] border border-[#23243a] rounded-2xl p-8 shadow-xl flex flex-col">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 gap-4">
                  <span className="text-2xl font-bold text-purple-300">Relatórios</span>
                  <div className="flex gap-2 items-center flex-wrap">
                    <span className="text-purple-200">Tipo:</span>
                    <select
                      className="bg-[#23243a] text-purple-100 rounded-lg px-3 py-2 border border-[#23243a] focus:outline-none"
                      value={reportTypeFilter}
                      onChange={e => setReportTypeFilter(e.target.value)}
                    >
                      {reportTypeOptions.map(opt => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                    <span className="text-purple-200 ml-4">Período:</span>
                    <select
                      className="bg-[#23243a] text-purple-100 rounded-lg px-3 py-2 border border-[#23243a] focus:outline-none"
                      value={reportPeriodFilter}
                      onChange={e => setReportPeriodFilter(e.target.value)}
                    >
                      {reportPeriodOptions.map(opt => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <div className="overflow-x-auto">
                  <table className="min-w-full text-left text-purple-100">
                    <thead>
                      <tr className="bg-[#23243a]">
                        <th className="py-3 px-4 rounded-tl-lg">Nome do Relatório</th>
                        <th className="py-3 px-4">Tipo</th>
                        <th className="py-3 px-4">Período</th>
                        <th className="py-3 px-4">Data de Geração</th>
                        <th className="py-3 px-4 rounded-tr-lg">Ações</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredReportList.length === 0 && (
                        <tr>
                          <td colSpan={5} className="py-6 text-center text-purple-400">Nenhum relatório encontrado.</td>
                        </tr>
                      )}
                      {filteredReportList.map(report => (
                        <tr key={report.id} className="border-b border-[#23243a] hover:bg-[#23243a]/60 transition-all">
                          <td className="py-3 px-4 font-semibold">{report.name}</td>
                          <td className="py-3 px-4">{report.type}</td>
                          <td className="py-3 px-4">{report.period}</td>
                          <td className="py-3 px-4">{report.generated_at}</td>
                          <td className="py-3 px-4 flex gap-2 flex-wrap">
                            <Button size="sm" className="bg-blue-700 hover:bg-blue-800 text-white">Visualizar</Button>
                            <Button size="sm" className="bg-purple-700 hover:bg-purple-800 text-white">Exportar PDF</Button>
                            <Button size="sm" className="bg-green-700 hover:bg-green-800 text-white">Exportar Excel</Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
          {selectedModule === "settings" && (
            <div className="w-full max-w-6xl flex flex-col min-h-[400px]">
              {/* Cards de status técnicos */}
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6 mb-8">
                {technicalStatus.map((item, idx) => (
                  <div key={idx} className={`bg-gradient-to-br ${item.color} rounded-2xl p-6 shadow-xl flex flex-col items-center min-w-[100px]`}>
                    <span className="text-2xl font-bold text-white">{item.value}</span>
                    <span className="text-purple-200 mt-2 font-medium text-sm">{item.label}</span>
                  </div>
                ))}
              </div>
              {/* Tabela de integrações/APIs */}
              <div className="bg-[#181a2a] border border-[#23243a] rounded-2xl p-8 shadow-xl flex flex-col">
                <span className="text-2xl font-bold text-purple-300 mb-6">Integrações & APIs</span>
                <div className="overflow-x-auto">
                  <table className="min-w-full text-left text-purple-100">
                    <thead>
                      <tr className="bg-[#23243a]">
                        <th className="py-3 px-4 rounded-tl-lg">Nome</th>
                        <th className="py-3 px-4">Tipo</th>
                        <th className="py-3 px-4">Status</th>
                        <th className="py-3 px-4">Última Atualização</th>
                        <th className="py-3 px-4 rounded-tr-lg">Ações</th>
                      </tr>
                    </thead>
                    <tbody>
                      {integrationList.length === 0 && (
                        <tr>
                          <td colSpan={5} className="py-6 text-center text-purple-400">Nenhuma integração encontrada.</td>
                        </tr>
                      )}
                      {integrationList.map(integration => (
                        <tr key={integration.id} className="border-b border-[#23243a] hover:bg-[#23243a]/60 transition-all">
                          <td className="py-3 px-4 font-semibold">{integration.name}</td>
                          <td className="py-3 px-4">{integration.type}</td>
                          <td className="py-3 px-4">
                            <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                              integration.status === 'Ativo' ? 'bg-green-700 text-green-100' : 'bg-red-700 text-red-100'
                            }`}>
                              {integration.status}
                            </span>
                          </td>
                          <td className="py-3 px-4">{integration.updated_at}</td>
                          <td className="py-3 px-4 flex gap-2 flex-wrap">
                            <Button size="sm" className="bg-blue-700 hover:bg-blue-800 text-white">Editar</Button>
                            <Button size="sm" className="bg-red-700 hover:bg-red-800 text-white">Desativar</Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
          {selectedModule === "support" && (
            <div className="w-full max-w-6xl flex flex-col min-h-[400px]">
              {/* Cards de métricas de suporte */}
              <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-6 mb-8">
                {supportMetrics.map((metric, idx) => (
                  <div key={idx} className={`bg-gradient-to-br ${metric.color} rounded-2xl p-6 shadow-xl flex flex-col items-center min-w-[120px]`}>
                    <span className="text-3xl font-bold text-white">{metric.value}</span>
                    <span className="text-purple-200 mt-2 font-medium">{metric.label}</span>
                  </div>
                ))}
              </div>
              {/* Tabela de tickets de suporte */}
              <div className="bg-[#181a2a] border border-[#23243a] rounded-2xl p-8 shadow-xl flex flex-col">
                <span className="text-2xl font-bold text-purple-300 mb-6">Tickets de Suporte</span>
                <div className="overflow-x-auto">
                  <table className="min-w-full text-left text-purple-100">
                    <thead>
                      <tr className="bg-[#23243a]">
                        <th className="py-3 px-4 rounded-tl-lg">ID</th>
                        <th className="py-3 px-4">Usuário</th>
                        <th className="py-3 px-4">Assunto</th>
                        <th className="py-3 px-4">Status</th>
                        <th className="py-3 px-4">Data</th>
                        <th className="py-3 px-4 rounded-tr-lg">Ações</th>
                      </tr>
                    </thead>
                    <tbody>
                      {supportList.length === 0 && (
                        <tr>
                          <td colSpan={6} className="py-6 text-center text-purple-400">Nenhum ticket encontrado.</td>
                        </tr>
                      )}
                      {supportList.map(ticket => (
                        <tr key={ticket.id} className="border-b border-[#23243a] hover:bg-[#23243a]/60 transition-all">
                          <td className="py-3 px-4 font-semibold">#{ticket.id}</td>
                          <td className="py-3 px-4">{ticket.user}</td>
                          <td className="py-3 px-4">{ticket.subject}</td>
                          <td className="py-3 px-4">
                            <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                              ticket.status === 'Aberto' ? 'bg-yellow-700 text-yellow-100' :
                              ticket.status === 'Fechado' ? 'bg-green-700 text-green-100' :
                              'bg-blue-700 text-blue-100'
                            }`}>
                              {ticket.status}
                            </span>
                          </td>
                          <td className="py-3 px-4">{ticket.date}</td>
                          <td className="py-3 px-4 flex gap-2 flex-wrap">
                            <Button size="sm" className="bg-blue-700 hover:bg-blue-800 text-white">Visualizar</Button>
                            <Button size="sm" className="bg-purple-700 hover:bg-purple-800 text-white">Responder</Button>
                            {ticket.status !== 'Fechado' && (
                              <Button size="sm" className="bg-green-700 hover:bg-green-800 text-white">Fechar</Button>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
          {selectedModule !== "dashboard" && (
            <div className="w-full max-w-6xl bg-[#181a2a] border border-[#23243a] rounded-2xl p-10 shadow-xl flex flex-col items-center justify-center min-h-[400px]">
              <span className="text-2xl font-bold text-purple-300 mb-4">{MODULES.find(m => m.key === selectedModule)?.label}</span>
              <span className="text-purple-200 text-lg">Funcionalidade em desenvolvimento...<br/>Em breve você poderá gerenciar {MODULES.find(m => m.key === selectedModule)?.label?.toLowerCase()} aqui.</span>
            </div>
          )}
        </main>
      </div>
    </div>
  );
} 