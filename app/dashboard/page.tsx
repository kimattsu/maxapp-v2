"use client"

import React, { useState, useEffect, useMemo, useCallback, useRef, startTransition, useDeferredValue } from "react"

// Desabilitar SSR para esta página
export const dynamic = 'force-dynamic'
// Removido 'edge' runtime pois o arquivo é muito grande e pode causar lentidão
// export const runtime = 'edge'
export const preferredRegion = 'auto'
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog"
import { Switch } from "@/components/ui/switch"
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
// Importação dinâmica para evitar problemas de SSR
// import { Editor } from 'react-draft-wysiwyg';
// import { EditorState, convertToRaw, ContentState } from 'draft-js';
// import draftToHtml from 'draftjs-to-html';
// import htmlToDraft from 'html-to-draftjs';
// import 'react-draft-wysiwyg/dist/react-draft-wysiwyg.css';
import { X } from "lucide-react";
import { createClient } from "@supabase/supabase-js"
import QRCodeDisplay from "@/components/QRCodeDisplay"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"



const sidebarMenus = [
  {
    label: "Meus Apps",
    key: "meusapps",
    icon: (
      <svg width="20" height="20" fill="none" viewBox="0 0 24 24"><rect x="3" y="7" width="18" height="13" rx="2" stroke="currentColor" strokeWidth="2"/><path d="M16 3v4M8 3v4" stroke="currentColor" strokeWidth="2"/></svg>
    ),
    sub: ["Gerenciar Apps", "+ Criar Novo App"]
  },
  {
    label: "Gerenciar Clientes",
    key: "gerenciarclientes",
    icon: (
      <svg width="20" height="20" fill="none" viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" stroke="currentColor" strokeWidth="2"/><circle cx="9" cy="7" r="4" stroke="currentColor" strokeWidth="2"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" stroke="currentColor" strokeWidth="2"/></svg>
    ),
    sub: []
  },
  {
    label: "Integrações",
    key: "integracoes",
    icon: (
      <svg width="20" height="20" fill="none" viewBox="0 0 24 24"><rect x="3" y="11" width="18" height="7" rx="2" stroke="currentColor" strokeWidth="2"/><path d="M7 11V7a5 5 0 0110 0v4" stroke="currentColor" strokeWidth="2"/></svg>
    ),
    sub: ["Plataformas", "WhatsApp", "APIs"]
  },
  {
    label: "Academy MaxApp",
    key: "academy",
    icon: (
      <svg width="20" height="20" fill="none" viewBox="0 0 24 24"><path d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" stroke="currentColor" strokeWidth="2"/></svg>
    ),
    sub: ["Video Aulas"]
  },
  {
    label: "Suporte",
    key: "suporte",
    icon: (
      <svg width="20" height="20" fill="none" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/><path d="M9 9h.01M15 9h.01M12 17a5 5 0 005-5V9a5 5 0 00-10 0v3a5 5 0 005 5z" stroke="currentColor" strokeWidth="2"/></svg>
    ),
    sub: ["Central de Ajuda", "Contato"]
  },
  {
    label: "Perfil",
    key: "perfil",
    icon: (
      <svg width="20" height="20" fill="none" viewBox="0 0 24 24"><circle cx="12" cy="8" r="4" stroke="currentColor" strokeWidth="2"/><path d="M4 20c0-2.21 3.582-4 8-4s8 1.79 8 4" stroke="currentColor" strokeWidth="2"/></svg>
    ),
    sub: []
  },
]

const phoneTabs = [
  { key: "login", label: "Tela de Login" },
  { key: "home", label: "Tela de Home" },
]

// Adicione o array de plataformas no topo do componente (após os imports):
const PLATFORMS = [
  { name: "Hotmart", logo: "/logos/hotmart.png", desc: "A maior plataforma de produtos digitais da América Latina.", badge: "Popular" },
  { name: "Eduzz", logo: "/logos/eduzz.png", desc: "Venda, distribua e gerencie produtos digitais facilmente." },
  { name: "Kiwify", logo: "/logos/kiwify.png", desc: "Plataforma completa para infoprodutores venderem online.", badge: "Novo" },
  { name: "PerfectPay", logo: "/logos/perfectpay.png", desc: "Soluções de pagamento para negócios digitais." },
  { name: "Cartpanda", logo: "/logos/cartpanda.png", desc: "Checkout otimizado para aumentar suas conversões." },
  { name: "Cakto", logo: "/logos/cakto.png", desc: "Automação de vendas e gestão de afiliados." },
  { name: "Kirvano", logo: "/logos/kirvano.png", desc: "Gestão de assinaturas e pagamentos recorrentes." },
  { name: "Lastlink", logo: "/logos/lastlink.png", desc: "Monetize comunidades e conteúdos exclusivos." },
];

interface SuporteArtigo {
  id: string;
  categoria: string;
  titulo: string;
  resumo: string;
  passos: string[];
  tags?: string[];
  tempoLeitura?: string;
  destaque?: string;
  recursos?: Array<{ titulo: string; link?: string }>;
}

interface SuporteFaq {
  id: string;
  pergunta: string;
  resposta: string;
}

interface RegistroContato {
  id: string;
  nome: string;
  email: string;
  assunto: string;
  mensagem: string;
  preferencia: "email" | "whatsapp";
  telefone?: string;
  status: "Recebido" | "Respondido" | "Resolvido";
  data: string;
}

type ContatoFormField = "nome" | "email" | "assunto" | "mensagem" | "preferencia" | "telefone";

const SUPORTE_CATEGORIAS: Array<{ key: string; label: string; descricao: string; destaque?: string }> = [
  {
    key: "todas",
    label: "Todos os tópicos",
    descricao: "Veja todos os artigos disponíveis na central de ajuda."
  },
  {
    key: "primeiros-passos",
    label: "Primeiros passos",
    descricao: "Configure seu MaxApp em poucos minutos com tutoriais guiados.",
    destaque: "Recomendado para novos usuários"
  },
  {
    key: "apps",
    label: "Gerenciamento de apps",
    descricao: "Aprenda a estruturar conteúdo, produtos e comunidade nos seus apps."
  },
  {
    key: "vendas",
    label: "Vendas e monetização",
    descricao: "Estratégias para vender mais e reduzir cancelamentos usando o MaxApp.",
    destaque: "Inclui playbooks prontos"
  },
  {
    key: "integracoes",
    label: "Integrações",
    descricao: "Conecte o MaxApp às principais plataformas e otimize seu fluxo."
  }
];

const SUPORTE_ARTIGOS: SuporteArtigo[] = [
  {
    id: "configurando-primeiro-app",
    categoria: "primeiros-passos",
    titulo: "Configurando seu primeiro app do zero",
    resumo: "Entenda o passo a passo para criar, personalizar e publicar seu primeiro aplicativo no MaxApp.",
    tempoLeitura: "5 min",
    tags: ["setup", "personalização"],
    passos: [
      "Acesse o menu Meus Apps e clique em + Criar Novo App.",
      "Informe o nome, nicho e público alvo para gerar a base do app.",
      "Personalize as cores e identidade visual na aba Aparência.",
      "Adicione os primeiros conteúdos e produtos para liberar o app.",
      "Clique em Publicar para gerar o link de acesso compartilhável."
    ],
    recursos: [
      { titulo: "Vídeo explicativo: Criando seu primeiro App", link: "https://youtube.com" },
      { titulo: "Checklist de publicação", link: "https://maxapp.notion.site" }
    ]
  },
  {
    id: "organizando-conteudos",
    categoria: "apps",
    titulo: "Como organizar conteúdos e módulos dentro do seu app",
    resumo: "Estruture aulas, materiais bônus e playlists para facilitar a jornada do usuário.",
    tempoLeitura: "6 min",
    tags: ["conteúdo", "organização"],
    passos: [
      "No menu Gerenciar Apps escolha o app que deseja editar.",
      "Utilize as seções de Conteúdo para criar categorias e módulos.",
      "Arraste os cards para reorganizar a ordem dos materiais.",
      "Ative a visibilidade quando estiver pronto para publicar.",
      "Use a pré-visualização do app para validar a experiência."
    ],
    recursos: [
      { titulo: "Template de cronograma de aulas", link: "https://maxapp.notion.site" }
    ]
  },
  {
    id: "monetizando-ofertas",
    categoria: "vendas",
    titulo: "Estratégias para monetizar suas ofertas dentro do MaxApp",
    resumo: "Defina planos, upsells e benefícios exclusivos para aumentar a receita recorrente.",
    tempoLeitura: "7 min",
    tags: ["monetização", "planos"],
    passos: [
      "Crie planos diferenciados na área de Vendas > Planos e Assinaturas.",
      "Defina benefícios exclusivos para cada plano (ex: aulas bônus, comunidade).",
      "Configure notificações push para campanhas de upgrade.",
      "Use cupons de desconto temporário para acelerar conversões.",
      "Acompanhe métricas na aba de Relatórios para otimizar ofertas."
    ],
    recursos: [
      { titulo: "Planilha de projeção de receita", link: "https://maxapp.notion.site" }
    ]
  },
  {
    id: "reduzindo-reembolsos",
    categoria: "vendas",
    titulo: "Como diminuir o reembolso usando fluxos no WhatsApp",
    resumo: "Crie jornadas automatizadas para apoiar o aluno recém-comprado e reduzir cancelamentos.",
    tempoLeitura: "4 min",
    tags: ["whatsapp", "retenção"],
    passos: [
      "Integre o WhatsApp via Integrações > WhatsApp.",
      "Configure mensagens automáticas de boas-vindas com links úteis.",
      "Dispare lembretes de consumo para quem não acessou nos últimos 3 dias.",
      "Crie um fluxo de suporte rápido para clientes que solicitam ajuda.",
      "Analise os feedbacks e marque solicitações resolvidas na Área de Contato."
    ]
  },
  {
    id: "integ-hotmart",
    categoria: "integracoes",
    titulo: "Integração completa com a Hotmart",
    resumo: "Envie leads e compradores automaticamente da Hotmart para o MaxApp.",
    tempoLeitura: "8 min",
    tags: ["hotmart", "webhook"],
    passos: [
      "Acesse Integrações > Plataformas e clique em Hotmart.",
      "Copie a URL de webhook gerada pelo MaxApp.",
      "Na Hotmart, acesse Ferramentas > Webhooks e registre a URL.",
      "Selecione os eventos de compra e assinatura que deseja sincronizar.",
      "Teste uma compra para validar a integração e confira os logs."
    ]
  },
  {
    id: "integ-whatsapp",
    categoria: "integracoes",
    titulo: "Enviando notificações automatizadas pelo WhatsApp",
    resumo: "Aprenda a criar fluxos de mensagens para engajar usuários e vender mais.",
    tempoLeitura: "5 min",
    tags: ["whatsapp", "automação"],
    passos: [
      "Ative o módulo WhatsApp em Integrações.",
      "Cadastre o número oficial e configure a mensagem de boas-vindas.",
      "Crie templates aprovados (HSM) para campanhas automáticas.",
      "Segmente usuários por interesses usando tags do MaxApp.",
      "Monitore métricas de abertura e respostas para otimizar os fluxos."
    ]
  }
];

const SUPORTE_FAQ: SuporteFaq[] = [
  {
    id: "faq-tempo-resposta",
    pergunta: "Qual o tempo médio de resposta do suporte?",
    resposta: "Nosso time responde solicitações em até 1 dia útil. Mensagens urgentes via WhatsApp são priorizadas e retornadas em até 4 horas."
  },
  {
    id: "faq-migracao",
    pergunta: "Posso migrar alunos de outra plataforma para o MaxApp?",
    resposta: "Sim. Você pode importar planilhas CSV com usuários e liberar o acesso automaticamente. Consulte o artigo 'Configurando seu primeiro app' para o passo a passo."
  },
  {
    id: "faq-integracoes",
    pergunta: "Quais integrações estão disponíveis?",
    resposta: "Atualmente oferecemos integrações com Hotmart, Eduzz, Kiwify, PerfectPay, Cartpanda, Cakto, Kirvano e Lastlink, além de Webhooks customizados."
  },
  {
    id: "faq-planos",
    pergunta: "Como altero o plano de um assinante manualmente?",
    resposta: "Acesse Gerenciar Clientes, selecione o assinante e clique em 'Editar'. Lá você pode promover para outro plano, liberar aulas extras ou pausar acessos."
  }
];

// Verificar se as variáveis de ambiente estão definidas
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error(
    'Variáveis de ambiente do Supabase não configuradas. ' +
    'Crie um arquivo .env.local com NEXT_PUBLIC_SUPABASE_URL e NEXT_PUBLIC_SUPABASE_ANON_KEY. ' +
    'Consulte o arquivo env-template.txt para mais informações.'
  );
}

const supabase = createClient(supabaseUrl, supabaseAnonKey)



// Hook otimizado para URLs de imagens sem flicker
const useStableImageURL = (file: File | null) => {
  const [url, setUrl] = useState<string>('');
  
  useEffect(() => {
    if (typeof window === 'undefined' || !file) {
      setUrl('');
      return;
    }
    
    const objectURL = URL.createObjectURL(file);
    setUrl(objectURL);
    
    return () => {
      URL.revokeObjectURL(objectURL);
    };
  }, [file]);
  
  return url;
};

// Helper function para criar URLs de objetos de forma segura para SSR
const createObjectURL = (file: File | null): string => {
  if (typeof window === 'undefined' || !file) return '';
  try {
    const url = URL.createObjectURL(file);
    return url;
  } catch (error) {
    return '';
  }
}

// Função para converter cor hex para RGB
const hexToRgb = (hex: string): { r: number; g: number; b: number } | null => {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result ? {
    r: parseInt(result[1], 16),
    g: parseInt(result[2], 16),
    b: parseInt(result[3], 16)
  } : null;
};

// Função para calcular luminância de uma cor
const getLuminance = (r: number, g: number, b: number): number => {
  const [rs, gs, bs] = [r / 255, g / 255, b / 255].map(c => {
    if (c <= 0.03928) {
      return c / 12.92;
    }
    return Math.pow((c + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs;
};

// Função para calcular contraste entre duas cores
const getContrastRatio = (color1: string, color2: string): number => {
  const rgb1 = hexToRgb(color1);
  const rgb2 = hexToRgb(color2);
  
  if (!rgb1 || !rgb2) return 1;
  
  const lum1 = getLuminance(rgb1.r, rgb1.g, rgb1.b);
  const lum2 = getLuminance(rgb2.r, rgb2.g, rgb2.b);
  
  const brightest = Math.max(lum1, lum2);
  const darkest = Math.min(lum1, lum2);
  
  return (brightest + 0.05) / (darkest + 0.05);
};

// Função para determinar se uma cor é clara ou escura
const isLightColor = (color: string): boolean => {
  const rgb = hexToRgb(color);
  if (!rgb) return false;
  
  const luminance = getLuminance(rgb.r, rgb.g, rgb.b);
  return luminance > 0.5;
};
// Função para gerar cores de campo baseadas na cor de fundo
const generateFieldColors = (backgroundColor: string) => {
  const isLight = isLightColor(backgroundColor);
  
  if (isLight) {
    // Fundo claro: campos escuros
    return {
      fieldBg: 'rgba(0, 0, 0, 0.8)',
      fieldText: '#ffffff',
      fieldBorder: 'rgba(255, 255, 255, 0.3)',
      fieldPlaceholder: 'rgba(255, 255, 255, 0.6)',
      fieldIcon: 'rgba(255, 255, 255, 0.7)'
    };
  } else {
    // Fundo escuro: campos claros
    return {
      fieldBg: 'rgba(255, 255, 255, 0.9)',
      fieldText: '#000000',
      fieldBorder: 'rgba(0, 0, 0, 0.2)',
      fieldPlaceholder: 'rgba(0, 0, 0, 0.6)',
      fieldIcon: 'rgba(0, 0, 0, 0.7)'
    };
  }
};

// Função para gerar gradiente de fundo baseado na cor escolhida
const generateBackgroundGradient = (baseColor: string) => {
  const rgb = hexToRgb(baseColor);
  if (!rgb) return 'linear-gradient(135deg, #0f0f23 0%, #1a1a2e 50%, #16213e 100%)';
  
  // Criar variações da cor base para o gradiente
  const lighter = `rgba(${Math.min(255, rgb.r + 30)}, ${Math.min(255, rgb.g + 30)}, ${Math.min(255, rgb.b + 30)}, 0.8)`;
  const darker = `rgba(${Math.max(0, rgb.r - 50)}, ${Math.max(0, rgb.g - 50)}, ${Math.max(0, rgb.b - 50)}, 0.9)`;
  const base = `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0.7)`;
  
  return `linear-gradient(135deg, ${darker} 0%, ${base} 50%, ${lighter} 100%)`;
};

// Função para gerar gradiente do botão baseado na cor secundária
const generateButtonGradient = (buttonColor: string) => {
  const rgb = hexToRgb(buttonColor);
  if (!rgb) return 'linear-gradient(to right, #6366f1, #8b5cf6)';
  
  // Criar uma versão mais escura para o gradiente
  const darkerR = Math.max(0, rgb.r - 40);
  const darkerG = Math.max(0, rgb.g - 40);
  const darkerB = Math.max(0, rgb.b - 40);
  
  return `linear-gradient(to right, ${buttonColor}, rgb(${darkerR}, ${darkerG}, ${darkerB}))`;
};

const generateButtonTextColor = (buttonColor: string) => {
  const isLight = isLightColor(buttonColor);
  return isLight ? '#000000' : '#ffffff';
};

// Função para aplicar estilos de placeholder dinamicamente
const applyPlaceholderStyles = (placeholderColor: string) => {
  if (typeof window !== 'undefined') {
    const style = document.createElement('style');
    style.id = 'dynamic-placeholder-styles';
    style.textContent = `
      .dynamic-field::placeholder {
        color: ${placeholderColor} !important;
        opacity: 1;
      }
      .dynamic-field::-webkit-input-placeholder {
        color: ${placeholderColor} !important;
        opacity: 1;
      }
      .dynamic-field::-moz-placeholder {
        color: ${placeholderColor} !important;
        opacity: 1;
      }
      .dynamic-field:-ms-input-placeholder {
        color: ${placeholderColor} !important;
        opacity: 1;
      }
    `;
    
    // Remove estilos anteriores
    const existingStyle = document.getElementById('dynamic-placeholder-styles');
    if (existingStyle) {
      existingStyle.remove();
    }
    
    document.head.appendChild(style);
  }
};

 



function DashboardPageContent() {
  const [selectedMenu, setSelectedMenu] = useState("meusapps")
  const [openSub, setOpenSub] = useState<string | null>(null)
  const [selectedSub, setSelectedSub] = useState<string | null>(null)
  const [phoneTab, setPhoneTab] = useState("login")
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [whatsappTab, setWhatsappTab] = useState("sessoes")
  const [categoriaVideo, setCategoriaVideo] = useState<"introducao" | "avancadas">("introducao")
  const [categoriaModalAberta, setCategoriaModalAberta] = useState<"introducao" | "avancadas" | null>(null)
  const [videoAtualAssistindo, setVideoAtualAssistindo] = useState<{titulo: string, descricao: string, url?: string} | null>(null)
  const [itemExpandido, setItemExpandido] = useState<string | null>(null)
  const [suporteCategoriaAtiva, setSuporteCategoriaAtiva] = useState<string>("todas")
  const [suporteBusca, setSuporteBusca] = useState("")
  const [artigoSelecionado, setArtigoSelecionado] = useState<SuporteArtigo | null>(SUPORTE_ARTIGOS[0] ?? null)
  const [faqAberta, setFaqAberta] = useState<string | null>(null)
  const [contatosSuporte, setContatosSuporte] = useState<RegistroContato[]>([])
  const [contatoForm, setContatoForm] = useState({
    nome: "",
    email: "",
    assunto: "",
    mensagem: "",
    preferencia: "email" as "email" | "whatsapp",
    telefone: ""
  })
  const [contatoErro, setContatoErro] = useState<string | null>(null)
  const [contatoSucesso, setContatoSucesso] = useState<string | null>(null)
  
  // Estrutura de vídeos por categoria
  const videosPorCategoria = {
    introducao: [
      {titulo: "Criando seu primeiro App", descricao: "Aprenda a criar seu primeiro aplicativo no MaxApp", url: undefined},
      {titulo: "Integrações com Plataformas", descricao: "Aprenda a integrar seu app com diferentes plataformas", url: undefined, isSubmenu: true, subVideos: [
        {titulo: "Integrando na Hotmart", descricao: "Aprenda a integrar seu app com a plataforma Hotmart", url: undefined},
        {titulo: "Integrando na Kiwify", descricao: "Tutorial completo sobre como integrar com a Kiwify", url: undefined},
        {titulo: "Integrando na Payt", descricao: "Como configurar a integração com a Payt no seu app", url: undefined},
        {titulo: "Integrando na Kirvano", descricao: "Aprenda a integrar seu app com a plataforma Kirvano", url: undefined},
        {titulo: "Integrando na Ticto", descricao: "Tutorial sobre como integrar com a Ticto", url: undefined},
        {titulo: "Integrando na Last Link", descricao: "Como configurar a integração com Last Link", url: undefined},
        {titulo: "Integrando na Perfect Pay", descricao: "Aprenda a integrar seu app com Perfect Pay", url: undefined},
        {titulo: "Integrando CartPanda", descricao: "Tutorial completo sobre como integrar com CartPanda", url: undefined},
        {titulo: "Integrando Cakto", descricao: "Como configurar a integração com Cakto no seu app", url: undefined}
      ]},
      {titulo: "Personalizando Cores e identidade visual", descricao: "Como personalizar as cores e a identidade visual do seu app", url: undefined},
      {titulo: "Produtos", descricao: "Como gerenciar e configurar produtos no seu app", url: undefined},
      {titulo: "Feed", descricao: "Aprenda a configurar e gerenciar o feed do seu app", url: undefined},
      {titulo: "Notificações", descricao: "Configure e gerencie notificações para seus usuários", url: undefined},
      {titulo: "Integração com WhatsApp", descricao: "Aprenda a integrar e configurar o WhatsApp no seu app", url: undefined}
    ],
    avancadas: [
      {titulo: "Criando um ebook com o Gamma App", descricao: "Aprenda a criar ebooks profissionais usando o Gamma App", url: undefined},
      {titulo: "Como usar o Prompt Premium para criar infoprodutos", descricao: "Descubra como usar prompts premium para criar infoprodutos de alta qualidade", url: undefined},
      {titulo: "Como criar avatar com IA", descricao: "Aprenda a criar avatares realistas usando inteligência artificial", url: undefined},
      {titulo: "Como usar o dreamface lip Sync", descricao: "Tutorial completo sobre como usar o Dreamface para sincronização labial", url: undefined},
      {titulo: "Como usar o Eleven Labs", descricao: "Aprenda a usar o Eleven Labs para criar vozes sintéticas profissionais", url: undefined},
      {titulo: "Como usar o Leonardo IA", descricao: "Descubra como usar o Leonardo IA para criar imagens incríveis", url: undefined},
      {titulo: "Como criar uma logotipo para seu produto com IA", descricao: "Aprenda a criar logotipos profissionais usando inteligência artificial", url: undefined},
      {titulo: "Como usar o sora 2 gratuito", descricao: "Tutorial sobre como usar o Sora 2 gratuitamente para criar vídeos", url: undefined},
      {titulo: "Como fazer criativos com o sora 2 do seu produto", descricao: "Aprenda a criar criativos promocionais usando o Sora 2", url: undefined},
      {titulo: "Como fazer Videos com Veo 3", descricao: "Tutorial completo sobre como criar vídeos usando o Veo 3", url: undefined},
      {titulo: "Como pagar mais barato nas ferramentas de edição e IA * GGMAX *", descricao: "Descubra como economizar nas ferramentas de edição e IA com o GGMAX", url: undefined},
      {titulo: "Estratégia para aumentar suas vendas", descricao: "Táticas avançadas para escalar as vendas do seu negócio", url: undefined},
      {titulo: "Como fazer seu cliente comprar mais vezes de você", descricao: "Aprenda técnicas para aumentar a recompra e fidelização", url: undefined},
      {titulo: "Como criar Orderbump para seu produto", descricao: "Passo a passo para implementar order bumps que aumentam o ticket médio", url: undefined},
      {titulo: "Como diminuir o reembolso (WhatsApp)", descricao: "Estratégias via WhatsApp para reduzir pedidos de reembolso", url: undefined}
    ]
  }
  const [openNovaSessaoModal, setOpenNovaSessaoModal] = useState(false)
  const [nomeSessao, setNomeSessao] = useState("")
  const [sessoes, setSessoes] = useState<Array<{id: string, nome: string, status: 'iniciando' | 'conectado' | 'pendente' | 'desconectado', dataCriacao: string}>>([])
  const [openConectarModal, setOpenConectarModal] = useState(false)
  const [sessaoConectando, setSessaoConectando] = useState<string | null>(null)
  const [tentativaQR, setTentativaQR] = useState(1)
  const [qrCodeGerado, setQrCodeGerado] = useState(false)
  const [dadosCarregados, setDadosCarregados] = useState(false)
  const [menuAberto, setMenuAberto] = useState<string | null>(null)
  const [sessaoAguardandoQR, setSessaoAguardandoQR] = useState<string | null>(null)
  const [tentativaQRDireita, setTentativaQRDireita] = useState(1)
  const [qrCodeGeradoDireita, setQrCodeGeradoDireita] = useState(false)
  const [produtosVinculados, setProdutosVinculados] = useState<{[sessaoId: string]: string[]}>({})
  const [openVincularProdutosModal, setOpenVincularProdutosModal] = useState(false)
  const [sessaoVincularProdutos, setSessaoVincularProdutos] = useState<string | null>(null)
  const [qrCodeData, setQrCodeData] = useState<{[sessaoId: string]: string}>({})
  const [simulandoConexao, setSimulandoConexao] = useState<{[sessaoId: string]: boolean}>({})
  const [showConexaoSucesso, setShowConexaoSucesso] = useState(false)
  const [sessaoConectadaNome, setSessaoConectadaNome] = useState("")
  const [openDeletarSessaoModal, setOpenDeletarSessaoModal] = useState(false)
  const [sessaoParaDeletar, setSessaoParaDeletar] = useState<string | null>(null)
  
  // Estados para Templates
  const [templates, setTemplates] = useState<Array<{
    id: string;
    categoria: string;
    sessaoId: string;
    mensagem: string;
    ativo: boolean;
    apenasTexto: boolean;
    aCliente: boolean;
  }>>([])
  const [openNovoTemplateModal, setOpenNovoTemplateModal] = useState(false)
  const [openEditarTemplateModal, setOpenEditarTemplateModal] = useState(false)
  const [templateEditando, setTemplateEditando] = useState<string | null>(null)
  const [categoriaTemplate, setCategoriaTemplate] = useState("pagamento_confirmado")
  const [mensagemTemplate, setMensagemTemplate] = useState("")
  const [sessaoTemplate, setSessaoTemplate] = useState("")
  const [tipoEnvioTemplate, setTipoEnvioTemplate] = useState("texto")
  const [arquivoTemplate, setArquivoTemplate] = useState<File | null>(null)
  const [imagemTemplate, setImagemTemplate] = useState<File | null>(null)
  const [aClienteTemplate, setAClienteTemplate] = useState(true)
  const [aAdminTemplate, setAAdminTemplate] = useState(false)
  const [delayTemplate, setDelayTemplate] = useState("0")
  const [previewTab, setPreviewTab] = useState<"edit" | "preview">("edit")
  const [categoriasExpandidas, setCategoriasExpandidas] = useState<{[key: string]: boolean}>({
    pagamento_confirmado: true,
    entrega_produto: true,
    pagamento_pendente: true,
    pagamento_falhou: true,
    pagamento_reembolsado: false,
    pagamento_expirado: false,
    pagamento_cancelado: false
  })
  // Ref para rastrear se o template de exemplo já foi criado
  const templateExemploCriado = useRef(false)
  
  // Handler otimizado para mensagem template
  const handleMensagemTemplateChange = useCallback((e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setMensagemTemplate(e.target.value);
  }, [])
  
  // Fechar menu ao clicar fora
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      if (menuAberto && !target.closest('.menu-dropdown') && !target.closest('button')) {
        setMenuAberto(null);
      }
    };
    if (menuAberto) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [menuAberto]);
  
  // Estado para os dados gerais
  const [dadosGerais, setDadosGerais] = useState({
    nome: "MaxApp",
    logo: "#8241F9",
    idioma: "Português",
    tipo: "Login Completo - E-mail e Senha"
  })
  // Estado para os switches
  const [exibirNomes, setExibirNomes] = useState(true)
  const [desativarComunidade, setDesativarComunidade] = useState(false)
  const [cadastroGratuito, setCadastroGratuito] = useState(false)
  // Estado para banners
  const [banner1, setBanner1] = useState<File | null>(null)
  const [banner2, setBanner2] = useState<File | null>(null)
  const [banner3, setBanner3] = useState<File | null>(null)
  

  const [linkBanner1, setLinkBanner1] = useState("")
  const [linkBanner2, setLinkBanner2] = useState("")
  const [linkBanner3, setLinkBanner3] = useState("")
  const [openEmailModal, setOpenEmailModal] = useState(false)
  const [supportEmail, setSupportEmail] = useState("")
  const [tempEmail, setTempEmail] = useState("")
  // Estado para foto de perfil do usuário
  const [fotoPerfil, setFotoPerfil] = useState<string | null>(null)
  const [fotoPerfilFile, setFotoPerfilFile] = useState<File | null>(null)
  // Estado para dados do usuário logado
  const [usuarioLogado, setUsuarioLogado] = useState<{nome: string, email: string, telefone?: string, plano?: string} | null>(null)
  // Estado para nova senha no perfil
  const [novaSenhaPerfil, setNovaSenhaPerfil] = useState("")
  const [showNovaSenhaPerfil, setShowNovaSenhaPerfil] = useState(false)
  // Estado para menu dropdown do perfil
  const [menuPerfilAberto, setMenuPerfilAberto] = useState(false)
  const [openWhatsappModal, setOpenWhatsappModal] = useState(false)
  const [supportWhatsapp, setSupportWhatsapp] = useState("")
  const [tempWhatsapp, setTempWhatsapp] = useState("")
  const [supportImage, setSupportImage] = useState<File | null>(null)
  const [openSupportModal, setOpenSupportModal] = useState(false)
  // Estado para logo do app
  const [logoFile, setLogoFile] = useState<File | null>(null)
  // Estado para apps criados
  const [appsCriados, setAppsCriados] = useState<Array<{
    id: string
    nome: string
    logo: string
    idioma: string
    tipo: string
    exibirNomes: boolean
    desativarComunidade: boolean
    cadastroGratuito: boolean
    banners: Array<{file: File | null, link: string}>
    logoFile: File | null
    dataCriacao: Date
    etapa: number
    // Adicionados para passo 2 e 3
    tipoLiberacao?: string
    diasAposCompra?: string
    tipoOferta?: string
    urlPaginaVendas?: string
    idProduto?: string
    idsProdutos?: string[]
    logoProdutoFile?: File | null
    tituloConteudo?: string
    descricaoConteudo?: string
    tipoConteudo?: string
    anexoConteudo?: File | null
    capaConteudo?: File | null
  }>>([])
  // Carregar dados do localStorage de forma otimizada (combinado em um único useEffect)
  useEffect(() => {
    // Usar requestIdleCallback ou setTimeout para não bloquear a renderização inicial
    const loadData = () => {
      try {
        // Carregar apps
        const savedApps = localStorage.getItem('appmax_apps');
        if (savedApps) {
          const parsedApps = JSON.parse(savedApps);
          const appsWithDates = parsedApps.map((app: any) => ({
            ...app,
            dataCriacao: new Date(app.dataCriacao)
          }));
          setAppsCriados(appsWithDates);
        }
        
        // Carregar clientes
        const savedClientes = localStorage.getItem('appmax_clientes');
        if (savedClientes) {
          const parsedClientes = JSON.parse(savedClientes);
          const clientesComApps = parsedClientes.map((cliente: any) => ({
            ...cliente,
            appsIds: cliente.appsIds || []
          }));
          setClientes(clientesComApps);
        }
        
        // Carregar sessões do WhatsApp
        const savedSessoes = localStorage.getItem('appmax_whatsapp_sessoes');
        if (savedSessoes) {
          try {
            const parsedSessoes = JSON.parse(savedSessoes);
            if (parsedSessoes && Array.isArray(parsedSessoes) && parsedSessoes.length > 0) {
              setSessoes(parsedSessoes);
            }
          } catch (error) {
            console.error('Erro ao carregar sessões do localStorage:', error);
          }
        }
        
        // Carregar templates do WhatsApp
        const savedTemplates = localStorage.getItem('appmax_whatsapp_templates');
        if (savedTemplates) {
          try {
            const parsedTemplates = JSON.parse(savedTemplates);
            if (parsedTemplates && Array.isArray(parsedTemplates) && parsedTemplates.length > 0) {
              setTemplates(parsedTemplates);
            }
          } catch (error) {
            console.error('Erro ao carregar templates do localStorage:', error);
          }
        }
        
        // Carregar produtos vinculados
        const savedProdutosVinculados = localStorage.getItem('appmax_whatsapp_produtos_vinculados');
        if (savedProdutosVinculados) {
          try {
            const parsedProdutosVinculados = JSON.parse(savedProdutosVinculados);
            if (parsedProdutosVinculados && typeof parsedProdutosVinculados === 'object' && Object.keys(parsedProdutosVinculados).length > 0) {
              setProdutosVinculados(parsedProdutosVinculados);
            }
          } catch (error) {
            console.error('Erro ao carregar produtos vinculados do localStorage:', error);
          }
        }
        
        // Marcar que os dados foram carregados
        setDadosCarregados(true);
        
        // Carregar configurações de suporte
        const savedSupportWhatsapp = localStorage.getItem('appmax_support_whatsapp');
        if (savedSupportWhatsapp) {
          setSupportWhatsapp(savedSupportWhatsapp);
        }
        
        const savedSupportEmail = localStorage.getItem('appmax_support_email');
        if (savedSupportEmail) {
          setSupportEmail(savedSupportEmail);
        }
        
        const savedSupportContacts = localStorage.getItem('appmax_support_contacts');
        if (savedSupportContacts) {
          try {
            const parsedContacts = JSON.parse(savedSupportContacts);
            if (Array.isArray(parsedContacts)) {
              setContatosSuporte(parsedContacts);
            }
          } catch (error) {
            console.error('Erro ao carregar contatos do suporte:', error);
          }
        }
        
        // Carregar foto de perfil
        const savedFotoPerfil = localStorage.getItem('appmax_foto_perfil');
        if (savedFotoPerfil) {
          setFotoPerfil(savedFotoPerfil);
        }
        // Carregar dados do usuário logado
        const savedUsuarioLogado = localStorage.getItem('appmax_usuario_logado');
        if (savedUsuarioLogado) {
          try {
            const usuario = JSON.parse(savedUsuarioLogado);
            // Se o telefone não estiver no usuarioLogado, buscar na lista de usuários
            if (!usuario.telefone && usuario.email) {
              const usuariosSalvos = localStorage.getItem('appmax_usuarios');
              if (usuariosSalvos) {
                try {
                  const usuarios = JSON.parse(usuariosSalvos);
                  const usuarioCompleto = usuarios.find((u: any) => u.email === usuario.email);
                  if (usuarioCompleto) {
                    if (usuarioCompleto.telefone) {
                      usuario.telefone = usuarioCompleto.telefone;
                    }
                    // Carregar plano do usuário se existir
                    if (usuarioCompleto.plano) {
                      usuario.plano = usuarioCompleto.plano;
                    }
                  }
                } catch (error) {
                  console.error('Erro ao buscar telefone do usuário:', error);
                }
              }
            }
            setUsuarioLogado(usuario);
            // Atualizar nome nos dados gerais se ainda estiver como padrão
            if (usuario.nome && dadosGerais.nome === "MaxApp") {
              setDadosGerais(prev => ({ ...prev, nome: usuario.nome }));
            }
            // Atualizar email de suporte se não estiver definido
            if (usuario.email && !supportEmail) {
              setSupportEmail(usuario.email);
            }
          } catch (error) {
            console.error('Erro ao carregar usuário logado:', error);
          }
        }
      } catch (error) {
        // Silenciar erro em produção ou logar de forma não bloqueante
        if (process.env.NODE_ENV === 'development') {
          console.error('Erro ao carregar dados do localStorage:', error);
        }
      }
    };

    // Priorizar renderização, carregar dados em background
    if (typeof window !== 'undefined') {
      // Marcar loading como false após renderização inicial
      setIsInitialLoading(false);
      
      // Usar requestIdleCallback se disponível, caso contrário setTimeout
      if ('requestIdleCallback' in window && typeof (window as any).requestIdleCallback === 'function') {
        (window as any).requestIdleCallback(loadData, { timeout: 100 });
      } else {
        setTimeout(loadData, 0);
      }
    } else {
      setIsInitialLoading(false);
    }
  }, []);
  
  // Templates de exemplo só são criados quando uma nova sessão é criada
  // Não criar templates de exemplo automaticamente aqui
  
  // Salvar sessões no localStorage sempre que mudarem (após o carregamento inicial)
  useEffect(() => {
    if (dadosCarregados) {
      try {
        localStorage.setItem('appmax_whatsapp_sessoes', JSON.stringify(sessoes));
      } catch (error) {
        console.error('Erro ao salvar sessões no localStorage:', error);
      }
    }
  }, [sessoes, dadosCarregados]);
  
  // Salvar templates no localStorage sempre que mudarem (após o carregamento inicial)
  useEffect(() => {
    if (dadosCarregados) {
      try {
        localStorage.setItem('appmax_whatsapp_templates', JSON.stringify(templates));
      } catch (error) {
        console.error('Erro ao salvar templates no localStorage:', error);
      }
    }
  }, [templates, dadosCarregados]);
  
  // Salvar produtos vinculados no localStorage sempre que mudarem (após o carregamento inicial)
  useEffect(() => {
    if (dadosCarregados) {
      try {
        localStorage.setItem('appmax_whatsapp_produtos_vinculados', JSON.stringify(produtosVinculados));
      } catch (error) {
        console.error('Erro ao salvar produtos vinculados no localStorage:', error);
      }
    }
  }, [produtosVinculados, dadosCarregados]);
  
  // Adicione o estado para etapa do formulário
  const [etapaFormulario, setEtapaFormulario] = useState(1)
  // Adicione o estado para o tipo de liberação
  const [tipoLiberacao, setTipoLiberacao] = useState('')
  const [diasAposCompra, setDiasAposCompra] = useState('')
  const [tipoOferta, setTipoOferta] = useState('')
  const [urlPaginaVendas, setUrlPaginaVendas] = useState('')
  const [idProduto, setIdProduto] = useState('')
  const [idsProdutos, setIdsProdutos] = useState<string[]>([])
  // Adicione o estado para controlar se está editando um app existente
  const [appEditandoId, setAppEditandoId] = useState<string | null>(null);
  // Estado para logo do produto no Passo 2
  const [logoProdutoFile, setLogoProdutoFile] = useState<File | null>(null);
  // Estados para os campos do Passo 3 (Novo Conteúdo)
  const [tituloConteudo, setTituloConteudo] = useState("");
  const [descricaoConteudo, setDescricaoConteudo] = useState("");
  const [tipoConteudo, setTipoConteudo] = useState("");
  const [anexoConteudo, setAnexoConteudo] = useState<File | null>(null);
  // Novo estado para a capa do conteúdo
  const [capaConteudo, setCapaConteudo] = useState<File | null>(null);
  // Adicionar estados para modal de sucesso
  const [openSuccessModal, setOpenSuccessModal] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [novoAppCriado, setNovoAppCriado] = useState(false);
  const router = useRouter();
  // Adicione o estado do modal Hotmart no componente principal
  const [openHotmart, setOpenHotmart] = useState(false);
  const [openEduzz, setOpenEduzz] = useState(false);
  const [openKiwify, setOpenKiwify] = useState(false);
  const [openPerfectPay, setOpenPerfectPay] = useState(false);
  const [openCartpanda, setOpenCartpanda] = useState(false);
  const [openCakto, setOpenCakto] = useState(false);
  const [openKirvano, setOpenKirvano] = useState(false);
  const [openLastlink, setOpenLastlink] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  // Estados para modais de clientes
  const [showNovoClienteModal, setShowNovoClienteModal] = useState(false)
  const [showImportModal, setShowImportModal] = useState(false)
  const [showExportModal, setShowExportModal] = useState(false)
  const [showGerenciarAcessosModal, setShowGerenciarAcessosModal] = useState(false)
  // Estado para clientes
  const [clientes, setClientes] = useState<Array<{
    id: string
    nome: string
    email: string
    telefone: string
    dataCadastro: string
    ultimoAcesso: string | null
    statusEmail: 'Enviado' | 'Pendente'
    appsIds: string[] // IDs dos apps que o cliente tem acesso
  }>>([])
  // Estados para formulário de novo cliente
  const [novoClienteNome, setNovoClienteNome] = useState('')
  const [novoClienteEmail, setNovoClienteEmail] = useState('')
  const [novoClienteSenha, setNovoClienteSenha] = useState('')
  const [novoClienteTelefone, setNovoClienteTelefone] = useState('')
  const [novoClienteAppsSelecionados, setNovoClienteAppsSelecionados] = useState<string[]>([])
  // Estado para filtro de app na lista de clientes
  const [filtroAppSelecionado, setFiltroAppSelecionado] = useState<string>('')
  // Estados para filtros de clientes
  const [filtroBusca, setFiltroBusca] = useState<string>('')
  const [filtroDataCadastro, setFiltroDataCadastro] = useState<string>('')
  const [filtroNuncaAcessou, setFiltroNuncaAcessou] = useState<boolean>(false)
  // Estado para modal de editar cliente
  const [showEditarClienteModal, setShowEditarClienteModal] = useState(false)
  const [clienteEditando, setClienteEditando] = useState<{
    id: string
    nome: string
    email: string
    telefone: string
    dataCadastro: string
    appsIds: string[]
  } | null>(null)
  // Estado para controle de loading inicial
  const [isInitialLoading, setIsInitialLoading] = useState(true)
  // Estado para cor do cabeçalho da tela de login
  const [loginHeaderColor, setLoginHeaderColor] = useState('#0f0f23');
  // Estado para cor do segundo seletor (parte inferior)
  const [loginSecondaryColor, setLoginSecondaryColor] = useState('#6c3ace');
  // Estado para clientes selecionados
  const [clientesSelecionados, setClientesSelecionados] = useState<Set<string>>(new Set())
  // Estado para página atual na paginação de clientes
  const [paginaAtualClientes, setPaginaAtualClientes] = useState(1)

  // Limpar campos do formulário de novo cliente quando o modal é aberto
  useEffect(() => {
    if (showNovoClienteModal) {
      setNovoClienteNome('');
      setNovoClienteEmail('');
      setNovoClienteSenha('');
      setNovoClienteTelefone('');
      setNovoClienteAppsSelecionados([]);
    }
  }, [showNovoClienteModal]);

  // Resetar página quando os filtros mudarem
  useEffect(() => {
    setPaginaAtualClientes(1);
  }, [filtroAppSelecionado, filtroBusca, filtroDataCadastro, filtroNuncaAcessou]);
  // Função para normalizar texto (remover acentos e converter para minúsculas)
  const normalizarTexto = (texto: string): string => {
    if (!texto) return '';
    return texto
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '') // Remove acentos
      .trim();
  };

  const artigosFiltrados = useMemo(() => {
    const buscaNormalizada = normalizarTexto(suporteBusca);

    return SUPORTE_ARTIGOS.filter((artigo) => {
      const matchCategoria = suporteCategoriaAtiva === "todas" || artigo.categoria === suporteCategoriaAtiva;
      if (!matchCategoria) return false;

      if (!buscaNormalizada) return true;

      const textoArtigo = normalizarTexto([
        artigo.titulo,
        artigo.resumo,
        (artigo.tags || []).join(' '),
        artigo.passos.join(' ')
      ].join(' '));

      return textoArtigo.includes(buscaNormalizada);
    });
  }, [suporteBusca, suporteCategoriaAtiva]);

  const totalArtigosPorCategoria = useMemo(() => {
    const totais: Record<string, number> = { todas: SUPORTE_ARTIGOS.length };

    SUPORTE_ARTIGOS.forEach((artigo) => {
      totais[artigo.categoria] = (totais[artigo.categoria] || 0) + 1;
    });

    return totais;
  }, []);

  const contatosOrdenados = useMemo(() => {
    return [...contatosSuporte].sort((a, b) => new Date(b.data).getTime() - new Date(a.data).getTime());
  }, [contatosSuporte]);

  useEffect(() => {
    if (artigosFiltrados.length === 0) {
      if (artigoSelecionado !== null) {
        setArtigoSelecionado(null);
      }
      return;
    }

    if (!artigoSelecionado || !artigosFiltrados.some((artigo) => artigo.id === artigoSelecionado.id)) {
      setArtigoSelecionado(artigosFiltrados[0]);
    }
  }, [artigosFiltrados, artigoSelecionado]);

  // Função para normalizar e comparar datas
  const normalizarData = (data: string): string | null => {
    if (!data || !data.trim()) return null;
    
    // Remove espaços e normaliza
    let dataNormalizada = data.trim().replace(/\s+/g, '');
    
    // Tenta diferentes formatos de data
    // Formato dd/mm/yyyy ou dd-mm-yyyy
    const matchDDMMYYYY = dataNormalizada.match(/^(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{4})$/);
    if (matchDDMMYYYY) {
      const [, dia, mes, ano] = matchDDMMYYYY;
      return `${dia.padStart(2, '0')}/${mes.padStart(2, '0')}/${ano}`;
    }
    
    // Formato yyyy-mm-dd (do input type="date")
    const matchYYYYMMDD = dataNormalizada.match(/^(\d{4})[\/\-](\d{1,2})[\/\-](\d{1,2})$/);
    if (matchYYYYMMDD) {
      const [, ano, mes, dia] = matchYYYYMMDD;
      return `${dia.padStart(2, '0')}/${mes.padStart(2, '0')}/${ano}`;
    }
    
    // Formato dd/mm/yy (ano com 2 dígitos)
    const matchDDMMYY = dataNormalizada.match(/^(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{2})$/);
    if (matchDDMMYY) {
      const [, dia, mes, ano] = matchDDMMYY;
      const anoCompleto = parseInt(ano) < 50 ? `20${ano}` : `19${ano}`;
      return `${dia.padStart(2, '0')}/${mes.padStart(2, '0')}/${anoCompleto}`;
    }
    
    return null;
  };

  // Função auxiliar para aplicar filtros aos clientes
  const aplicarFiltrosClientes = useCallback((clientesLista: typeof clientes) => {
    return clientesLista.filter(cliente => {
      // Filtro por app
      if (filtroAppSelecionado && (!cliente.appsIds || !cliente.appsIds.includes(filtroAppSelecionado))) {
        return false;
      }
      
      // Filtro de busca (nome, email ou telefone)
      if (filtroBusca.trim()) {
        const buscaNormalizada = normalizarTexto(filtroBusca);
        const nomeNormalizado = normalizarTexto(cliente.nome || '');
        const emailNormalizado = normalizarTexto(cliente.email || '');
        const telefoneNormalizado = normalizarTexto(cliente.telefone || '');
        
        // Remover caracteres não numéricos do telefone para busca
        const telefoneApenasNumeros = telefoneNormalizado.replace(/\D/g, '');
        const buscaApenasNumeros = buscaNormalizada.replace(/\D/g, '');
        
        const matchNome = nomeNormalizado.includes(buscaNormalizada);
        const matchEmail = emailNormalizado.includes(buscaNormalizada);
        const matchTelefone = telefoneNormalizado.includes(buscaNormalizada) || 
                              (buscaApenasNumeros && telefoneApenasNumeros.includes(buscaApenasNumeros));
        
        if (!matchNome && !matchEmail && !matchTelefone) {
          return false;
        }
      }
      
      // Filtro por data de cadastro
      if (filtroDataCadastro.trim()) {
        const dataFiltroNormalizada = normalizarData(filtroDataCadastro);
        const dataClienteNormalizada = normalizarData(cliente.dataCadastro);
        
        // Se ambas as datas puderem ser normalizadas, compara
        if (dataFiltroNormalizada && dataClienteNormalizada) {
          if (dataFiltroNormalizada !== dataClienteNormalizada) {
          return false;
          }
        } else {
          // Se não conseguir normalizar, tenta comparação direta (fallback)
          const dataFiltroLimpa = filtroDataCadastro.trim().replace(/\s+/g, '');
          const dataClienteLimpa = cliente.dataCadastro.trim().replace(/\s+/g, '');
          if (dataFiltroLimpa !== dataClienteLimpa) {
            return false;
          }
        }
      }
      
      // Filtro de nunca acessou
      if (filtroNuncaAcessou && cliente.ultimoAcesso !== null) {
        return false;
      }
      
      return true;
    });
  }, [filtroAppSelecionado, filtroBusca, filtroDataCadastro, filtroNuncaAcessou]);

  // Memoizar clientes filtrados para evitar recálculos desnecessários
  const clientesFiltrados = useMemo(() => {
    return aplicarFiltrosClientes(clientes);
  }, [clientes, aplicarFiltrosClientes]);

  // Handler para filtro de busca (precisa ser imediato para busca em tempo real)
  const handleFiltroBuscaChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setFiltroBusca(e.target.value);
  }, []);

  // Handlers otimizados - atualização direta do estado para feedback imediato
  const handleNovoClienteNomeChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setNovoClienteNome(e.target.value);
  }, []);

  const handleNovoClienteEmailChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setNovoClienteEmail(e.target.value);
  }, []);

  const handleNovoClienteSenhaChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setNovoClienteSenha(e.target.value);
  }, []);

  const handleNovoClienteTelefoneChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setNovoClienteTelefone(e.target.value);
  }, []);

  const handleClienteEditandoChange = useCallback((field: string, value: string) => {
    if (clienteEditando) {
      setClienteEditando({ ...clienteEditando, [field]: value });
    }
  }, [clienteEditando]);

  const handleSupportWhatsappChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setTempWhatsapp(e.target.value);
  }, []);

  const handleSupportEmailChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setTempEmail(e.target.value);
  }, []);

  const handleNomeSessaoChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setNomeSessao(e.target.value);
  }, []);

  // Atualizar dadosGerais.nome quando usuarioLogado for carregado
  useEffect(() => {
    if (usuarioLogado && usuarioLogado.nome) {
      setDadosGerais(prev => {
        // Só atualiza se ainda estiver com o valor padrão
        if (prev.nome === "MaxApp") {
          return { ...prev, nome: usuarioLogado.nome };
        }
        return prev;
      });
    }
  }, [usuarioLogado?.nome]);

  // Aplicar estilos de placeholder quando a cor do header mudar
  useEffect(() => {
    const fieldColors = generateFieldColors(loginHeaderColor);
    applyPlaceholderStyles(fieldColors.fieldPlaceholder);
  }, [loginHeaderColor]);

  // Função para renderizar input com estilos dinâmicos
  const renderDynamicInput = (type: 'email' | 'password', placeholder: string) => {
    const fieldColors = generateFieldColors(loginHeaderColor);
    
    return (
      <input 
        type={type} 
        placeholder={placeholder} 
        className="relative w-full rounded-xl px-5 py-4 border backdrop-blur-sm transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent dynamic-field" 
        style={{
          backgroundColor: fieldColors.fieldBg,
          color: fieldColors.fieldText,
          borderColor: fieldColors.fieldBorder,
        }}
        disabled 
      />
    );
  };
  // Função para renderizar botão de login com cor dinâmica
  const renderLoginButton = () => {
    const buttonTextColor = generateButtonTextColor(loginSecondaryColor);
    return (
      <div className="relative group mt-6">
        <div className="absolute inset-0 rounded-xl blur opacity-30 group-hover:opacity-50 transition-opacity" style={{ background: generateButtonGradient(loginSecondaryColor), color: generateButtonTextColor(loginSecondaryColor) }}></div>
        <button 
          className="relative w-full py-4 rounded-xl font-bold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed" 
          style={{ 
            background: generateButtonGradient(loginSecondaryColor),
            color: buttonTextColor
          }}
          disabled
        >
          <span className="flex items-center justify-center gap-2">
            {t.loginButton}
            <svg width="20" height="20" fill="none" viewBox="0 0 24 24" style={{ color: buttonTextColor }}>
              <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </span>
        </button>
      </div>
    );
  };
  useEffect(() => {
    // Verificar se está no navegador antes de usar APIs do navegador
    if (typeof window === 'undefined') return;

    supabase.auth.getSession().then(({ data }) => {
      if (!data.session) return;
      const userId = data.session.user.id;
      supabase
        .from("users")
        .select("role_id")
        .eq("id", userId)
        .single()
        .then(({ data: user }) => {
          if (user && user.role_id === 1) setIsAdmin(true);
        });
    });

    // Carregar apps do localStorage
    const savedApps = localStorage.getItem('appmax_apps');
    if (savedApps) {
      try {
        const apps = JSON.parse(savedApps);
        // Converter dataCriacao de string para Date
        const appsWithDates = apps.map((app: any) => ({
          ...app,
          dataCriacao: new Date(app.dataCriacao)
        }));
        setAppsCriados(appsWithDates);
      } catch (error) {
        console.error('Erro ao carregar apps do localStorage:', error);
      }
    }
  }, []);
  // Textos dinâmicos por idioma
  const texts = {
    "Português": {
      loginTitle: dadosGerais.nome || "Login do App",
      emailPlaceholder: "E-mail",
      passwordPlaceholder: "Senha",
      loginButton: "Entrar",
      homeTitle: dadosGerais.nome || "Home do App",
      homeContent: "Conteúdo da Home",
      noBanners: "Sem banners cadastrados",
      link: "Link"
    },
    "Inglês (Americano)": {
      loginTitle: dadosGerais.nome || "App Login",
      emailPlaceholder: "Email",
      passwordPlaceholder: "Password",
      loginButton: "Sign In",
      homeTitle: dadosGerais.nome || "App Home",
      homeContent: "Home Content",
      noBanners: "No banners registered",
      link: "Link"
    },
    "Espanhol": {
      loginTitle: dadosGerais.nome || "Inicio de Sesión",
      emailPlaceholder: "Correo electrónico",
      passwordPlaceholder: "Contraseña",
      loginButton: "Entrar",
      homeTitle: dadosGerais.nome || "Inicio",
      homeContent: "Contenido de Inicio",
      noBanners: "Sin banners registrados",
      link: "Enlace"
    },
    "Francês": {
      loginTitle: dadosGerais.nome || "Connexion à l'application",
      emailPlaceholder: "E-mail",
      passwordPlaceholder: "Mot de passe",
      loginButton: "Se connecter",
      homeTitle: dadosGerais.nome || "Accueil",
      homeContent: "Contenu d'accueil",
      noBanners: "Aucune bannière enregistrée",
      link: "Lien"
    },
    "Alemão": {
      loginTitle: dadosGerais.nome || "App-Anmeldung",
      emailPlaceholder: "E-Mail",
      passwordPlaceholder: "Passwort",
      loginButton: "Anmelden",
      homeTitle: dadosGerais.nome || "Startseite",
      homeContent: "Startseiteninhalt",
      noBanners: "Keine Banner registriert",
      link: "Link"
    }
  };
  const t = texts[dadosGerais.idioma as keyof typeof texts] || texts["Português"]

  // Estado para o editor WYSIWYG - Temporariamente desabilitado para evitar erro de SSR
  // const [editorState, setEditorState] = useState(() => {
  //   if (descricaoConteudo) {
  //     const contentBlock = htmlToDraft(descricaoConteudo);
  //     if (contentBlock) {
  //       const contentState = ContentState.createFromBlockArray(contentBlock.contentBlocks);
  //       return EditorState.createWithContent(contentState);
  //     }
  //   }
  //   return EditorState.createEmpty();
  // });

  // Estado para a cor do cabeçalho do app
  const [headerColor, setHeaderColor] = useState('#1e40af'); // Cor padrão azul

  // Função para converter File para base64
  const fileToBase64 = (file: File | null): Promise<string | null> => {
    return new Promise((resolve) => {
      if (!file) {
        resolve(null);
        return;
      }
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = () => resolve(null);
      reader.readAsDataURL(file);
    });
  };
  // Função para salvar ou atualizar o app
  const salvarApp = async () => {
    if (process.env.NODE_ENV === 'development') {
      console.log('Salvando app...', { dadosGerais, headerColor, appEditandoId });
    }
    
    // Validação básica
    if (!dadosGerais.nome || dadosGerais.nome.trim() === '') {
      alert('Por favor, preencha o nome do app');
      return;
    }
    // Converter imagens para base64
    const logoFileBase64 = await fileToBase64(logoFile);
    const logoProdutoFileBase64 = await fileToBase64(logoProdutoFile);
    const anexoConteudoBase64 = await fileToBase64(anexoConteudo);
    const capaConteudoBase64 = await fileToBase64(capaConteudo);
    const supportImageBase64 = await fileToBase64(supportImage);
    // Converter banners para base64
    const banner1Base64 = await fileToBase64(banner1);
    const banner2Base64 = await fileToBase64(banner2);
    const banner3Base64 = await fileToBase64(banner3);
    
    const novoApp = {
      id: appEditandoId || Date.now().toString(),
      nome: dadosGerais.nome,
      logo: dadosGerais.logo,
      idioma: dadosGerais.idioma,
      tipo: dadosGerais.tipo,
      exibirNomes,
      desativarComunidade,
      cadastroGratuito,
      banners: [
        { file: banner1Base64, link: linkBanner1 },
        { file: banner2Base64, link: linkBanner2 },
        { file: banner3Base64, link: linkBanner3 }
      ],
      logoFile: logoFileBase64,
      dataCriacao: appEditandoId
        ? (appsCriados.find(a => a.id === appEditandoId)?.dataCriacao || new Date())
        : new Date(),
      etapa: 1,
      tipoLiberacao,
      diasAposCompra,
      tipoOferta,
      urlPaginaVendas,
      idProduto,
      idsProdutos,
      logoProdutoFile: logoProdutoFileBase64,
      // Passo 3
      tituloConteudo,
      descricaoConteudo,
      tipoConteudo,
      anexoConteudo: anexoConteudoBase64,
      capaConteudo: capaConteudoBase64,
      supportImage: supportImageBase64,
      // Cor personalizada do cabeçalho
      headerColor: headerColor,
    };
    if (process.env.NODE_ENV === 'development') {
      console.log('Novo app criado:', novoApp);
    }

    if (appEditandoId) {
      if (process.env.NODE_ENV === 'development') {
        console.log('Atualizando app existente:', appEditandoId);
      }
      const novosApps = appsCriados.map(a => a.id === appEditandoId ? novoApp : a);
      setAppsCriados(novosApps);
      
      // Salvar no localStorage
      localStorage.setItem('appmax_apps', JSON.stringify(novosApps));
      
      setSuccessMessage('App atualizado com sucesso!');
      setNovoAppCriado(false); // Não é um novo app, é uma edição
      setOpenSuccessModal(true);
    } else {
      if (process.env.NODE_ENV === 'development') {
        console.log('Criando novo app');
      }
      const novosApps = [...appsCriados, novoApp];
      setAppsCriados(novosApps);
      
      // Salvar no localStorage
      localStorage.setItem('appmax_apps', JSON.stringify(novosApps));
      
      setAppEditandoId(novoApp.id);
      setSuccessMessage('Parabéns, seu App foi criado com sucesso!');
      setNovoAppCriado(true); // Marcar que um novo app foi criado
      setOpenSuccessModal(true);
    }
  };
  // DICA: Não mude de menu/submenu durante o fluxo dos passos para não resetar o estado!
  // LOG DE DEPURAÇÃO DO PASSO ATUAL (removido para performance)
  // console.log('etapaFormulario:', etapaFormulario);
  // Função para resetar todos os campos do formulário de novo app
  const resetNovoApp = () => {
    setDadosGerais({
      nome: "MaxApp",
      logo: "#8241F9",
      idioma: "Português",
      tipo: "Login Completo - E-mail e Senha"
    });
    setExibirNomes(true);
    setDesativarComunidade(false);
    setCadastroGratuito(false);
    setBanner1(null);
    setBanner2(null);
    setBanner3(null);
    setLinkBanner1("");
    setLinkBanner2("");
    setLinkBanner3("");
    setLogoFile(null);
    setTipoLiberacao("");
    setDiasAposCompra("");
    setTipoOferta("");
    setUrlPaginaVendas("");
    setIdProduto("");
    setIdsProdutos([]);
    setLogoProdutoFile(null);
    setTituloConteudo("");
    setDescricaoConteudo("");
    setTipoConteudo("");
    setAnexoConteudo(null);
    setCapaConteudo(null);
    setAppEditandoId(null);
  };
  // Componente reutilizável para a Tela de Home
  // Componente otimizado para o banner
  
  
  // BannerItem simplificado para evitar problemas de renderização
  const BannerItem = ({ file, index }: { file: File; index: number }) => {
    const [imageUrl, setImageUrl] = useState<string>('');

    useEffect(() => {
      if (typeof window === 'undefined' || !file) {
        setImageUrl('');
        return;
      }
      
      const objectURL = URL.createObjectURL(file);
      setImageUrl(objectURL);
      
      return () => {
        URL.revokeObjectURL(objectURL);
      };
    }, [file]);

    return (
      <CarouselItem key={`banner-${index}`} className="pl-0">
        <div className="w-full h-28 relative overflow-hidden rounded-xl">
          <img
            src={imageUrl}
            alt={`Banner ${index + 1}`}
            className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
            loading="eager"
            onError={(e) => {
              console.error(`Erro ao carregar banner ${index + 1}:`, e);
            }}
          />
        </div>
      </CarouselItem>
    );
  };
  const HomeScreen = ({ banner1, banner2, banner3, logoFile, dadosGerais, supportImage, supportEmail, supportWhatsapp, setSupportEmail, setSupportWhatsapp, loginHeaderColor, setLoginHeaderColor, loginSecondaryColor, setLoginSecondaryColor }: {
    banner1: File | null;
    banner2: File | null;
    banner3: File | null;
    logoFile: File | null;
    dadosGerais: any;
    supportImage: File | null;
    supportEmail: string;
    supportWhatsapp: string;
    setSupportEmail: (email: string) => void;
    setSupportWhatsapp: (whatsapp: string) => void;
    loginHeaderColor: string;
    setLoginHeaderColor: (color: string) => void;
    loginSecondaryColor: string;
    setLoginSecondaryColor: (color: string) => void;
  }) => {
    const [isClient, setIsClient] = useState(false);
    const logoUrl = useStableImageURL(logoFile);
    const [api, setApi] = useState<any>(null);
    const [current, setCurrent] = useState(0);
    const [count, setCount] = useState(0);
    const [secondaryColor, setSecondaryColor] = useState('#0a0b1e'); // Cor padrão para cartões
    const [thirdColor, setThirdColor] = useState('#6c3ace'); // Cor padrão para terceiro seletor
    
    useEffect(() => {
      setIsClient(true);
    }, []);

    // Fechar menu de suporte quando clicar fora
    useEffect(() => {
      const handleClickOutside = (event: MouseEvent) => {
        const target = event.target as Element;
        if (openSupportModal && !target.closest('.support-menu')) {
          setOpenSupportModal(false);
        }
      };

      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }, [openSupportModal]);

    // Inicialização e controle do carrossel
    useEffect(() => {
      if (!api) return;

      setCount(api.scrollSnapList().length);
      setCurrent(api.selectedScrollSnap() + 1);

      api.on("select", () => {
        setCurrent(api.selectedScrollSnap() + 1);
      });

      api.on("init", () => {
        setCount(api.scrollSnapList().length);
        setCurrent(api.selectedScrollSnap() + 1);
      });
    }, [api]);

    // Auto-play contínuo do carrossel
    useEffect(() => {
      const banners = [banner1, banner2, banner3].filter(banner => banner !== null);
      
      if (banners.length > 1 && api) {
        const interval = setInterval(() => {
          if (api.canScrollNext()) {
            api.scrollNext();
          } else {
            // Se chegou ao final, volta ao início
            api.scrollTo(0);
          }
        }, 4000); // 4 segundos entre slides

        return () => clearInterval(interval);
      }
    }, [api, banner1, banner2, banner3]);

    // Cleanup do carrossel
    useEffect(() => {
      return () => {
        if (api) {
          api.destroy();
        }
      };
    }, [api]);
    
    if (!isClient) {
      return (
        <div className="flex flex-col w-full h-full bg-white relative">
          <div 
            className="w-full h-14 flex items-center justify-between px-5 relative"
            style={{ backgroundColor: headerColor }}
          >
            <span className="text-white text-base font-semibold">{dadosGerais.nome || "MaxApp"}</span>
          </div>
          <div className="flex-1 px-5 py-6 space-y-6">
            <div className="w-full h-28 bg-gradient-to-r from-gray-100 to-gray-200 flex items-center justify-center border border-gray-300 rounded-xl">
              <span className="text-gray-600 text-sm font-medium">Carregando...</span>
            </div>
          </div>
        </div>
      );
    }
    
    return (
      <div className="flex flex-col w-full h-full bg-white relative">
        {/* Cabeçalho Superior */}
        <div 
          className="w-full h-14 flex items-center justify-between px-5 relative transition-colors duration-300"
          style={{ backgroundColor: headerColor }}
        >
          <div className="flex items-center">
            {logoFile ? (
              <img 
                src={logoUrl} 
                alt="Logo do App" 
                className="h-8 w-auto object-contain"
              />
            ) : (
              <span className="text-white text-base font-semibold">{dadosGerais.nome || "MaxApp"}</span>
            )}
          </div>
          <div className="flex items-center">
            <div className="relative group">
              <button
                type="button"
                onClick={(e) => {
                  // Cria um input de cor temporário
                  const colorInput = document.createElement('input');
                  colorInput.type = 'color';
                  colorInput.value = headerColor;
                  
                  // Captura a posição do botão clicado
                  const button = e.currentTarget;
                  const rect = button.getBoundingClientRect();
                  
                  // Posiciona o seletor próximo ao botão (posição correta)
                  colorInput.style.position = 'fixed';
                  colorInput.style.left = `${rect.left - 100}px`; // 100px à esquerda do botão
                  colorInput.style.top = `${rect.bottom + 10}px`; // 10px abaixo do botão
                  colorInput.style.zIndex = '99999';
                  colorInput.style.opacity = '0';
                  colorInput.style.pointerEvents = 'none';
                  colorInput.style.width = '300px';
                  colorInput.style.height = '400px';
                  
                  // Evento quando a cor muda (com debounce para evitar re-renderizações)
                  let timeoutId: NodeJS.Timeout;
                  colorInput.addEventListener('input', (e) => {
                    const target = e.target as HTMLInputElement;
                    
                    // Limpa o timeout anterior
                    clearTimeout(timeoutId);
                    
                    // Só atualiza a cor após 100ms de inatividade
                    timeoutId = setTimeout(() => {
                      setHeaderColor(target.value);
                    }, 100);
                  });
                  
                  // Evento quando o seletor perde o foco
                  colorInput.addEventListener('blur', () => {
                    clearTimeout(timeoutId); // Limpa o timeout pendente
                    setTimeout(() => {
                      if (document.body.contains(colorInput)) {
                        document.body.removeChild(colorInput);
                      }
                    }, 100);
                  });
                  
                  // Adiciona ao DOM e clica
                  document.body.appendChild(colorInput);
                  colorInput.click();
                }}
                className="w-8 h-8 rounded-lg border-2 border-white/30 bg-white/10 hover:bg-white/20 flex items-center justify-center transition-all duration-200 hover:scale-110 hover:border-white/50 cursor-pointer"
                title="Escolher cor do cabeçalho"
              >
                <svg width="16" height="16" fill="none" viewBox="0 0 24 24" className="text-white">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10c1.1 0 2-.9 2-2 0-.51-.19-1-.51-1.36-.32-.36-.49-.85-.49-1.36 0-1.1.9-2 2-2h3c1.1 0 2-.9 2-2 0-5.52-4.48-10-10-10z" stroke="currentColor" strokeWidth="2"/>
                  <circle cx="8" cy="12" r="1.5" fill="currentColor"/>
                  <circle cx="12" cy="8" r="1.5" fill="currentColor"/>
                  <circle cx="16" cy="12" r="1.5" fill="currentColor"/>
                  <circle cx="12" cy="16" r="1.5" fill="currentColor"/>
                </svg>
              </button>
              
            </div>
          </div>
        </div>
        {/* Conteúdo Principal */}
        <div className="flex-1 px-5 py-6 space-y-6">
          {/* Área de Banner - Carrossel Otimizado */}
          <div className="w-full h-28 relative">
            {(() => {
              const banners = [banner1, banner2, banner3].filter(banner => banner !== null);
              
              if (banners.length === 0) {
                return (
                  <div className="w-full h-full bg-gradient-to-r from-gray-100 to-gray-200 flex items-center justify-center border border-gray-300 rounded-xl">
                    <span className="text-gray-600 text-sm font-medium">Banner do App</span>
                  </div>
                );
              }
              
              return (
                <div className="relative">
                  <Carousel
                    setApi={setApi}
                    className="w-full"
                    opts={{
                      align: "start",
                      loop: true,
                      skipSnaps: false,
                      dragFree: false,
                      containScroll: "trimSnaps",
                      duration: 20,
                      startIndex: 0,
                    }}
                  >
                    <CarouselContent className="-ml-0">
                      {banners.map((banner, index) => (
                        <BannerItem key={`banner-${index}`} file={banner} index={index} />
                      ))}
                    </CarouselContent>
                    {banners.length > 1 && (
                      <>
                        <CarouselPrevious className="absolute left-2 top-1/2 transform -translate-y-1/2 w-8 h-8 bg-black/30 hover:bg-black/50 border-0 text-white z-10" />
                        <CarouselNext className="absolute right-2 top-1/2 transform -translate-y-1/2 w-8 h-8 bg-black/30 hover:bg-black/50 border-0 text-white z-10" />
                      </>
                    )}
                  </Carousel>
                  {banners.length > 1 && (
                    <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 flex space-x-1 z-10">
                      {banners.map((_, index) => (
                        <div
                          key={index}
                          className={`w-2 h-2 rounded-full transition-all duration-300 ${
                            index === current - 1
                              ? 'bg-white shadow-lg'
                              : 'bg-white/50'
                          }`}
                        />
                      ))}
                    </div>
                  )}
                </div>
              );
            })()}
          </div>
          {/* Cartões de Conteúdo */}
          <div className="grid grid-cols-2 gap-4 mb-8">
            {/* Cartão Esquerdo - Produto Principal */}
            <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm hover:shadow-md transition-all duration-200 hover:scale-[1.02]">
              <div className="flex flex-col items-center text-center space-y-3">
                <div className="w-24 h-24 rounded-2xl flex items-center justify-center shadow-lg" style={{ background: '#0a0b1e' }}>
                  {capaConteudo ? (
                    <img 
                      src={createObjectURL(capaConteudo)} 
                      alt="Capa do Conteúdo" 
                      className="w-20 h-20 object-cover rounded-xl"
                    />
                  ) : (
                    <img 
                      src="/minhalogotopo.png" 
                      alt="Logo MaxApp" 
                      className="w-20 h-20 object-contain"
                    />
                  )}
                </div>
                <div className="w-full">
                  <h3 className="font-bold text-gray-900 text-lg mb-1 truncate">{dadosGerais.nome || "MaxApp"}</h3>
                  <p className="text-sm font-semibold" style={{ color: secondaryColor }}>Produto Principal</p>
                </div>
              </div>
            </div>

            {/* Cartão Direito - Bônus */}
            <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm hover:shadow-md transition-all duration-200 hover:scale-[1.02]">
              <div className="flex flex-col items-center text-center space-y-3">
                <div className="w-24 h-24 rounded-2xl flex items-center justify-center shadow-lg" style={{ background: '#0a0b1e' }}>
                  {capaConteudo ? (
                    <img 
                      src={createObjectURL(capaConteudo)} 
                      alt="Capa do Conteúdo" 
                      className="w-20 h-20 object-cover rounded-xl"
                    />
                  ) : (
                    <img 
                      src="/minhalogotopo.png" 
                      alt="Logo MaxApp" 
                      className="w-20 h-20 object-contain"
                    />
                  )}
                </div>
                <div className="w-full">
                  <h3 className="font-bold text-gray-900 text-lg mb-1 truncate">{dadosGerais.nome || "MaxApp"}</h3>
                  <p className="text-sm font-semibold" style={{ color: secondaryColor }}>Bônus</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Botão Flutuante (FAB) */}
        <div className="absolute bottom-24 right-5">
          <button 
            className="w-14 h-14 rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all transform hover:scale-105 overflow-hidden"
            onClick={() => setOpenSupportModal(true)}
          >
            {supportImage ? (
              <img 
                src={createObjectURL(supportImage)} 
                alt="Suporte" 
                className="w-14 h-14 object-cover rounded-full"
              />
            ) : (
              <div className="w-14 h-14 bg-blue-600 hover:bg-blue-700 rounded-full flex items-center justify-center">
                <svg width="24" height="24" fill="none" viewBox="0 0 24 24" className="text-white">
                  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            )}
          </button>

          {/* Menu de Opções de Suporte */}
          {openSupportModal && (
            <div className="support-menu absolute bottom-2 right-16 bg-white rounded-xl shadow-lg border border-gray-200 p-2 flex gap-1">
              <button
                onClick={() => { setTempEmail(supportEmail); setOpenEmailModal(true); setOpenSupportModal(false); }}
                className="flex items-center gap-1 px-3 py-2 rounded-lg bg-white hover:bg-gray-50 transition-all border border-gray-200"
              >
                <svg width="16" height="16" fill="none" viewBox="0 0 24 24" className="text-blue-600">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" stroke="currentColor" strokeWidth="2"/>
                  <polyline points="22,6 12,13 2,6" stroke="currentColor" strokeWidth="2"/>
                </svg>
                <span className="text-gray-900 font-medium text-sm">Email</span>
              </button>
              <button
                onClick={() => { 
                  if (supportWhatsapp) {
                    // Se já está configurado, abre o WhatsApp diretamente
                    const cleaned = supportWhatsapp.replace(/\D/g, '');
                    window.open(`https://wa.me/${cleaned}`, '_blank');
                    setOpenSupportModal(false);
                  } else {
                    // Se não está configurado, abre o modal de configuração
                    setTempWhatsapp(supportWhatsapp); 
                    setOpenWhatsappModal(true); 
                    setOpenSupportModal(false);
                  }
                }}
                className="flex items-center gap-1 px-3 py-2 rounded-lg bg-white hover:bg-gray-50 transition-all border border-gray-200"
              >
                <svg width="16" height="16" fill="none" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.472-.148-.67.15-.198.297-.767.967-.94 1.166-.173.198-.347.223-.644.075-.297-.149-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.372-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.007-.372-.009-.571-.009-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.099 3.205 5.077 4.372.71.306 1.263.489 1.695.626.712.227 1.36.195 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.288.173-1.413-.074-.124-.272-.198-.57-.347z" fill="#25D366"/>
                  <path d="M12.004 2.003c-5.514 0-9.997 4.483-9.997 9.997 0 1.762.463 3.484 1.34 4.997L2 22l5.104-1.334c1.464.803 3.12 1.237 4.9 1.237 5.514 0 9.997-4.483 9.997-9.997 0-2.67-1.04-5.178-2.927-7.065C17.182 3.043 14.674 2.003 12.004 2.003zm0 17.994c-1.624 0-3.21-.438-4.563-1.267l-.326-.194-3.03.792.808-2.953-.212-.304C3.438 15.21 3.003 13.624 3.003 12c0-4.963 4.038-9.001 9.001-9.001 2.406 0 4.668.938 6.364 2.634C20.06 7.332 20.998 9.594 20.998 12c0 4.963-4.038 9.001-9.001 9.001z" fill="#25D366"/>
                </svg>
                <span className="text-gray-900 font-medium text-sm">WhatsApp</span>
              </button>
            </div>
          )}
        </div>

        {/* Segundo Seletor de Cor - Reposicionado */}
        <div className="absolute bottom-40 right-5">
          <div className="relative">
            <input
              type="color"
              value={secondaryColor}
              onChange={(e) => setSecondaryColor(e.target.value)}
              className="w-8 h-8 rounded-lg border-2 border-gray-400 cursor-pointer transition-all duration-200 hover:scale-110 hover:border-gray-600 opacity-0 absolute inset-0 z-10"
              title="Escolher cor do texto dos cartões"
            />
            <div className="w-8 h-8 rounded-lg border-2 border-gray-400 bg-gray-100 flex items-center justify-center shadow-md">
              <svg width="16" height="16" fill="none" viewBox="0 0 24 24" className="text-gray-600">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10c1.1 0 2-.9 2-2 0-.51-.19-1-.51-1.36-.32-.36-.49-.85-.49-1.36 0-1.1.9-2 2-2h3c1.1 0 2-.9 2-2 0-5.52-4.48-10-10-10z" stroke="currentColor" strokeWidth="2"/>
                <circle cx="8" cy="12" r="1.5" fill="currentColor"/>
                <circle cx="12" cy="8" r="1.5" fill="currentColor"/>
                <circle cx="16" cy="12" r="1.5" fill="currentColor"/>
                <circle cx="12" cy="16" r="1.5" fill="currentColor"/>
              </svg>
            </div>
          </div>
        </div>
        {/* Barra de Navegação Inferior */}
        <div className="w-full h-20 bg-white border-t border-gray-200 flex items-center justify-around px-4 py-2">
          {/* Início - Ativo */}
          <div className="flex flex-col items-center gap-1">
            <svg width="22" height="22" fill="none" viewBox="0 0 24 24" style={{ color: thirdColor }}>
              <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" stroke="currentColor" strokeWidth="2"/>
              <polyline points="9,22 9,12 15,12 15,22" stroke="currentColor" strokeWidth="2"/>
            </svg>
            <span style={{ color: thirdColor }} className="text-xs font-semibold">Início</span>
          </div>

          {/* Feed */}
          <div className="flex flex-col items-center gap-1">
            <svg width="22" height="22" fill="none" viewBox="0 0 24 24" style={{ color: thirdColor }}>
              <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" stroke="currentColor" strokeWidth="2"/>
              <polyline points="14,2 14,8 20,8" stroke="currentColor" strokeWidth="2"/>
              <line x1="16" y1="13" x2="8" y2="13" stroke="currentColor" strokeWidth="2"/>
              <line x1="16" y1="17" x2="8" y2="17" stroke="currentColor" strokeWidth="2"/>
              <polyline points="10,9 9,9 8,9" stroke="currentColor" strokeWidth="2"/>
            </svg>
            <span style={{ color: thirdColor }} className="text-xs">Feed</span>
          </div>

          {/* Comunidade */}
          <div className="flex flex-col items-center gap-1">
            <svg width="22" height="22" fill="none" viewBox="0 0 24 24" style={{ color: thirdColor }}>
              <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" stroke="currentColor" strokeWidth="2"/>
              <circle cx="9" cy="7" r="4" stroke="currentColor" strokeWidth="2"/>
              <path d="M23 21v-2a4 4 0 00-3-3.87" stroke="currentColor" strokeWidth="2"/>
              <path d="M16 3.13a4 4 0 010 7.75" stroke="currentColor" strokeWidth="2"/>
            </svg>
            <span style={{ color: thirdColor }} className="text-xs">Comunidade</span>
          </div>

          {/* Perfil */}
          <div className="flex flex-col items-center gap-1">
            <svg width="22" height="22" fill="none" viewBox="0 0 24 24" style={{ color: thirdColor }}>
              <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" stroke="currentColor" strokeWidth="2"/>
              <circle cx="12" cy="7" r="4" stroke="currentColor" strokeWidth="2"/>
            </svg>
            <span style={{ color: thirdColor }} className="text-xs">Perfil</span>
          </div>

          {/* Terceiro Seletor de Cor - À direita do Perfil */}
          <div className="flex flex-col items-center gap-1">
            <div className="relative">
              <input
                type="color"
                value={thirdColor}
                onChange={(e) => setThirdColor(e.target.value)}
                className="w-6 h-6 rounded-lg border-2 border-gray-400 cursor-pointer transition-all duration-200 hover:scale-110 hover:border-gray-600 opacity-0 absolute inset-0 z-10"
                title="Escolher cor dos ícones da navegação"
              />
              <div className="w-6 h-6 rounded-lg border-2 border-gray-400 bg-gray-100 flex items-center justify-center">
                <svg width="14" height="14" fill="none" viewBox="0 0 24 24" className="text-gray-600">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10c1.1 0 2-.9 2-2 0-.51-.19-1-.51-1.36-.32-.36-.49-.85-.49-1.36 0-1.1.9-2 2-2h3c1.1 0 2-.9 2-2 0-5.52-4.48-10-10-10z" stroke="currentColor" strokeWidth="2"/>
                  <circle cx="8" cy="12" r="1.5" fill="currentColor"/>
                  <circle cx="12" cy="8" r="1.5" fill="currentColor"/>
                  <circle cx="16" cy="12" r="1.5" fill="currentColor"/>
                  <circle cx="12" cy="16" r="1.5" fill="currentColor"/>
                </svg>
              </div>
            </div>
            <span className="text-gray-400 text-xs">Cor</span>
          </div>
        </div>


      </div>
    );
  };

  // Return do componente DashboardPageContent
  return (
    <div className="min-h-screen flex flex-col text-white" style={{ background: '#0b0c20' }}>
      {/* Navbar fixa no topo */}
      <header className="w-full h-16 flex items-center justify-between px-6 md:px-12 border-b border-gray-700 shadow-lg z-30" style={{ background: '#0b0c20' }}>
        <div className="flex items-center gap-4">
          <a href="/" className="flex items-center gap-2">
            <div className="h-14 flex items-center justify-center shadow-lg">
              <img src="/minhalogotopo.png" alt="Logo MaxApp" className="h-14 object-contain" />
            </div>
          </a>
        </div>
        <div className="flex items-center gap-4">
          {isAdmin && (
            <button
              className="px-5 py-2 rounded-xl font-bold transition-all shadow-lg tracking-wide bg-[#23243a] text-purple-300 border border-purple-400 hover:bg-[#8241f9] hover:text-white hover:border-[#8241f9]"
              onClick={() => {
                if (typeof window !== 'undefined') {
                  window.location.href = '/admin';
                }
              }}
            >
              Painel Admin
            </button>
          )}
          <span className="hidden md:block text-gray-300 text-base font-medium">
            Olá, {usuarioLogado?.nome ? usuarioLogado.nome.split(' ')[0] : 'Usuário'}!
          </span>
          <div className="relative">
          <button 
              onClick={() => setMenuPerfilAberto(!menuPerfilAberto)}
              className="focus:outline-none"
            >
              {fotoPerfil ? (
                <div className="w-9 h-9 rounded-full overflow-hidden border-2 cursor-pointer hover:border-purple-400 transition-all" style={{ borderColor: '#6c3ace' }}>
                  <img 
                    src={fotoPerfil} 
                    alt="Foto de perfil" 
                    className="w-full h-full object-cover"
                  />
                </div>
              ) : (
                <div className="w-9 h-9 rounded-full flex items-center justify-center text-white font-bold shadow-inner border cursor-pointer hover:border-purple-400 transition-all" style={{ background: '#6c3ace', borderColor: '#6c3ace' }}>
                  {usuarioLogado?.nome ? usuarioLogado.nome.charAt(0).toUpperCase() : (dadosGerais.nome ? dadosGerais.nome.charAt(0).toUpperCase() : 'D')}
                </div>
              )}
            </button>
            
            {/* Menu Dropdown */}
            {menuPerfilAberto && (
              <>
                {/* Overlay para fechar ao clicar fora */}
                <div 
                  className="fixed inset-0 z-40" 
                  onClick={() => setMenuPerfilAberto(false)}
                ></div>
                <div className="absolute right-0 mt-2 w-64 bg-gradient-to-br from-[#181A2A] to-[#23244A] rounded-xl shadow-xl border border-[#2B254A] z-50 overflow-hidden backdrop-blur-sm">
                  <div className="p-4 border-b border-[#2B254A]">
                    <p className="text-sm text-gray-400 mb-1">Logado como</p>
                    <p className="text-white font-medium text-sm break-words">{usuarioLogado?.email || 'Não informado'}</p>
                  </div>
                  <div className="py-1">
                    <button
            onClick={() => {
                        setMenuPerfilAberto(false);
                        setSelectedMenu('perfil');
                      }}
                      className="w-full px-4 py-3 text-left text-gray-300 hover:bg-[#23244A] hover:text-purple-300 transition-colors flex items-center gap-3 text-sm"
                    >
                      <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                        <path d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
                      </svg>
                      Minha conta
                    </button>
                    <button
                      onClick={() => {
                        // Limpar dados da sessão
              if (typeof window !== 'undefined') {
                          localStorage.removeItem('appmax_usuario_logado');
                window.location.href = '/login';
              }
            }}
                      className="w-full px-4 py-3 text-left text-red-400 hover:bg-[#23244A] hover:text-red-300 transition-colors flex items-center gap-3 text-sm"
          >
                      <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                        <path d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"/>
                      </svg>
            Sair
          </button>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </header>
      <div className="flex flex-1 min-h-0">
        {/* Sidebar colapsável */}
        <aside
          className={`transition-all duration-300 ease-in-out border-r border-gray-700 shadow-2xl z-20 flex flex-col py-8 px-2 gap-2 relative
            ${sidebarOpen ? "w-72 min-w-[16rem]" : "w-14 min-w-[3.5rem]"}
          `}
          style={{ background: '#0b0c20' }}
        >
          {/* Botão fixo de abrir/fechar sidebar */}
          <button
            className="absolute top-4 right-[-18px] z-30 p-2 rounded-full bg-gray-700 hover:bg-indigo-600 border border-gray-700 shadow transition-all"
            style={{ boxShadow: '0 2px 8px #0002' }}
            onClick={() => setSidebarOpen(!sidebarOpen)}
            aria-label="Abrir/fechar menu"
          >
            <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
              {sidebarOpen ? (
                // Seta para a esquerda
                <path d="M15 19l-7-7 7-7" stroke="#a884fa" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              ) : (
                // Seta para a direita
                <path d="M9 5l7 7-7 7" stroke="#a884fa" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              )}
            </svg>
          </button>
          <nav className="flex-1 flex flex-col gap-1 mt-8">
            {sidebarMenus.map(menu => (
              <div key={menu.key}>
                <button
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all text-lg font-semibold group relative ${selectedMenu === menu.key ? '' : 'hover:bg-gray-700'}`}
                  style={selectedMenu === menu.key
                    ? { background: 'linear-gradient(90deg, #8e44ec 0%, #232c47 100%)', color: '#fff' }
                    : { color: '#a884fa' }
                  }
                  onClick={() => {
                    setSelectedMenu(menu.key)
                    setOpenSub(openSub === menu.key ? null : menu.key)
                    setSelectedSub(null)
                    setEtapaFormulario(1)
                  }}
                  title={menu.label}
                >
                  <span style={selectedMenu === menu.key ? { color: '#fff' } : { color: '#6c3ace' }}>{menu.icon}</span>
                  {sidebarOpen && menu.label}
                  {menu.sub.length > 0 && sidebarOpen && (
                    <svg className={`ml-auto transition-transform ${openSub === menu.key ? "rotate-90" : "rotate-0"}`} width="16" height="16" fill="none" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  )}
                </button>
                {menu.sub.length > 0 && openSub === menu.key && sidebarOpen && (
                  <div className="ml-8 mt-1 flex flex-col gap-1 animate-fade-in">
                    {menu.sub.map(sub => (
                      <button
                        key={sub}
                        className={`text-left px-3 py-2 rounded-lg transition-all text-base ${selectedSub === sub ? 'bg-[#6338bd] text-white border-2 border-[#a884fa]' : 'text-gray-200 hover:bg-[#6338bd] hover:text-white hover:border-2 hover:border-[#a884fa]'}`}
                        onClick={() => {
                          setSelectedSub(sub);
                          if (sub !== '+ Criar Novo App') setEtapaFormulario(1);
                          if (sub === '+ Criar Novo App') {
                            resetNovoApp();
                            setEtapaFormulario(1);
                          }
                        }}
                      >
                        {sub}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>
        </aside>
        {/* Painel de Dados Gerais e Mockup */}
        {selectedSub === '+ Criar Novo App' && [1,2,3].includes(etapaFormulario) && (
          <main className="flex-1 flex flex-row items-stretch justify-center py-12 px-4 relative transition-all duration-300 gap-4">
            <div className="flex flex-col w-full max-w-md">
              {/* BADGES DE PASSOS */}
              <div className="flex gap-2 flex-nowrap overflow-x-auto justify-start pl-0" style={{ maxWidth: '800px', marginBottom: '1rem' }}>
                <button
                  onClick={() => setEtapaFormulario(1)}
                  className={`px-5 py-1 rounded-full font-bold text-base select-none inline-block w-fit transition-all cursor-pointer ${etapaFormulario === 1 ? 'bg-gradient-to-r from-purple-600 to-purple-700 text-white shadow' : 'bg-purple-100 text-purple-600 hover:bg-purple-200'}`}
                >
                  Passo 1
                </button>
                <button
                  onClick={() => setEtapaFormulario(2)}
                  className={`px-5 py-1 rounded-full font-bold text-base select-none inline-block w-fit transition-all cursor-pointer ${etapaFormulario === 2 ? 'bg-gradient-to-r from-purple-600 to-purple-700 text-white shadow' : 'bg-purple-100 text-purple-600 hover:bg-purple-200'}`}
                >
                  Passo 2
                </button>
                <button
                  onClick={() => setEtapaFormulario(3)}
                  className={`px-5 py-1 rounded-full font-bold text-base select-none inline-block w-fit transition-all cursor-pointer ${etapaFormulario === 3 ? 'bg-gradient-to-r from-purple-600 to-purple-700 text-white shadow' : 'bg-purple-100 text-purple-600 hover:bg-purple-200'}`}
                >
                  Passo 3
                </button>
                <button
                  onClick={salvarApp}
                  className="px-5 py-1 rounded-full font-bold text-base select-none inline-block w-fit transition-all cursor-pointer shadow"
                  style={{ background: '#4fb915', color: '#fff', boxShadow: '0 2px 8px #0002' }}
                  onMouseOver={e => { e.currentTarget.style.background = '#39910f'; }}
                  onMouseOut={e => { e.currentTarget.style.background = '#4fb915'; }}
                >
                  Salvar App
                </button>
              </div>
              {/* FORMULÁRIOS CONDICIONAIS */}
              {etapaFormulario === 1 && (
                <div className="flex flex-row items-start gap-16 w-full justify-center">
                  {/* Formulário de Novo App à esquerda */}
                  <section className="flex-1 bg-white rounded-2xl shadow-xl border border-gray-200 p-10 flex flex-col gap-8 animate-fade-in overflow-y-auto" style={{ maxWidth: '800px', minWidth: '500px', maxHeight: '700px', margin: '0 auto', marginTop: '0.5rem' }}>
                    <h2 className="text-2xl font-bold mb-4 text-purple-700">Dados Gerais</h2>
                    <form className="flex flex-col gap-6">
                      {/* Nome do App */}
                      <label className="flex flex-col gap-1 text-gray-900 font-semibold text-sm">
                        Nome do App
                        <input
                          type="text"
                          className="rounded-lg px-4 py-2 border border-gray-200 bg-gray-100 text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-600 text-base"
                          value={dadosGerais.nome}
                          onChange={e => setDadosGerais({ ...dadosGerais, nome: e.target.value })}
                          placeholder="Digite o nome do app"
                        />
                      </label>
                      {/* Switches */}
                      <div className="flex flex-col gap-5">
                        {/* Exibir nomes */}
                        <div className="flex items-start gap-3">
                          <label className="flex items-center gap-2 cursor-pointer select-none">
                            <input type="checkbox" className="sr-only peer" checked={exibirNomes} onChange={() => setExibirNomes(v => !v)} />
                            <div className={`w-11 h-6 rounded-full transition-colors relative ${exibirNomes ? 'bg-blue-600' : 'bg-gray-200'}`}>
                              <div className={`absolute left-1 top-1 w-4 h-4 bg-white rounded-full shadow-md transition-transform ${exibirNomes ? 'translate-x-5' : ''}`} />
                            </div>
                            <span className="font-semibold text-gray-900">Exibir nomes</span>
                          </label>
                        </div>
                        <p className="ml-14 text-xs text-gray-500">Quando ativado, exibe o nome dos produtos e conteúdos na interface do app.</p>
                        {/* Desativar comunidade */}
                        <div className="flex items-start gap-3">
                          <label className="flex items-center gap-2 cursor-pointer select-none">
                            <input type="checkbox" className="sr-only peer" checked={desativarComunidade} onChange={() => setDesativarComunidade(v => !v)} />
                            <div className={`w-11 h-6 rounded-full transition-colors relative ${desativarComunidade ? 'bg-blue-600' : 'bg-gray-200'}`}>
                              <div className={`absolute left-1 top-1 w-4 h-4 bg-white rounded-full shadow-md transition-transform ${desativarComunidade ? 'translate-x-5' : ''}`} />
                            </div>
                            <span className="font-semibold text-gray-900">Desativar comunidade</span>
                          </label>
                        </div>
                        <p className="ml-14 text-xs text-gray-500">Quando ativado, remove a aba de comunidade do app e desabilita o acesso à área de comunidade.</p>
                        {/* Ativar cadastro gratuito */}
                        <div className="flex items-start gap-3">
                          <label className="flex items-center gap-2 cursor-pointer select-none">
                            <input type="checkbox" className="sr-only peer" checked={cadastroGratuito} onChange={() => setCadastroGratuito(v => !v)} />
                            <div className={`w-11 h-6 rounded-full transition-colors relative ${cadastroGratuito ? 'bg-blue-600' : 'bg-gray-200'}`}>
                              <div className={`absolute left-1 top-1 w-4 h-4 bg-white rounded-full shadow-md transition-transform ${cadastroGratuito ? 'translate-x-5' : ''}`} />
                            </div>
                            <span className="font-semibold text-gray-900">Ativar cadastro gratuito</span>
                          </label>
                        </div>
                        <p className="ml-14 text-xs text-gray-500">Quando ativado, permite que qualquer pessoa crie um acesso gratuito ao seu app. Ideal para usar o aplicativo como isca digital.</p>
                      </div>
                      {/* Tipo de App */}
                      <label className="flex flex-col gap-1 text-gray-900 font-semibold text-sm">
                        Tipo de App
                        <select
                          className="rounded-lg px-4 py-2 border border-gray-200 bg-gray-100 text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-600 text-base cursor-pointer"
                          value={dadosGerais.tipo}
                          onChange={e => setDadosGerais({ ...dadosGerais, tipo: e.target.value })}
                        >
                          <option>Login Completo - E-mail e Senha</option>
                          <option>Login Simples - Apenas E-mail</option>
                        </select>
                        <span className="text-xs text-gray-500 font-normal">Selecione a forma de autenticação do usuário no app</span>
                      </label>
                      {/* Idioma */}
                      <label className="flex flex-col gap-1 text-gray-900 font-semibold text-sm">
                        Idioma
                        <select
                          className="rounded-lg px-4 py-2 border border-gray-200 bg-gray-100 text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-600 text-base cursor-pointer"
                          value={dadosGerais.idioma}
                          onChange={e => setDadosGerais({ ...dadosGerais, idioma: e.target.value })}
                        >
                          <option>Português</option>
                          <option>Inglês (Americano)</option>
                          <option>Espanhol</option>
                          <option>Francês</option>
                          <option>Alemão</option>
                        </select>
                      </label>
                      {/* Divider */}
                      <hr className="my-2 border-gray-200" />
                      {/* Logo do App */}
                      <label className="flex flex-col gap-1 text-gray-900 font-semibold text-sm">
                        Logo do App
                        <div className="flex items-center gap-2">
                          <input type="file" className="hidden" id="logo-upload" accept="image/*" onChange={e => setLogoFile(e.target.files?.[0] || null)} />
                          <label htmlFor="logo-upload" className="cursor-pointer px-4 py-2 rounded-lg bg-gray-100 border border-gray-200 text-gray-600 hover:bg-indigo-100 hover:text-indigo-900 transition-all text-sm font-medium flex items-center gap-2">
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="3" fill="none" stroke="#9CA3AF" strokeWidth="2"/><path d="M8 15l3-4 4 5" stroke="#9CA3AF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><circle cx="9" cy="9" r="1.5" fill="#9CA3AF"/></svg>
                            Clique para fazer upload do logo
                          </label>
                          {logoFile && (
                            <div className="flex items-center gap-2">
                              <span className="text-xs text-green-500">{logoFile.name}</span>
                              <button
                                type="button"
                                onClick={() => setLogoFile(null)}
                                className="text-red-500 hover:text-red-700 transition-colors"
                                title="Remover logo"
                              >
                                <svg width="16" height="16" fill="none" viewBox="0 0 24 24">
                                  <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                </svg>
                              </button>
                            </div>
                          )}
                        </div>
                        <span className="text-xs text-gray-500 font-normal">Recomendado: 200x200 pixels, máximo 1024x1024 pixels</span>
                      </label>
                      {/* Divider */}
                      <hr className="my-2 border-gray-200" />
                      {/* Banners do App */}
                      <div className="flex flex-col gap-2">
                        <span className="text-gray-900 font-semibold text-sm">Banners do App</span>
                        <div className="flex gap-2">
                          {/* Banner 1 */}
                          <div className="flex-1">
                            <label className="cursor-pointer block">
                              <input type="file" className="hidden" accept="image/*" onChange={e => setBanner1(e.target.files?.[0] || null)} />
                              <span className={`flex items-center justify-center px-3 py-2 rounded-lg border text-sm font-medium transition-all ${banner1 ? 'bg-indigo-100 border-indigo-600 text-indigo-900' : 'bg-gray-100 border-gray-200 text-indigo-600'}`}>
                                {banner1 ? banner1.name : 'Adicionar banner 1'}
                              </span>
                            </label>
                            {banner1 && (
                              <button
                                type="button"
                                onClick={() => setBanner1(null)}
                                className="mt-1 text-red-500 hover:text-red-700 text-xs flex items-center gap-1"
                                title="Remover banner 1"
                              >
                                <svg width="12" height="12" fill="none" viewBox="0 0 24 24">
                                  <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                </svg>
                                Remover
                              </button>
                            )}
                          </div>
                          {/* Banner 2 */}
                          <div className="flex-1">
                            <label className="cursor-pointer block" title={!banner1 ? '🔒 Adicione o banner 1 primeiro' : ''}>
                              <input type="file" className="hidden" accept="image/*" disabled={!banner1} onChange={e => setBanner2(e.target.files?.[0] || null)} />
                              <span className={`flex items-center justify-center px-3 py-2 rounded-lg border text-sm font-medium transition-all ${banner2 ? 'bg-indigo-100 border-indigo-600 text-indigo-900' : (!banner1 ? 'bg-gray-100 border-gray-200 text-gray-500 cursor-not-allowed' : 'bg-gray-100 border-gray-200 text-indigo-600')}`}>
                                {banner2 ? banner2.name : (!banner1 ? '🔒 Adicionar banner 2' : 'Adicionar banner 2')}
                              </span>
                            </label>
                            {banner2 && (
                              <button
                                type="button"
                                onClick={() => setBanner2(null)}
                                className="mt-1 text-red-500 hover:text-red-700 text-xs flex items-center gap-1"
                                title="Remover banner 2"
                              >
                                <svg width="12" height="12" fill="none" viewBox="0 0 24 24">
                                  <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                </svg>
                                Remover
                              </button>
                            )}
                          </div>
                          {/* Banner 3 */}
                          <div className="flex-1">
                            <label className="cursor-pointer block" title={!banner2 ? '🔒 Adicione o banner 2 primeiro' : ''}>
                              <input type="file" className="hidden" accept="image/*" disabled={!banner2} onChange={e => setBanner3(e.target.files?.[0] || null)} />
                              <span className={`flex items-center justify-center px-3 py-2 rounded-lg border text-sm font-medium transition-all ${banner3 ? 'bg-indigo-100 border-indigo-600 text-indigo-900' : (!banner2 ? 'bg-gray-100 border-gray-200 text-gray-500 cursor-not-allowed' : 'bg-gray-100 border-gray-200 text-indigo-600')}`}>
                                {banner3 ? banner3.name : (!banner2 ? '🔒 Adicionar banner 3' : 'Adicionar banner 3')}
                              </span>
                            </label>
                            {banner3 && (
                              <button
                                type="button"
                                onClick={() => setBanner3(null)}
                                className="mt-1 text-red-500 hover:text-red-700 text-xs flex items-center gap-1"
                                title="Remover banner 3"
                              >
                                <svg width="12" height="12" fill="none" viewBox="0 0 24 24">
                                  <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                </svg>
                                Remover
                              </button>
                            )}
                          </div>
                        </div>
                        <span className="text-xs text-gray-500 font-normal">Aceita até 3 banners por painel. Clique no botão e poderá adicionar um banner. Recomendado: 1024x360 pixels (proporção 16:9)</span>
                        {/* Link do banner 1 */}
                        <input
                          type="text"
                          className="rounded-lg px-4 py-2 border border-gray-200 bg-gray-100 text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-600 placeholder:text-gray-500 text-base"
                          placeholder="🔗 Link do banner 1"
                          value={linkBanner1}
                          onChange={e => setLinkBanner1(e.target.value)}
                          disabled={!banner1}
                          title={!banner1 ? '🔒 Adicione o banner 1 primeiro' : ''}
                        />
                        {/* Link do banner 2 */}
                        <input
                          type="text"
                          className="rounded-lg px-4 py-2 border border-gray-200 bg-gray-100 text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-600 placeholder:text-gray-500 text-base"
                          placeholder="🔗 Link do banner 2"
                          value={linkBanner2}
                          onChange={e => setLinkBanner2(e.target.value)}
                          disabled={!banner2}
                          title={!banner2 ? '🔒 Adicione o banner 2 primeiro' : ''}
                        />
                        {/* Link do banner 3 */}
                        <input
                          type="text"
                          className="rounded-lg px-4 py-2 border border-gray-200 bg-gray-100 text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-600 placeholder:text-gray-500 text-base"
                          placeholder="🔗 Link do banner 3"
                          value={linkBanner3}
                          onChange={e => setLinkBanner3(e.target.value)}
                          disabled={!banner3}
                          title={!banner3 ? '🔒 Adicione o banner 3 primeiro' : ''}
                        />
                      </div>
                      {/* Divider */}
                      <hr className="my-2 border-gray-200" />
                      {/* Configuração de Suporte */}
                      <div className="flex flex-col gap-2">
                        <span className="text-gray-900 font-semibold text-sm">Configuração de Suporte</span>
                        <div className="flex items-center gap-2">
                          <input 
                            type="file" 
                            className="hidden" 
                            id="suporte-upload" 
                            accept="image/*"
                            onChange={(e) => setSupportImage(e.target.files?.[0] || null)}
                          />
                          <label htmlFor="suporte-upload" className="cursor-pointer px-4 py-2 rounded-lg bg-gray-100 border border-gray-200 text-gray-600 hover:bg-indigo-100 hover:text-indigo-900 transition-all text-sm font-medium flex items-center gap-2">
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="3" fill="none" stroke="#9CA3AF" strokeWidth="2"/><path d="M8 15l3-4 4 5" stroke="#9CA3AF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><circle cx="9" cy="9" r="1.5" fill="#9CA3AF"/></svg>
                            {supportImage ? supportImage.name : "Clique para fazer upload do logo"}
                          </label>
                          {supportImage && (
                            <button
                              type="button"
                              onClick={() => setSupportImage(null)}
                              className="text-red-500 hover:text-red-700 transition-colors"
                              title="Remover imagem"
                            >
                              <svg width="16" height="16" fill="none" viewBox="0 0 24 24">
                                <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                              </svg>
                            </button>
                          )}
                        </div>
                        <div className="flex gap-2 mt-2">
                          <button
                            type="button"
                            className="flex-1 flex flex-col items-center justify-center gap-1 px-3 py-2 rounded-lg bg-gray-100 border border-gray-200 text-gray-900 hover:bg-indigo-100 hover:text-indigo-600 transition-all text-sm font-medium cursor-pointer"
                            onClick={() => { setTempEmail(supportEmail); setOpenEmailModal(true) }}
                          >
                            <span className="flex items-center gap-1 text-xs font-semibold">
                              <svg xmlns='http://www.w3.org/2000/svg' width='16' height='16' fill='none' viewBox='0 0 24 24'><rect width='24' height='24' fill='none'/><path d='M4 4h16v16H4V4zm0 0l8 8 8-8' stroke='#6B7280' strokeWidth='2' strokeLinejoin='round'/></svg>
                              Email
                            </span>
                            <span className="text-xs text-green-500 font-medium">{supportEmail ? supportEmail : "Não configurado"}</span>
                          </button>
                          <button
                            type="button"
                            className="flex-1 flex flex-col items-center justify-center gap-1 px-3 py-2 rounded-lg bg-gray-100 border border-gray-200 text-gray-900 hover:bg-indigo-100 hover:text-indigo-600 transition-all text-sm font-medium cursor-pointer"
                            onClick={() => { setTempWhatsapp(supportWhatsapp); setOpenWhatsappModal(true) }}
                          >
                            <span className="flex items-center gap-1 text-xs font-semibold">
                              <svg xmlns='http://www.w3.org/2000/svg' width='16' height='16' fill='none' viewBox='0 0 24 24'><rect width='24' height='24' fill='none'/><path d='M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.472-.148-.67.15-.198.297-.767.967-.94 1.166-.173.198-.347.223-.644.075-.297-.149-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.372-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.007-.372-.009-.571-.009-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.099 3.205 5.077 4.372.71.306 1.263.489 1.695.626.712.227 1.36.195 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.288.173-1.413-.074-.124-.272-.198-.57-.347z' fill='#25D366'/><path d='M12.004 2.003c-5.514 0-9.997 4.483-9.997 9.997 0 1.762.463 3.484 1.34 4.997L2 22l5.104-1.334c1.464.803 3.12 1.237 4.9 1.237 5.514 0 9.997-4.483 9.997-9.997 0-2.67-1.04-5.178-2.927-7.065C17.182 3.043 14.674 2.003 12.004 2.003zm0 17.994c-1.624 0-3.21-.438-4.563-1.267l-.326-.194-3.03.792.808-2.953-.212-.304C3.438 15.21 3.003 13.624 3.003 12c0-4.963 4.038-9.001 9.001-9.001 2.406 0 4.668.938 6.364 2.634C20.06 7.332 20.998 9.594 20.998 12c0 4.963-4.038 9.001-9.001 9.001z' fill='#25D366'/></svg>
                              WhatsApp
                            </span>
                            <span className="text-xs text-green-500 font-medium">{supportWhatsapp ? supportWhatsapp : "Não configurado"}</span>
                            <span className="text-xs text-gray-500 font-normal">Recomendado: 200x200 pixels, máximo 1024x1024 pixels</span>
                          </button>
                        </div>
                      </div>
                      <span className="text-xs text-gray-500 font-normal">Recomendado: 200x200 pixels, máximo 1024x1024 pixels</span>
                      
                      
                    </form>
                  </section>
                  {/* Mockup do celular à direita */}
                  <div className="flex flex-col items-center gap-4 min-w-[340px]">
                    {/* Tabs do celular */}
                    <div className="flex gap-2 mb-4">
                      {phoneTabs.map(tab => (
                        <button
                          key={tab.key}
                          className={`px-5 py-2 rounded-t-lg font-bold text-base transition-all border-b-4 ${phoneTab === tab.key ? "text-white shadow-lg" : "text-indigo-400 border-transparent hover:bg-gray-800"}`}
                          style={phoneTab === tab.key ? { background: 'linear-gradient(90deg, #6c3ace 0%, #212740 100%)', borderColor: '#6c3ace' } : { background: '#23243a' }}
                          onClick={() => setPhoneTab(tab.key)}
                        >
                          {tab.label}
                        </button>
                      ))}
                    </div>
                    {/* Mockup do celular - apenas UM por vez */}
                    <div className="w-[320px] h-[650px] bg-gray-800 rounded-[2.5rem] shadow-2xl border-4 border-gray-700 flex flex-col items-center justify-center relative overflow-hidden animate-fade-in">
                      {phoneTab === "login" ? (
                        <div className="flex flex-col items-center justify-center w-full h-full px-8 relative overflow-hidden" style={{ background: generateBackgroundGradient(loginHeaderColor) }}>
                          {/* Seletor de cor flutuante */}
                          <div className="absolute top-4 left-4 z-20">
                            <div className="relative">
                              <input
                                type="color"
                                value={loginHeaderColor}
                                onChange={(e) => setLoginHeaderColor(e.target.value)}
                                className="w-8 h-8 rounded-lg border-2 border-white/30 cursor-pointer transition-all duration-200 hover:scale-110 hover:border-white/50 opacity-0 absolute inset-0 z-10"
                                title="Escolher cor do tema"
                              />
                              <div className="w-8 h-8 rounded-lg border-2 border-white/30 bg-white/10 flex items-center justify-center backdrop-blur-sm">
                                <svg width="16" height="16" fill="none" viewBox="0 0 24 24" className="text-white">
                                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10c1.1 0 2-.9 2-2 0-.51-.19-1-.51-1.36-.32-.36-.49-.85-.49-1.36 0-1.1.9-2 2-2h3c1.1 0 2-.9 2-2 0-5.52-4.48-10-10-10z" stroke="currentColor" strokeWidth="2"/>
                                  <circle cx="8" cy="12" r="1.5" fill="currentColor"/>
                                  <circle cx="12" cy="8" r="1.5" fill="currentColor"/>
                                  <circle cx="16" cy="12" r="1.5" fill="currentColor"/>
                                  <circle cx="12" cy="16" r="1.5" fill="currentColor"/>
                                </svg>
                              </div>
                            </div>
                          </div>
                          
                          {/* Elementos decorativos de fundo */}
                          <div className="absolute top-0 left-0 w-full h-full opacity-10">
                            <div className="absolute top-10 left-10 w-20 h-20 bg-indigo-500 rounded-full blur-xl"></div>
                            <div className="absolute bottom-20 right-10 w-32 h-32 bg-purple-500 rounded-full blur-xl"></div>
                            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-40 h-40 bg-blue-500 rounded-full blur-2xl opacity-30"></div>
                          </div>
                          
                          {/* Logo com efeito de brilho */}
                          <div className="mb-8 relative">
                            <div className="absolute inset-0 bg-gradient-to-r from-indigo-400 to-purple-400 rounded-2xl blur-lg opacity-30 animate-pulse"></div>
                            {logoFile ? (
                              <img src={createObjectURL(logoFile)} alt="Logo do App" className="relative w-20 h-20 rounded-2xl object-contain bg-white/10 backdrop-blur-sm border border-white/20 shadow-2xl" />
                            ) : (
                              <div className="relative w-20 h-20 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-2xl border border-white/20">
                                <svg width="32" height="32" viewBox="0 0 20 20" fill="none">
                                  <rect x="3" y="3" width="14" height="14" rx="3" fill="#fff"/>
                                  <rect x="7" y="7" width="6" height="6" rx="1.5" fill="#8b5cf6"/>
                                </svg>
                              </div>
                            )}
                          </div>
                          {/* Título com gradiente */}
                          <h2 className="text-3xl font-bold mb-8 bg-gradient-to-r from-white via-indigo-100 to-purple-100 bg-clip-text text-transparent text-center break-words">{t.loginTitle}</h2>
                          
                          {/* Container do formulário */}
                          <div className="w-full space-y-4">
                            {/* Campo de email */}
                            <div className="relative group">
                              <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-xl blur opacity-20 group-hover:opacity-30 transition-opacity"></div>
                              <input 
                                type="email" 
                                placeholder={t.emailPlaceholder} 
                                className="relative w-full rounded-xl px-5 py-4 border backdrop-blur-sm transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent" 
                                style={{
                                  backgroundColor: generateFieldColors(loginHeaderColor).fieldBg,
                                  color: generateFieldColors(loginHeaderColor).fieldText,
                                  borderColor: generateFieldColors(loginHeaderColor).fieldBorder,
                                }}
                                disabled 
                              />
                              <div className="absolute right-4 top-1/2 transform -translate-y-1/2" style={{ color: generateFieldColors(loginHeaderColor).fieldIcon }}>
                                <svg width="20" height="20" fill="none" viewBox="0 0 24 24" style={{ color: generateButtonTextColor(loginSecondaryColor) }}>
                                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" stroke="currentColor" strokeWidth="2"/>
                                  <path d="M22 6l-10 7L2 6" stroke="currentColor" strokeWidth="2"/>
                                </svg>
                              </div>
                            </div>
                            
                            {/* Campo de senha (se aplicável) */}
                            {dadosGerais.tipo === "Login Completo - E-mail e Senha" && (
                              <div className="relative group">
                                <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-xl blur opacity-20 group-hover:opacity-30 transition-opacity"></div>
                                <input 
                                  type="password" 
                                  placeholder={t.passwordPlaceholder} 
                                  className="relative w-full rounded-xl px-5 py-4 border backdrop-blur-sm transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent" 
                                  style={{
                                    backgroundColor: generateFieldColors(loginHeaderColor).fieldBg,
                                    color: generateFieldColors(loginHeaderColor).fieldText,
                                    borderColor: generateFieldColors(loginHeaderColor).fieldBorder,
                                  }}
                                  disabled 
                                />
                                <div className="absolute right-4 top-1/2 transform -translate-y-1/2" style={{ color: generateFieldColors(loginHeaderColor).fieldIcon }}>
                                  <svg width="20" height="20" fill="none" viewBox="0 0 24 24" style={{ color: generateButtonTextColor(loginSecondaryColor) }}>
                                    <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7z" stroke="currentColor" strokeWidth="2"/>
                                    <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="2"/>
                                  </svg>
                                </div>
                              </div>
                            )}
                            
                            {/* Botão de login */}
                            <div className="relative group mt-6">
                              <div className="absolute inset-0 rounded-xl blur opacity-30 group-hover:opacity-50 transition-opacity" style={{ background: generateButtonGradient(loginSecondaryColor), color: generateButtonTextColor(loginSecondaryColor) }}></div>
                              <button 
                                className="relative w-full py-4 rounded-xl font-bold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed" 
                                style={{ background: generateButtonGradient(loginSecondaryColor), color: generateButtonTextColor(loginSecondaryColor) }}
                                disabled
                              >
                                <span className="flex items-center justify-center gap-2">
                                  {t.loginButton}
                                  <svg width="20" height="20" fill="none" viewBox="0 0 24 24" style={{ color: generateButtonTextColor(loginSecondaryColor) }}>
                                    <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                  </svg>
                                </span>
                              </button>
                            </div>
                          </div>
                          
                          {/* Texto adicional */}
                          <p className="text-center text-gray-400 text-sm mt-6">
                            Bem-vindo de volta! 👋
                          </p>
                          {/* Segundo seletor de cor flutuante (parte inferior) */}
                          <div className="absolute bottom-4 left-4 z-20">
                            <div className="relative">
                              <input
                                type="color"
                                value={loginSecondaryColor}
                                onChange={(e) => setLoginSecondaryColor(e.target.value)}
                                className="w-8 h-8 rounded-lg border-2 border-white/30 cursor-pointer transition-all duration-200 hover:scale-110 hover:border-white/50 opacity-0 absolute inset-0 z-10"
                                title="Escolher cor secundária"
                              />
                              <div className="w-8 h-8 rounded-lg border-2 border-white/30 bg-white/10 flex items-center justify-center backdrop-blur-sm">
                                <svg width="16" height="16" fill="none" viewBox="0 0 24 24" className="text-white">
                                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10c1.1 0 2-.9 2-2 0-.51-.19-1-.51-1.36-.32-.36-.49-.85-.49-1.36 0-1.1.9-2 2-2h3c1.1 0 2-.9 2-2 0-5.52-4.48-10-10-10z" stroke="currentColor" strokeWidth="2"/>
                                  <circle cx="8" cy="12" r="1.5" fill="currentColor"/>
                                  <circle cx="12" cy="8" r="1.5" fill="currentColor"/>
                                  <circle cx="16" cy="12" r="1.5" fill="currentColor"/>
                                  <circle cx="12" cy="16" r="1.5" fill="currentColor"/>
                                </svg>
                              </div>
                            </div>
                          </div>
                        </div>
                      ) : (
                        <HomeScreen 
                          banner1={banner1}
                          banner2={banner2}
                          banner3={banner3}
                          logoFile={logoFile}
                          dadosGerais={dadosGerais}
                          supportImage={supportImage}
                          supportEmail={supportEmail}
                          supportWhatsapp={supportWhatsapp}
                          setSupportEmail={setSupportEmail}
                          setSupportWhatsapp={setSupportWhatsapp}
                          loginHeaderColor={loginHeaderColor}
                          setLoginHeaderColor={setLoginHeaderColor}
                          loginSecondaryColor={loginSecondaryColor}
                          setLoginSecondaryColor={setLoginSecondaryColor}
                        />
                      )}
                      {/* Notch e sombra do celular */}
                      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-4 bg-black/40 rounded-b-xl opacity-60 z-10" />
                      <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-32 h-8 bg-black/40 blur-xl rounded-full z-0" />
                    </div>
                    
                  </div>
                </div>
              )}
              {etapaFormulario === 2 && (
                <div className="flex flex-row items-start gap-16 w-full justify-center">
                  {/* Formulário de Novo Produto à esquerda */}
                  <section className="flex-1 bg-white rounded-2xl shadow-xl border border-gray-200 p-10 flex flex-col gap-8 animate-fade-in overflow-y-auto" style={{ maxWidth: '800px', minWidth: '500px', maxHeight: '700px', margin: '0 auto', marginTop: '0.5rem' }}>
                    <h2 className="text-2xl font-bold text-purple-700" style={{margin: 0, padding: 0, display: 'block'}}>Novo Produto</h2>
                    <span className="text-gray-500 text-left block" style={{margin: 0, padding: 0}}>Preencha as informações do novo produto</span>
                    
                    <form className="flex flex-col gap-6">
                      {/* Logo do Produto */}
                      <div className="w-full bg-gray-100 rounded-xl p-4 mb-4">
                        <div className="mb-2">
                          <span className="block font-semibold text-gray-900 text-sm">Logo do Produto</span>
                          <span className="block text-gray-500 text-xs">Clique no ícone abaixo para fazer upload da logo do produto</span>
                        </div>
                        <div className="flex flex-col items-center">
                          <label htmlFor="logo-produto-upload" className="cursor-pointer flex flex-col items-center justify-center w-32 h-32 rounded-xl border-2 border-dashed border-purple-400 bg-white hover:bg-purple-50 transition-all relative">
                            <span className="flex items-center justify-center w-full h-full">
                              {logoProdutoFile ? (
                                <img src={createObjectURL(logoProdutoFile)} alt="Logo do Produto" className="w-full h-full object-contain rounded-xl" />
                              ) : (
                                <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                                  <path d="M24 34V14" stroke="#A78BFA" strokeWidth="3" strokeLinecap="round"/>
                                  <path d="M16 22l8-8 8 8" stroke="#A78BFA" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                                  <path d="M16 34h16" stroke="#A78BFA" strokeWidth="3" strokeLinecap="round"/>
                                </svg>
                              )}
                            </span>
                            <input type="file" id="logo-produto-upload" className="hidden" accept="image/*" onChange={e => setLogoProdutoFile(e.target.files?.[0] || null)} />
                          </label>
                          {logoProdutoFile && (
                            <div className="flex items-center gap-2 mt-2">
                              <span className="text-xs text-green-500">{logoProdutoFile.name}</span>
                              <button
                                type="button"
                                onClick={() => setLogoProdutoFile(null)}
                                className="text-red-500 hover:text-red-700 transition-colors"
                                title="Remover logo do produto"
                              >
                                <svg width="16" height="16" fill="none" viewBox="0 0 24 24">
                                  <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                </svg>
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                      
                      {/* Nome do Produto */}
                      <label className="flex flex-col gap-1 text-gray-900 font-semibold text-sm">
                        Nome do Produto*
                        <input type="text" className="rounded-lg px-4 py-2 border border-gray-200 bg-gray-100 text-gray-900 focus:outline-none focus:ring-2 focus:ring-purple-500 text-base" placeholder="Digite o nome do produto" />
                      </label>
                      
                      {/* Tipo de Liberação */}
                      <label className="flex flex-col gap-1 text-gray-900 font-semibold text-sm">
                        Tipo de Liberação*
                        <select
                          className="rounded-lg px-4 py-2 border border-gray-200 bg-gray-100 text-gray-900 focus:outline-none focus:ring-2 focus:ring-purple-500 text-base cursor-pointer"
                          value={tipoLiberacao}
                          onChange={e => setTipoLiberacao(e.target.value)}
                        >
                          <option value="">Selecione o tipo de liberação</option>
                          <option value="imediata">Liberação imediata</option>
                          <option value="dias">Dias após a compra</option>
                        </select>
                      </label>
                      {tipoLiberacao === 'dias' && (
                        <div className="bg-gray-100 rounded-lg p-4 mt-2 mb-2">
                          <label className="block text-gray-900 font-semibold text-sm mb-1">
                            Dias após a compra*
                            <span className="inline-block align-middle ml-1 text-gray-400" title="Informe o número de dias após a compra para liberar o produto.">
                              <svg width="16" height="16" fill="none" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" stroke="#A0AEC0" strokeWidth="2"/><text x="12" y="16" textAnchor="middle" fontSize="14" fill="#A0AEC0" fontFamily="Arial" dy="-2">?</text></svg>
                            </span>
                          </label>
                          <input
                            type="number"
                            min="1"
                            className="w-full rounded-lg px-4 py-2 border border-gray-200 bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-purple-500 text-base mb-1"
                            placeholder="Ex: 7"
                            value={diasAposCompra}
                            onChange={e => setDiasAposCompra(e.target.value)}
                          />
                          <span className="text-xs text-gray-500">O produto será liberado automaticamente após o número de dias especificado</span>
                        </div>
                      )}
                      
                      {/* Tipo de Oferta */}
                      <label className="flex flex-col gap-1 text-gray-900 font-semibold text-sm">
                        Tipo de Oferta*
                        <select
                          className="rounded-lg px-4 py-2 border border-gray-200 bg-gray-100 text-gray-900 focus:outline-none focus:ring-2 focus:ring-purple-500 text-base cursor-pointer"
                          value={tipoOferta}
                          onChange={e => setTipoOferta(e.target.value)}
                        >
                          <option value="">Selecione o tipo de oferta</option>
                          <option value="principal">Produto principal</option>
                          <option value="bonus">Bônus</option>
                          <option value="orderbump">Order bump</option>
                          <option value="upsell">Upsell/Downsell</option>
                        </select>
                      </label>
                      
                      {/* IDs do Produto na Plataforma */}
                      {tipoOferta !== 'bonus' ? (
                        <>
                          <label className="flex flex-col gap-1 text-gray-900 font-semibold text-sm">
                            IDs do Produto na Plataforma*
                            <span className="text-xs text-gray-500 font-normal">Clique em "Como obter o ID?" para instruções detalhadas sobre como encontrar o ID em cada plataforma.</span>
                            <div className="flex items-center gap-2 mt-1">
                              <span className="text-xs text-purple-600 cursor-pointer">Como obter o ID?</span>
                              <span className="inline-block align-middle ml-1 text-gray-400" title="IDs do produto na plataforma.">
                                <svg width="16" height="16" fill="none" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" stroke="#A0AEC0" strokeWidth="2"/><text x="12" y="16" textAnchor="middle" fontSize="14" fill="#A0AEC0" fontFamily="Arial" dy="-2">?</text></svg>
                              </span>
                            </div>
                            {/* Tags de IDs adicionados */}
                            <div className="flex flex-wrap gap-2 mt-2">
                              {idsProdutos.map((id, idx) => (
                                <span key={id} className="flex items-center bg-gray-100 rounded-lg px-3 py-1 text-gray-900 text-sm font-medium">
                                  {id}
                                  <button
                                    type="button"
                                    className="ml-2 text-gray-400 hover:text-red-500"
                                    onClick={() => setIdsProdutos(idsProdutos.filter((_, i) => i !== idx))}
                                    title="Excluir ID"
                                  >
                                    <svg width="16" height="16" fill="none" viewBox="0 0 24 24"><path d="M3 6h18M8 6V4a2 2 0 012-2h4a2 2 0 012 2v2M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                                  </button>
                                </span>
                              ))}
                            </div>
                            {/* Campo de input e botão de adicionar */}
                            <div className="flex gap-2 items-center mt-2">
                              <input
                                type="text"
                                className="flex-1 rounded-lg px-4 py-2 border border-gray-200 bg-gray-100 text-gray-900 focus:outline-none focus:ring-2 focus:ring-purple-500 text-base"
                                placeholder="Digite o ID do produto na plataforma"
                                value={idProduto}
                                onChange={e => setIdProduto(e.target.value)}
                              />
                              <button
                                type="button"
                                className="p-2 rounded-lg bg-purple-600 text-white font-bold hover:bg-purple-700 transition-all"
                                onClick={() => {
                                  if (idProduto.trim() && !idsProdutos.includes(idProduto.trim())) {
                                    setIdsProdutos([...idsProdutos, idProduto.trim()]);
                                    setIdProduto('');
                                  }
                                }}
                              >
                                +
                              </button>
                            </div>
                          </label>
                          {(tipoOferta === 'orderbump' || tipoOferta === 'upsell') && (
                            <div className="bg-gray-100 rounded-lg p-4 mt-2 mb-2">
                              <label className="block text-gray-900 font-semibold text-sm mb-1">
                                URL da Página de Vendas
                                <span className="inline-block align-middle ml-1 text-gray-400" title="Informe a URL da página de vendas.">
                                  <svg width="16" height="16" fill="none" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" stroke="#A0AEC0" strokeWidth="2"/><text x="12" y="16" textAnchor="middle" fontSize="14" fill="#A0AEC0" fontFamily="Arial" dy="-2">?</text></svg>
                                </span>
                              </label>
                              <input
                                type="url"
                                className="w-full rounded-lg px-4 py-2 border border-gray-200 bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-purple-500 text-base mb-1"
                                placeholder="Ex: https://meusprodutos.com.br/produto"
                                value={urlPaginaVendas}
                                onChange={e => setUrlPaginaVendas(e.target.value)}
                              />
                              <span className="text-xs text-gray-500">Quando preenchido, o usuário será redirecionado para esta URL ao clicar no produto</span>
                            </div>
                          )}
                        </>
                      ) : (
                        <span className="text-xs text-gray-500 mt-1">Campo desabilitado para produtos do tipo bônus.</span>
                      )}
                      
                      {/* Botões */}
                      
                    </form>
                  </section>
                  {/* Mockup do celular à direita */}
                  <div className="flex flex-col items-center gap-4 min-w-[340px]">
                    {/* Tabs do celular */}
                    <div className="flex gap-2 mb-4">
                      {phoneTabs.map(tab => (
                        <button
                          key={tab.key}
                          className={`px-5 py-2 rounded-t-lg font-bold text-base transition-all border-b-4 ${phoneTab === tab.key ? "text-white shadow-lg" : "text-indigo-400 border-transparent hover:bg-gray-800"}`}
                          style={phoneTab === tab.key ? { background: 'linear-gradient(90deg, #6c3ace 0%, #212740 100%)', borderColor: '#6c3ace' } : { background: '#23243a' }}
                          onClick={() => setPhoneTab(tab.key)}
                        >
                          {tab.label}
                        </button>
                      ))}
                    </div>
                    {/* Mockup do celular - apenas UM por vez */}
                    <div className="w-[320px] h-[650px] bg-gray-800 rounded-[2.5rem] shadow-2xl border-4 border-gray-700 flex flex-col items-center justify-center relative overflow-hidden animate-fade-in">
                      {phoneTab === "login" ? (
                        <div className="flex flex-col items-center justify-center w-full h-full px-8 relative overflow-hidden" style={{ background: generateBackgroundGradient(loginHeaderColor) }}>
                          {/* Seletor de cor flutuante */}
                          <div className="absolute top-4 left-4 z-20">
                            <div className="relative">
                              <input
                                type="color"
                                value={loginHeaderColor}
                                onChange={(e) => setLoginHeaderColor(e.target.value)}
                                className="w-8 h-8 rounded-lg border-2 border-white/30 cursor-pointer transition-all duration-200 hover:scale-110 hover:border-white/50 opacity-0 absolute inset-0 z-10"
                                title="Escolher cor do tema"
                              />
                              <div className="w-8 h-8 rounded-lg border-2 border-white/30 bg-white/10 flex items-center justify-center backdrop-blur-sm">
                                <svg width="16" height="16" fill="none" viewBox="0 0 24 24" className="text-white">
                                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10c1.1 0 2-.9 2-2 0-.51-.19-1-.51-1.36-.32-.36-.49-.85-.49-1.36 0-1.1.9-2 2-2h3c1.1 0 2-.9 2-2 0-5.52-4.48-10-10-10z" stroke="currentColor" strokeWidth="2"/>
                                  <circle cx="8" cy="12" r="1.5" fill="currentColor"/>
                                  <circle cx="12" cy="8" r="1.5" fill="currentColor"/>
                                  <circle cx="16" cy="12" r="1.5" fill="currentColor"/>
                                  <circle cx="12" cy="16" r="1.5" fill="currentColor"/>
                                </svg>
                              </div>
                            </div>
                          </div>
                          
                          {/* Elementos decorativos de fundo */}
                          <div className="absolute top-0 left-0 w-full h-full opacity-10">
                            <div className="absolute top-10 left-10 w-20 h-20 bg-indigo-500 rounded-full blur-xl"></div>
                            <div className="absolute bottom-20 right-10 w-32 h-32 bg-purple-500 rounded-full blur-xl"></div>
                            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-40 h-40 bg-blue-500 rounded-full blur-2xl opacity-30"></div>
                          </div>
                          
                          {/* Logo com efeito de brilho */}
                          <div className="mb-8 relative">
                            <div className="absolute inset-0 bg-gradient-to-r from-indigo-400 to-purple-400 rounded-2xl blur-lg opacity-30 animate-pulse"></div>
                            {logoFile ? (
                              <img src={createObjectURL(logoFile)} alt="Logo do App" className="relative w-20 h-20 rounded-2xl object-contain bg-white/10 backdrop-blur-sm border border-white/20 shadow-2xl" />
                            ) : (
                              <div className="relative w-20 h-20 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-2xl border border-white/20">
                                <svg width="32" height="32" viewBox="0 0 20 20" fill="none">
                                  <rect x="3" y="3" width="14" height="14" rx="3" fill="#fff"/>
                                  <rect x="7" y="7" width="6" height="6" rx="1.5" fill="#8b5cf6"/>
                                </svg>
                              </div>
                            )}
                          </div>
                          {/* Título com gradiente */}
                          <h2 className="text-3xl font-bold mb-8 bg-gradient-to-r from-white via-indigo-100 to-purple-100 bg-clip-text text-transparent text-center break-words">{t.loginTitle}</h2>
                          
                          {/* Container do formulário */}
                          <div className="w-full space-y-4">
                            {/* Campo de email */}
                            <div className="relative group">
                              <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-xl blur opacity-20 group-hover:opacity-30 transition-opacity"></div>
                              <input 
                                type="email" 
                                placeholder={t.emailPlaceholder} 
                                className="relative w-full rounded-xl px-5 py-4 border backdrop-blur-sm transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent" 
                                style={{
                                  backgroundColor: generateFieldColors(loginHeaderColor).fieldBg,
                                  color: generateFieldColors(loginHeaderColor).fieldText,
                                  borderColor: generateFieldColors(loginHeaderColor).fieldBorder,
                                }}
                                disabled 
                              />
                              <div className="absolute right-4 top-1/2 transform -translate-y-1/2" style={{ color: generateFieldColors(loginHeaderColor).fieldIcon }}>
                                <svg width="20" height="20" fill="none" viewBox="0 0 24 24" style={{ color: generateButtonTextColor(loginSecondaryColor) }}>
                                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" stroke="currentColor" strokeWidth="2"/>
                                  <path d="M22 6l-10 7L2 6" stroke="currentColor" strokeWidth="2"/>
                                </svg>
                              </div>
                            </div>
                            
                            {/* Campo de senha (se aplicável) */}
                            {dadosGerais.tipo === "Login Completo - E-mail e Senha" && (
                              <div className="relative group">
                                <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-xl blur opacity-20 group-hover:opacity-30 transition-opacity"></div>
                                <input 
                                  type="password" 
                                  placeholder={t.passwordPlaceholder} 
                                  className="relative w-full rounded-xl px-5 py-4 border backdrop-blur-sm transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent" 
                                  style={{
                                    backgroundColor: generateFieldColors(loginHeaderColor).fieldBg,
                                    color: generateFieldColors(loginHeaderColor).fieldText,
                                    borderColor: generateFieldColors(loginHeaderColor).fieldBorder,
                                  }}
                                  disabled 
                                />
                                <div className="absolute right-4 top-1/2 transform -translate-y-1/2" style={{ color: generateFieldColors(loginHeaderColor).fieldIcon }}>
                                  <svg width="20" height="20" fill="none" viewBox="0 0 24 24" style={{ color: generateButtonTextColor(loginSecondaryColor) }}>
                                    <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7z" stroke="currentColor" strokeWidth="2"/>
                                    <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="2"/>
                                  </svg>
                                </div>
                              </div>
                            )}
                            {/* Botão de login */}
                            <div className="relative group mt-6">
                              <div className="absolute inset-0 rounded-xl blur opacity-30 group-hover:opacity-50 transition-opacity" style={{ background: generateButtonGradient(loginSecondaryColor), color: generateButtonTextColor(loginSecondaryColor) }}></div>
                              <button 
                                className="relative w-full py-4 rounded-xl font-bold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed" 
                                style={{ background: generateButtonGradient(loginSecondaryColor), color: generateButtonTextColor(loginSecondaryColor) }}
                                disabled
                              >
                                <span className="flex items-center justify-center gap-2">
                                  {t.loginButton}
                                  <svg width="20" height="20" fill="none" viewBox="0 0 24 24" style={{ color: generateButtonTextColor(loginSecondaryColor) }}>
                                    <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                  </svg>
                                </span>
                              </button>
                            </div>
                          </div>
                          
                          {/* Texto adicional */}
                          <p className="text-center text-gray-400 text-sm mt-6">
                            Bem-vindo de volta! 👋
                          </p>
                          
                          {/* Segundo seletor de cor flutuante (parte inferior) */}
                          <div className="absolute bottom-4 left-4 z-20">
                            <div className="relative">
                              <input
                                type="color"
                                value={loginSecondaryColor}
                                onChange={(e) => setLoginSecondaryColor(e.target.value)}
                                className="w-8 h-8 rounded-lg border-2 border-white/30 cursor-pointer transition-all duration-200 hover:scale-110 hover:border-white/50 opacity-0 absolute inset-0 z-10"
                                title="Escolher cor secundária"
                              />
                              <div className="w-8 h-8 rounded-lg border-2 border-white/30 bg-white/10 flex items-center justify-center backdrop-blur-sm">
                                <svg width="16" height="16" fill="none" viewBox="0 0 24 24" className="text-white">
                                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10c1.1 0 2-.9 2-2 0-.51-.19-1-.51-1.36-.32-.36-.49-.85-.49-1.36 0-1.1.9-2 2-2h3c1.1 0 2-.9 2-2 0-5.52-4.48-10-10-10z" stroke="currentColor" strokeWidth="2"/>
                                  <circle cx="8" cy="12" r="1.5" fill="currentColor"/>
                                  <circle cx="12" cy="8" r="1.5" fill="currentColor"/>
                                  <circle cx="16" cy="12" r="1.5" fill="currentColor"/>
                                  <circle cx="12" cy="16" r="1.5" fill="currentColor"/>
                                </svg>
                              </div>
                            </div>
                          </div>
                        </div>
                      ) : (
                        <HomeScreen 
                          banner1={banner1}
                          banner2={banner2}
                          banner3={banner3}
                          logoFile={logoFile}
                          dadosGerais={dadosGerais}
                          supportImage={supportImage}
                          supportEmail={supportEmail}
                          supportWhatsapp={supportWhatsapp}
                          setSupportEmail={setSupportEmail}
                          setSupportWhatsapp={setSupportWhatsapp}
                          loginHeaderColor={loginHeaderColor}
                          setLoginHeaderColor={setLoginHeaderColor}
                          loginSecondaryColor={loginSecondaryColor}
                          setLoginSecondaryColor={setLoginSecondaryColor}
                        />
                      )}
                      {/* Notch e sombra do celular */}
                      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-4 bg-black/40 rounded-b-xl opacity-60 z-10" />
                      <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-32 h-8 bg-black/40 blur-xl rounded-full z-0" />
                    </div>
                    
                  </div>
                </div>
              )}
              {etapaFormulario === 3 && (
                <div className="flex flex-row items-start gap-16 w-full justify-center">
                  {/* Formulário de Novo Conteúdo à esquerda */}
                  <section className="flex-1 bg-white rounded-2xl shadow-xl border border-gray-200 p-10 flex flex-col gap-8 animate-fade-in overflow-y-auto" style={{ maxWidth: '800px', minWidth: '500px', maxHeight: '700px', margin: '0 auto', marginTop: '0.5rem' }}>
                    <h2 className="text-2xl font-bold text-purple-700" style={{margin: 0, padding: 0, display: 'block'}}>Novo Conteúdo</h2>
                    <span className="text-gray-500 text-left block" style={{margin: 0, padding: 0}}>Adicione conteúdo ao seu app</span>
                    
                    <form className="flex flex-col gap-6">
                      {/* Capa do Conteúdo */}
                      <div className="w-full bg-gray-100 rounded-xl p-4">
                        <div className="mb-2">
                          <span className="block font-semibold text-gray-900 text-sm">Capa do conteúdo</span>
                          <span className="block text-gray-500 text-xs">Faça upload da imagem de capa do conteúdo</span>
                        </div>
                        <div className="flex flex-col items-center">
                          <label htmlFor="capa-conteudo-upload" className="cursor-pointer flex flex-col items-center justify-center w-32 h-32 rounded-xl border-2 border-dashed border-purple-400 bg-white hover:bg-purple-50 transition-all relative">
                            <span className="flex items-center justify-center w-full h-full">
                              {capaConteudo ? (
                                <img src={createObjectURL(capaConteudo)} alt="Capa do Conteúdo" className="w-full h-full object-contain rounded-xl" />
                              ) : (
                                <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                                  <path d="M24 34V14" stroke="#A78BFA" strokeWidth="3" strokeLinecap="round"/>
                                  <path d="M16 22l8-8 8 8" stroke="#A78BFA" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                                  <path d="M16 34h16" stroke="#A78BFA" strokeWidth="3" strokeLinecap="round"/>
                                </svg>
                              )}
                            </span>
                            <input type="file" id="capa-conteudo-upload" className="hidden" accept="image/*" onChange={e => setCapaConteudo(e.target.files?.[0] || null)} />
                          </label>
                          {capaConteudo && (
                            <div className="flex items-center gap-2 mt-2">
                              <span className="text-xs text-green-500">{capaConteudo.name}</span>
                              <button
                                type="button"
                                onClick={() => setCapaConteudo(null)}
                                className="text-red-500 hover:text-red-700 transition-colors"
                                title="Remover capa do conteúdo"
                              >
                                <svg width="16" height="16" fill="none" viewBox="0 0 24 24">
                                  <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                </svg>
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                      {/* Título do Conteúdo */}
                      <label className="flex flex-col gap-1 text-gray-900 font-semibold text-sm">
                        Título do Conteúdo*
                        <input type="text" className="rounded-lg px-4 py-2 border border-gray-200 bg-gray-100 text-gray-900 focus:outline-none focus:ring-2 focus:ring-purple-500 text-base" placeholder="Digite o título do conteúdo" value={tituloConteudo} onChange={e => setTituloConteudo(e.target.value)} />
                      </label>
                      {/* Tipo de Conteúdo */}
                      <label className="flex flex-col gap-1 text-gray-900 font-semibold text-sm">
                        Tipo de Conteúdo*
                        <select className="rounded-lg px-4 py-2 border border-gray-200 bg-gray-100 text-gray-900 focus:outline-none focus:ring-2 focus:ring-purple-500 text-base cursor-pointer" value={tipoConteudo} onChange={e => setTipoConteudo(e.target.value)}>
                          <option value="">Selecione o tipo de conteúdo</option>
                          <option value="audio">Áudio</option>
                          <option value="html">HTML</option>
                          <option value="link">Link Externo</option>
                          <option value="pdf">PDF Google Drive</option>
                          <option value="vimeo">Vimeo</option>
                          <option value="youtube">YouTube</option>
                          <option value="download">Arquivo para Download</option>
                          <option value="embed">Arquivo Incorporado</option>
                          <option value="vturb">Vturb/Panda</option>
                        </select>
                      </label>

                      {/* Campos dinâmicos conforme o tipo de conteúdo */}
                      {tipoConteudo === 'audio' && (
                        <label className="flex flex-col gap-1 text-gray-900 font-semibold text-sm">
                          Link ou upload do áudio*
                          <input type="url" className="rounded-lg px-4 py-2 border border-gray-200 bg-gray-100 text-gray-900 focus:outline-none focus:ring-2 focus:ring-purple-500 text-base" placeholder="Cole o link do áudio ou faça upload abaixo" />
                          <input type="file" accept="audio/*" className="mt-2" />
                        </label>
                      )}
                      {tipoConteudo === 'html' && (
                        <label className="flex flex-col gap-1 text-gray-900 font-semibold text-sm">
                          Código HTML*
                          <textarea
                            className="rounded-lg px-4 py-2 border border-gray-200 bg-gray-100 text-gray-900 focus:outline-none focus:ring-2 focus:ring-purple-500 text-base resize-none placeholder:italic placeholder:text-gray-400/70"
                            rows={4}
                            placeholder="<div> Seu código HTML aqui </div>"
                            // Se quiser controlar o valor, pode usar um estado, mas por padrão já aceita qualquer texto
                          />
                        </label>
                      )}
                      {tipoConteudo === 'link' && (
                        <label className="flex flex-col gap-1 text-gray-900 font-semibold text-sm">
                          URL*
                          <input type="url" className="rounded-lg px-4 py-2 border border-gray-200 bg-gray-100 text-gray-900 focus:outline-none focus:ring-2 focus:ring-purple-500 text-base" placeholder="https://exemplo.com" />
                        </label>
                      )}
                      {tipoConteudo === 'pdf' && (
                        <label className="flex flex-col gap-1 text-gray-900 font-semibold text-sm">
                          Link do PDF Google Drive*
                          <input type="url" className="rounded-lg px-4 py-2 border border-gray-200 bg-gray-100 text-gray-900 focus:outline-none focus:ring-2 focus:ring-purple-500 text-base" placeholder="Cole o link do PDF do Google Drive aqui" />
                        </label>
                      )}
                      {tipoConteudo === 'vimeo' && (
                        <label className="flex flex-col gap-1 text-gray-900 font-semibold text-sm">
                          Link do vídeo Vimeo*
                          <input type="url" className="rounded-lg px-4 py-2 border border-gray-200 bg-gray-100 text-gray-900 focus:outline-none focus:ring-2 focus:ring-purple-500 text-base" placeholder="Cole o link do vídeo Vimeo aqui" />
                        </label>
                      )}
                      {tipoConteudo === 'youtube' && (
                        <label className="flex flex-col gap-1 text-gray-900 font-semibold text-sm">
                          Link do vídeo YouTube*
                          <input type="url" className="rounded-lg px-4 py-2 border border-gray-200 bg-gray-100 text-gray-900 focus:outline-none focus:ring-2 focus:ring-purple-500 text-base" placeholder="Cole o link do vídeo YouTube aqui" />
                        </label>
                      )}
                      {tipoConteudo === 'download' && (
                        <label className="flex flex-col gap-1 text-gray-900 font-semibold text-sm">
                          Arquivo para Download*
                          <input type="file" className="rounded-lg px-4 py-2 border border-gray-200 bg-gray-100 text-gray-900 focus:outline-none focus:ring-2 focus:ring-purple-500 text-base" />
                        </label>
                      )}
                      {tipoConteudo === 'embed' && (
                        <label className="flex flex-col gap-1 text-gray-900 font-semibold text-sm">
                          Arquivo de Conteúdo*
                          <input type="file" className="rounded-lg px-4 py-2 border border-gray-200 bg-gray-100 text-gray-900 focus:outline-none focus:ring-2 focus:ring-purple-500 text-base" />
                        </label>
                      )}
                      {tipoConteudo === 'vturb' && (
                        <label className="flex flex-col gap-1 text-gray-900 font-semibold text-sm">
                          Código de incorporação (embed)*
                          <textarea className="rounded-lg px-4 py-2 border border-gray-200 bg-gray-100 text-gray-900 focus:outline-none focus:ring-2 focus:ring-purple-500 text-base resize-none" rows={3} placeholder="Cole o código de incorporação aqui" />
                        </label>
                      )}
                      {/* Descrição do Conteúdo (Opcional) */}
                      <label className="flex flex-col gap-1 text-gray-900 font-semibold text-sm">
                        Descrição do Conteúdo (Opcional)
                        <div className="bg-white rounded-lg border border-gray-200">
                          {/* Editor temporariamente desabilitado para evitar erro de SSR */}
                          <textarea
                            value={descricaoConteudo}
                            onChange={(e) => setDescricaoConteudo(e.target.value)}
                            placeholder="Insira a descrição do conteúdo aqui"
                            className="w-full p-3 border-0 rounded-lg resize-none focus:outline-none"
                            style={{ minHeight: '180px', maxHeight: '400px' }}
                          />
                          {/* <Editor
                            editorState={editorState}
                            onEditorStateChange={(state: EditorState) => {
                              setEditorState(state);
                              setDescricaoConteudo(draftToHtml(convertToRaw(state.getCurrentContent())));
                            }}
                            wrapperClassName="wysiwyg-wrapper"
                            editorClassName="wysiwyg-editor"
                            toolbarClassName="wysiwyg-toolbar"
                            placeholder="Insira a descrição do conteúdo aqui"
                            editorStyle={{ minHeight: '180px', maxHeight: '400px', overflowY: 'auto' }}
                            toolbar={{
                              options: ['inline', 'list', 'link', 'remove'],
                              inline: {
                                inDropdown: false,
                                options: ['bold', 'italic', 'underline', 'strikethrough'],
                              },
                              list: {
                                inDropdown: false,
                                options: ['unordered', 'ordered'],
                              },
                              link: {
                                inDropdown: false,
                                options: ['link'],
                                showOpenOptionOnHover: false,
                                defaultTargetOption: '_self',
                              },
                              remove: {
                                icon: undefined,
                                className: undefined,
                                component: undefined,
                                popupClassName: undefined,
                                title: 'Limpar formatação',
                              },
                            }}
                            toolbarCustomButtons={[]}
                          /> */}
                        </div>
                        <span className="text-xs text-gray-500">Texto adicional que será exibido junto com o conteúdo principal.</span>
                      </label>
                      {/* Anexos */}
                      <div className="flex flex-col gap-1 text-gray-900 font-semibold text-sm bg-gray-100 rounded-xl p-4">
                        <span>Anexos</span>
                        <div className="flex items-center gap-2">
                          <span className="flex-1 text-sm text-gray-500">{anexoConteudo ? anexoConteudo.name : "Nenhum anexo adicionado"}</span>
                          <label className="text-blue-600 cursor-pointer font-medium hover:underline">
                            Escolher Arquivo
                            <input type="file" className="hidden" onChange={e => setAnexoConteudo(e.target.files?.[0] || null)} />
                          </label>
                        </div>
                      </div>
                      
                      
                    </form>
                  </section>
                  {/* Mockup do celular à direita */}
                  <div className="flex flex-col items-center gap-4 min-w-[340px]">
                    {/* Tabs do celular */}
                    <div className="flex gap-2 mb-4">
                      {phoneTabs.map(tab => (
                        <button
                          key={tab.key}
                          className={`px-5 py-2 rounded-t-lg font-bold text-base transition-all border-b-4 ${phoneTab === tab.key ? "text-white shadow-lg" : "text-indigo-400 border-transparent hover:bg-gray-800"}`}
                          style={phoneTab === tab.key ? { background: 'linear-gradient(90deg, #6c3ace 0%, #212740 100%)', borderColor: '#6c3ace' } : { background: '#23243a' }}
                          onClick={() => setPhoneTab(tab.key)}
                        >
                          {tab.label}
                        </button>
                      ))}
                    </div>
                    {/* Mockup do celular - apenas UM por vez */}
                    <div className="w-[320px] h-[650px] bg-gray-800 rounded-[2.5rem] shadow-2xl border-4 border-gray-700 flex flex-col items-center justify-center relative overflow-hidden animate-fade-in">
                      {phoneTab === "login" ? (
                        <div className="flex flex-col items-center justify-center w-full h-full px-8 relative overflow-hidden" style={{ background: generateBackgroundGradient(loginHeaderColor) }}>
                          {/* Seletor de cor flutuante */}
                          <div className="absolute top-4 left-4 z-20">
                            <div className="relative">
                              <input
                                type="color"
                                value={loginHeaderColor}
                                onChange={(e) => setLoginHeaderColor(e.target.value)}
                                className="w-8 h-8 rounded-lg border-2 border-white/30 cursor-pointer transition-all duration-200 hover:scale-110 hover:border-white/50 opacity-0 absolute inset-0 z-10"
                                title="Escolher cor do tema"
                              />
                              <div className="w-8 h-8 rounded-lg border-2 border-white/30 bg-white/10 flex items-center justify-center backdrop-blur-sm">
                                <svg width="16" height="16" fill="none" viewBox="0 0 24 24" className="text-white">
                                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10c1.1 0 2-.9 2-2 0-.51-.19-1-.51-1.36-.32-.36-.49-.85-.49-1.36 0-1.1.9-2 2-2h3c1.1 0 2-.9 2-2 0-5.52-4.48-10-10-10z" stroke="currentColor" strokeWidth="2"/>
                                  <circle cx="8" cy="12" r="1.5" fill="currentColor"/>
                                  <circle cx="12" cy="8" r="1.5" fill="currentColor"/>
                                  <circle cx="16" cy="12" r="1.5" fill="currentColor"/>
                                  <circle cx="12" cy="16" r="1.5" fill="currentColor"/>
                                </svg>
                              </div>
                            </div>
                          </div>
                          
                          {/* Elementos decorativos de fundo */}
                          <div className="absolute top-0 left-0 w-full h-full opacity-10">
                            <div className="absolute top-10 left-10 w-20 h-20 bg-indigo-500 rounded-full blur-xl"></div>
                            <div className="absolute bottom-20 right-10 w-32 h-32 bg-purple-500 rounded-full blur-xl"></div>
                            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-40 h-40 bg-blue-500 rounded-full blur-2xl opacity-30"></div>
                          </div>
                          
                          {/* Logo com efeito de brilho */}
                          <div className="mb-8 relative">
                            <div className="absolute inset-0 bg-gradient-to-r from-indigo-400 to-purple-400 rounded-2xl blur-lg opacity-30 animate-pulse"></div>
                            {logoFile ? (
                              <img src={createObjectURL(logoFile)} alt="Logo do App" className="relative w-20 h-20 rounded-2xl object-contain bg-white/10 backdrop-blur-sm border border-white/20 shadow-2xl" />
                            ) : (
                              <div className="relative w-20 h-20 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-2xl border border-white/20">
                                <svg width="32" height="32" viewBox="0 0 20 20" fill="none">
                                  <rect x="3" y="3" width="14" height="14" rx="3" fill="#fff"/>
                                  <rect x="7" y="7" width="6" height="6" rx="1.5" fill="#8b5cf6"/>
                                </svg>
                              </div>
                            )}
                          </div>
                          {/* Título com gradiente */}
                          <h2 className="text-3xl font-bold mb-8 bg-gradient-to-r from-white via-indigo-100 to-purple-100 bg-clip-text text-transparent text-center break-words">{t.loginTitle}</h2>
                          {/* Container do formulário */}
                          <div className="w-full space-y-4">
                            {/* Campo de email */}
                            <div className="relative group">
                              <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-xl blur opacity-20 group-hover:opacity-30 transition-opacity"></div>
                              <input 
                                type="email" 
                                placeholder={t.emailPlaceholder} 
                                className="relative w-full rounded-xl px-5 py-4 border backdrop-blur-sm transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent" 
                                style={{
                                  backgroundColor: generateFieldColors(loginHeaderColor).fieldBg,
                                  color: generateFieldColors(loginHeaderColor).fieldText,
                                  borderColor: generateFieldColors(loginHeaderColor).fieldBorder,
                                }}
                                disabled 
                              />
                              <div className="absolute right-4 top-1/2 transform -translate-y-1/2" style={{ color: generateFieldColors(loginHeaderColor).fieldIcon }}>
                                <svg width="20" height="20" fill="none" viewBox="0 0 24 24" style={{ color: generateButtonTextColor(loginSecondaryColor) }}>
                                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" stroke="currentColor" strokeWidth="2"/>
                                  <path d="M22 6l-10 7L2 6" stroke="currentColor" strokeWidth="2"/>
                                </svg>
                              </div>
                            </div>
                            
                            {/* Campo de senha (se aplicável) */}
                            {dadosGerais.tipo === "Login Completo - E-mail e Senha" && (
                              <div className="relative group">
                                <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-xl blur opacity-20 group-hover:opacity-30 transition-opacity"></div>
                                <input 
                                  type="password" 
                                  placeholder={t.passwordPlaceholder} 
                                  className="relative w-full rounded-xl px-5 py-4 border backdrop-blur-sm transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent" 
                                  style={{
                                    backgroundColor: generateFieldColors(loginHeaderColor).fieldBg,
                                    color: generateFieldColors(loginHeaderColor).fieldText,
                                    borderColor: generateFieldColors(loginHeaderColor).fieldBorder,
                                  }}
                                  disabled 
                                />
                                <div className="absolute right-4 top-1/2 transform -translate-y-1/2" style={{ color: generateFieldColors(loginHeaderColor).fieldIcon }}>
                                  <svg width="20" height="20" fill="none" viewBox="0 0 24 24" style={{ color: generateButtonTextColor(loginSecondaryColor) }}>
                                    <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7z" stroke="currentColor" strokeWidth="2"/>
                                    <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="2"/>
                                  </svg>
                                </div>
                              </div>
                            )}
                            
                            {/* Botão de login */}
                            <div className="relative group mt-6">
                              <div className="absolute inset-0 rounded-xl blur opacity-30 group-hover:opacity-50 transition-opacity" style={{ background: generateButtonGradient(loginSecondaryColor), color: generateButtonTextColor(loginSecondaryColor) }}></div>
                              <button 
                                className="relative w-full py-4 rounded-xl font-bold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed" 
                                style={{ background: generateButtonGradient(loginSecondaryColor), color: generateButtonTextColor(loginSecondaryColor) }}
                                disabled
                              >
                                <span className="flex items-center justify-center gap-2">
                                  {t.loginButton}
                                  <svg width="20" height="20" fill="none" viewBox="0 0 24 24" style={{ color: generateButtonTextColor(loginSecondaryColor) }}>
                                    <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                  </svg>
                                </span>
                              </button>
                            </div>
                          </div>
                          
                          {/* Texto adicional */}
                          <p className="text-center text-gray-400 text-sm mt-6">
                            Bem-vindo de volta! 👋
                          </p>
                          
                          {/* Segundo seletor de cor flutuante (parte inferior) */}
                          <div className="absolute bottom-4 left-4 z-20">
                            <div className="relative">
                              <input
                                type="color"
                                value={loginSecondaryColor}
                                onChange={(e) => setLoginSecondaryColor(e.target.value)}
                                className="w-8 h-8 rounded-lg border-2 border-white/30 cursor-pointer transition-all duration-200 hover:scale-110 hover:border-white/50 opacity-0 absolute inset-0 z-10"
                                title="Escolher cor secundária"
                              />
                              <div className="w-8 h-8 rounded-lg border-2 border-white/30 bg-white/10 flex items-center justify-center backdrop-blur-sm">
                                <svg width="16" height="16" fill="none" viewBox="0 0 24 24" className="text-white">
                                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10c1.1 0 2-.9 2-2 0-.51-.19-1-.51-1.36-.32-.36-.49-.85-.49-1.36 0-1.1.9-2 2-2h3c1.1 0 2-.9 2-2 0-5.52-4.48-10-10-10z" stroke="currentColor" strokeWidth="2"/>
                                  <circle cx="8" cy="12" r="1.5" fill="currentColor"/>
                                  <circle cx="12" cy="8" r="1.5" fill="currentColor"/>
                                  <circle cx="16" cy="12" r="1.5" fill="currentColor"/>
                                  <circle cx="12" cy="16" r="1.5" fill="currentColor"/>
                                </svg>
                              </div>
                            </div>
                          </div>
                        </div>
                      ) : (
                        <HomeScreen 
                          banner1={banner1}
                          banner2={banner2}
                          banner3={banner3}
                          logoFile={logoFile}
                          dadosGerais={dadosGerais}
                          supportImage={supportImage}
                          supportEmail={supportEmail}
                          supportWhatsapp={supportWhatsapp}
                          setSupportEmail={setSupportEmail}
                          setSupportWhatsapp={setSupportWhatsapp}
                          loginHeaderColor={loginHeaderColor}
                          setLoginHeaderColor={setLoginHeaderColor}
                          loginSecondaryColor={loginSecondaryColor}
                          setLoginSecondaryColor={setLoginSecondaryColor}
                        />
                      )}
                      {/* Notch e sombra do celular */}
                      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-4 bg-black/40 rounded-b-xl opacity-60 z-10" />
                      <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-32 h-8 bg-black/40 blur-xl rounded-full z-0" />
                    </div>
                    
                  </div>
                </div>
              )}
            </div>
          </main>
        )}
        {/* Seção Gerenciar Apps */}
        {selectedMenu === 'meusapps' && selectedSub === 'Gerenciar Apps' && (
          <main className="flex-1 flex flex-col py-12 px-4 relative transition-all duration-300">
            <div className="max-w-6xl mx-auto w-full">
              <div className="mb-8">
                <h1 className="text-3xl font-bold text-white mb-2">Gerenciar Apps</h1>
                <p className="text-gray-300">Gerencie todos os seus aplicativos criados</p>
              </div>
              
              {appsCriados.length === 0 ? (
                <div className="text-center py-12">
                  <div className="w-24 h-24 mx-auto mb-6 bg-gray-700 rounded-full flex items-center justify-center">
                    <svg width="48" height="48" fill="none" viewBox="0 0 24 24" className="text-gray-400">
                      <rect x="3" y="7" width="18" height="13" rx="2" stroke="currentColor" strokeWidth="2"/>
                      <path d="M16 3v4M8 3v4" stroke="currentColor" strokeWidth="2"/>
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-2">Nenhum app criado ainda</h3>
                  <p className="text-gray-400 mb-6">Crie seu primeiro app para começar</p>
                  <button
                    onClick={() => { setSelectedSub("+ Criar Novo App"); setEtapaFormulario(1); }}
                    className="px-6 py-3 rounded-xl font-bold bg-gradient-to-r from-purple-600 to-purple-700 text-white hover:from-purple-700 hover:to-purple-800 transition-all transform hover:scale-105"
                  >
                    + Criar Novo App
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {appsCriados.map((app) => (
                    <div key={app.id} className="bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden hover:shadow-2xl transition-all transform hover:scale-105">
                                 {/* Header Visual - Banner com cor personalizada do app */}
           <div 
             className="relative h-48 flex items-center justify-center overflow-hidden"
             style={{ backgroundColor: app.headerColor || '#1e40af' }}
           >
                                     {/* Ícone representativo do app - Tamanho aumentado */}
             <div className="absolute inset-0 flex items-center justify-center">
               <div className="w-40 h-40 bg-white/10 rounded-full flex items-center justify-center backdrop-blur-sm">
                 {app.logoFile ? (
                   <img src={app.logoFile} alt="Logo" className="w-full h-full rounded-full object-cover" onError={(e) => {
                     console.error('Erro ao carregar logo:', app.logoFile);
                     e.currentTarget.style.display = 'none';
                   }} />
                 ) : (
                   <svg width="128" height="128" fill="none" viewBox="0 0 24 24" className="text-white">
                     <rect x="3" y="3" width="18" height="18" rx="3" fill="none" stroke="currentColor" strokeWidth="2"/>
                     <rect x="7" y="7" width="6" height="6" rx="1.5" fill="currentColor"/>
                   </svg>
                 )}
               </div>
             </div>
                        
                                                                    {/* Texto do banner */}
                                            <div className="absolute bottom-3 left-3 right-3 text-center">
                                                {/* Texto removido conforme solicitado */}
                                            </div>
                        
                        
                      </div>
                      
                      {/* Seção de Informações */}
                      <div className="p-6">
                        {/* Nome do app */}
                        <h3 className="text-xl font-bold text-gray-900 mb-2">{app.nome}</h3>
                        
                        {/* Data de criação */}
                        <p className="text-gray-500 text-sm mb-4">
                          Criado em {(() => {
                            try {
                              const date = app.dataCriacao instanceof Date ? app.dataCriacao : new Date(app.dataCriacao);
                              return isNaN(date.getTime()) ? 'Data inválida' : date.toLocaleDateString();
                            } catch {
                              return 'Data inválida';
                            }
                          })()}
                        </p>
                        
                        {/* Campo de link de acesso */}
                        <div className="mb-6">
                          <label className="block text-sm font-semibold text-gray-700 mb-2">Link de acesso:</label>
                          <div className="flex items-center gap-2">
                            <input
                              type="text"
                              value={typeof window !== 'undefined' ? `${window.location.origin}/app/${app.id}` : `/app/${app.id}`}
                              readOnly
                              className="flex-1 px-3 py-2 text-sm border border-gray-300 rounded-lg bg-gray-50 text-gray-600"
                            />
                            <button
                              onClick={() => {
                                if (typeof window !== 'undefined') {
                                  navigator.clipboard.writeText(`${window.location.origin}/app/${app.id}`);
                                  // Aqui você pode adicionar um toast de confirmação
                                }
                              }}
                              className="p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                              title="Copiar link"
                            >
                              <svg width="16" height="16" fill="none" viewBox="0 0 24 24">
                                <path d="M8 4v12a2 2 0 002 2h8a2 2 0 002-2V7.242a2 2 0 00-.602-1.43L16.083 2.57A2 2 0 0014.685 2H10a2 2 0 00-2 2z" stroke="currentColor" strokeWidth="2"/>
                                <path d="M16 18v2a2 2 0 01-2 2H6a2 2 0 01-2-2V9a2 2 0 012-2h2" stroke="currentColor" strokeWidth="2"/>
                              </svg>
                            </button>
                            <button
                              onClick={() => {
                                if (typeof window !== 'undefined') {
                                  window.open(`/app/${app.id}`, '_blank');
                                }
                              }}
                              className="p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                              title="Abrir PWA do app"
                            >
                              <svg width="16" height="16" fill="none" viewBox="0 0 24 24">
                                <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6" stroke="currentColor" strokeWidth="2"/>
                                <path d="M15 3h6v6M10 14L21 3" stroke="currentColor" strokeWidth="2"/>
                              </svg>
                            </button>
                          </div>
                        </div>
                        
                        
                        
                        {/* Botões de ação - Design moderno e minimalista */}
                        <div className="grid grid-cols-2 gap-2">
                          <button
                            onClick={() => {
                              setDadosGerais({
                                nome: app.nome,
                                logo: app.logo,
                                idioma: app.idioma,
                                tipo: app.tipo,
                              });
                              setExibirNomes(app.exibirNomes);
                              setDesativarComunidade(app.desativarComunidade);
                              setCadastroGratuito(app.cadastroGratuito);
                              setBanner1(app.banners[0]?.file || null);
                              setBanner2(app.banners[1]?.file || null);
                              setBanner3(app.banners[2]?.file || null);
                              setLinkBanner1(app.banners[0]?.link || "");
                              setLinkBanner2(app.banners[1]?.link || "");
                              setLinkBanner3(app.banners[2]?.link || "");
                              setLogoFile(app.logoFile || null);
                              setTipoLiberacao(app.tipoLiberacao || "");
                              setDiasAposCompra(app.diasAposCompra || "");
                              setTipoOferta(app.tipoOferta || "");
                              setUrlPaginaVendas(app.urlPaginaVendas || "");
                              setIdProduto(app.idProduto || "");
                              setIdsProdutos(app.idsProdutos || []);
                              setAppEditandoId(app.id);
                              setSelectedMenu('meusapps');
                              setSelectedSub('+ Criar Novo App');
                              setEtapaFormulario(1);
                              setLogoProdutoFile(app.logoProdutoFile || null);
                              setTituloConteudo(app.tituloConteudo || "");
                              setDescricaoConteudo(app.descricaoConteudo || "");
                              setTipoConteudo(app.tipoConteudo || "");
                              setAnexoConteudo(app.anexoConteudo || null);
                              // Carregar a cor personalizada do cabeçalho
                              setHeaderColor(app.headerColor || '#1e40af');
                            }}
                            className="group relative p-3 rounded-xl bg-gray-50 hover:bg-gray-100 transition-all duration-200 border border-gray-200 hover:border-gray-300"
                          >
                            <div className="flex flex-col items-center gap-1">
                              <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center group-hover:bg-blue-100 transition-colors">
                                <svg width="14" height="14" fill="none" viewBox="0 0 24 24" className="text-blue-600">
                                  <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" stroke="currentColor" strokeWidth="2"/>
                                  <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" stroke="currentColor" strokeWidth="2"/>
                                </svg>
                              </div>
                              <span className="text-xs font-medium text-gray-700">Editar</span>
                            </div>
                          </button>
                          
                          <button className="group relative p-3 rounded-xl bg-gray-50 hover:bg-gray-100 transition-all duration-200 border border-gray-200 hover:border-gray-300">
                            <div className="flex flex-col items-center gap-1">
                              <div className="w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center group-hover:bg-emerald-100 transition-colors">
                                <svg width="14" height="14" fill="none" viewBox="0 0 24 24" className="text-emerald-600">
                                  <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" stroke="currentColor" strokeWidth="2"/>
                                </svg>
                              </div>
                              <span className="text-xs font-medium text-gray-700">Feed</span>
                            </div>
                          </button>
                          
                          <button className="group relative p-3 rounded-xl bg-gray-50 hover:bg-gray-100 transition-all duration-200 border border-gray-200 hover:border-gray-300">
                            <div className="flex flex-col items-center gap-1">
                              <div className="w-8 h-8 rounded-lg bg-amber-50 flex items-center justify-center group-hover:bg-amber-100 transition-colors">
                                <svg width="14" height="14" fill="none" viewBox="0 0 24 24" className="text-amber-600">
                                  <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" stroke="currentColor" strokeWidth="2"/>
                                  <circle cx="9" cy="7" r="4" stroke="currentColor" strokeWidth="2"/>
                                  <path d="M23 21v-2a4 4 0 01-3-3.87" stroke="currentColor" strokeWidth="2"/>
                                  <path d="M16 3.13a4 4 0 010 7.75" stroke="currentColor" strokeWidth="2"/>
                                </svg>
                              </div>
                              <span className="text-xs font-medium text-gray-700">Comunidade</span>
                            </div>
                          </button>
                          <button className="group relative p-3 rounded-xl bg-gray-50 hover:bg-gray-100 transition-all duration-200 border border-gray-200 hover:border-gray-300">
                            <div className="flex flex-col items-center gap-1">
                              <div className="w-8 h-8 rounded-lg bg-violet-50 flex items-center justify-center group-hover:bg-violet-100 transition-colors">
                                <svg width="14" height="14" fill="none" viewBox="0 0 24 24" className="text-violet-600">
                                  <path d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" stroke="currentColor" strokeWidth="2"/>
                                </svg>
                              </div>
                              <span className="text-xs font-medium text-gray-700">Notificações</span>
                            </div>
                          </button>
                        </div>
                        {/* Botão de apagar separado e destacado */}
                        <div className="mt-4 pt-4 border-t border-gray-200">
                          <button
                            onClick={() => {
                              if (confirm(`Tem certeza que deseja excluir o app "${app.nome}"?`)) {
                                const novosApps = appsCriados.filter(a => a.id !== app.id);
                                setAppsCriados(novosApps);
                                // Atualizar o localStorage
                                localStorage.setItem('appmax_apps', JSON.stringify(novosApps));
                              }
                            }}
                            className="w-full p-3 rounded-xl bg-red-50 hover:bg-red-100 transition-all duration-200 border border-red-200 hover:border-red-300 group"
                          >
                            <div className="flex items-center justify-center gap-2">
                              <div className="w-6 h-6 rounded-lg bg-red-100 flex items-center justify-center group-hover:bg-red-200 transition-colors">
                                <svg width="12" height="12" fill="none" viewBox="0 0 24 24" className="text-red-600">
                                  <path d="M3 6h18M8 6V4a2 2 0 012-2h4a2 2 0 012 2v2M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                </svg>
                              </div>
                              <span className="text-sm font-medium text-red-700">Apagar App</span>
                            </div>
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </main>
        )}
        {selectedMenu === "academy" && selectedSub === "Video Aulas" && (
          <main className="flex-1 flex flex-col py-12 px-4 relative transition-all duration-300">
            <div className="max-w-6xl mx-auto w-full">
              <div className="mb-8">
                <h1 className="text-3xl font-bold text-purple-500 mb-2">Video Aulas</h1>
                <p className="text-gray-300">Aprenda a usar o MaxApp com nossos tutoriais em vídeo</p>
              </div>
              
              {/* Tabs de Categorias */}
              <div className="flex gap-4 mb-8">
                <button
                  onClick={() => setCategoriaVideo("introducao")}
                  className={`px-6 py-3 font-semibold text-base transition-all rounded-lg ${
                    categoriaVideo === "introducao"
                      ? "bg-gradient-to-r from-purple-600 to-purple-700 text-white shadow-lg shadow-purple-500/30"
                      : "text-gray-400 hover:text-gray-300 hover:bg-gray-800/50"
                  }`}
                >
                  Introdução ao MaxApp
                </button>
                {usuarioLogado?.plano === "97.00" ? (
                  <button
                    onClick={() => setCategoriaVideo("avancadas")}
                    className={`px-6 py-3 font-semibold text-base transition-all rounded-lg ${
                      categoriaVideo === "avancadas"
                        ? "bg-gradient-to-r from-purple-600 to-purple-700 text-white shadow-lg shadow-purple-500/30"
                        : "text-gray-400 hover:text-gray-300 hover:bg-gray-800/50"
                    }`}
                  >
                    Estratégias Avançadas
                  </button>
                ) : (
                  <div className="relative group">
                    <button
                      disabled
                      className="px-6 py-3 font-semibold text-base transition-all rounded-lg text-gray-500 bg-gray-800/30 cursor-not-allowed opacity-60 relative"
                    >
                      Estratégias Avançadas
                      <span className="absolute -top-1 -right-1 bg-yellow-500 text-white text-xs font-bold px-1.5 py-0.5 rounded-full">🔒</span>
                    </button>
                    <div className="absolute top-full left-0 mt-2 bg-gray-800 border border-gray-700 rounded-lg p-3 text-sm text-white shadow-xl z-10 whitespace-nowrap opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition-opacity">
                      Disponível apenas no plano Premium (R$ 97,00)
                    </div>
                  </div>
                )}
              </div>
              
              {/* Conteúdo da Categoria: Introdução ao MaxApp */}
              {categoriaVideo === "introducao" && (
                <div>
                  <div className="mb-6">
                    <h2 className="text-xl font-semibold text-white mb-2">Aprenda os conceitos básicos da plataforma</h2>
                    <p className="text-gray-400">Comece sua jornada no MaxApp com estes tutoriais fundamentais</p>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <div 
                      onClick={() => setCategoriaModalAberta("introducao")}
                      className="bg-gradient-to-br from-[#181A2A] to-[#23244A] rounded-xl p-6 border border-[#2B254A] hover:border-purple-500/50 transition-all cursor-pointer"
                    >
                      <div className="aspect-video bg-gray-800 rounded-lg mb-4 flex items-center justify-center relative group">
                        <svg width="48" height="48" fill="none" viewBox="0 0 24 24" className="text-gray-600 group-hover:text-purple-500 transition-colors">
                          <path d="M8 5v14l11-7z" stroke="currentColor" strokeWidth="2" fill="currentColor"/>
                        </svg>
                        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-all rounded-lg"></div>
                      </div>
                      <h3 className="text-white font-semibold text-lg mb-2">Introdução ao MaxApp</h3>
                      <p className="text-gray-400 text-sm">Aprenda os conceitos básicos da plataforma</p>
                    </div>
                    
                  </div>
                </div>
              )}
              
              {/* Conteúdo da Categoria: Estratégias Avançadas */}
              {categoriaVideo === "avancadas" && usuarioLogado?.plano === "97.00" && (
                <div>
                  <div className="mb-6">
                    <h2 className="text-xl font-semibold text-white mb-2">Estratégias Avançadas</h2>
                    <p className="text-gray-400">Aprenda técnicas avançadas para maximizar seus resultados</p>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {usuarioLogado?.plano === "97.00" ? (
                      <div 
                        onClick={() => setCategoriaModalAberta("avancadas")}
                        className="bg-gradient-to-br from-[#181A2A] to-[#23244A] rounded-xl p-6 border border-[#2B254A] hover:border-purple-500/50 transition-all cursor-pointer"
                      >
                        <div className="aspect-video bg-gray-800 rounded-lg mb-4 flex items-center justify-center relative group">
                          <svg width="48" height="48" fill="none" viewBox="0 0 24 24" className="text-gray-600 group-hover:text-purple-500 transition-colors">
                            <path d="M8 5v14l11-7z" stroke="currentColor" strokeWidth="2" fill="currentColor"/>
                          </svg>
                          <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-all rounded-lg"></div>
                        </div>
                        <h3 className="text-white font-semibold text-lg mb-2">Estratégias Avançadas</h3>
                        <p className="text-gray-400 text-sm">Aprenda técnicas avançadas para criar infoprodutos e usar ferramentas de IA</p>
                      </div>
                    ) : (
                      <div className="bg-gradient-to-br from-[#181A2A] to-[#23244A] rounded-xl p-6 border border-[#2B254A] opacity-60 relative">
                        <div className="aspect-video bg-gray-800 rounded-lg mb-4 flex items-center justify-center relative">
                          <svg width="48" height="48" fill="none" viewBox="0 0 24 24" className="text-gray-600">
                            <path d="M8 5v14l11-7z" stroke="currentColor" strokeWidth="2" fill="currentColor"/>
                          </svg>
                          <div className="absolute inset-0 bg-black/40 rounded-lg flex items-center justify-center">
                            <span className="bg-yellow-500 text-white text-xs font-bold px-2 py-1 rounded-full">🔒</span>
                          </div>
                        </div>
                        <h3 className="text-gray-500 font-semibold text-lg mb-2">Estratégias Avançadas</h3>
                        <p className="text-gray-500 text-sm">Disponível apenas no plano Premium (R$ 97,00)</p>
                      </div>
                    )}
                  </div>
                </div>
              )}
              
            </div>
          </main>
        )}
        {/* Modal de Player de Vídeo */}
        {categoriaModalAberta && (categoriaModalAberta !== "avancadas" || usuarioLogado?.plano === "97.00") && (
          <div 
            className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4"
            onClick={() => {
              setCategoriaModalAberta(null)
              setVideoAtualAssistindo(null)
            }}
          >
            <div 
              className="bg-gradient-to-br from-[#181A2A] to-[#23244A] rounded-2xl border border-[#2B254A] max-w-6xl w-full max-h-[90vh] overflow-hidden flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header do Modal */}
              <div className="flex items-center justify-between p-6 border-b border-[#2B254A]">
                <div>
                  <h2 className="text-2xl font-bold text-white mb-1">
                    {categoriaModalAberta === "introducao" 
                      ? "Introdução ao MaxApp" 
                      : "Estratégias Avançadas"}
                  </h2>
                  <p className="text-gray-400 text-sm">
                    {categoriaModalAberta === "introducao" 
                      ? "Aprenda os conceitos básicos da plataforma" 
                      : "Aprenda técnicas avançadas para maximizar seus resultados"}
                  </p>
                </div>
                <button
                  onClick={() => {
                    setCategoriaModalAberta(null)
                    setVideoAtualAssistindo(null)
                  }}
                  className="p-2 text-gray-400 hover:text-white hover:bg-[#2B254A] rounded-lg transition-all"
                >
                  <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
                    <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
              </div>
              {/* Conteúdo do Modal */}
              <div className="flex-1 overflow-y-auto p-6">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  {/* Player de Vídeo */}
                  <div className="lg:col-span-2">
                    {videoAtualAssistindo ? (
                      <>
                        <div className="aspect-video bg-gray-900 rounded-lg mb-4 flex items-center justify-center relative">
                          {videoAtualAssistindo.url ? (
                            <iframe
                              src={videoAtualAssistindo.url}
                              className="w-full h-full rounded-lg"
                              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                              allowFullScreen
                            ></iframe>
                          ) : (
                            <div className="text-center">
                              <svg width="64" height="64" fill="none" viewBox="0 0 24 24" className="text-gray-600 mx-auto mb-4">
                                <path d="M8 5v14l11-7z" stroke="currentColor" strokeWidth="2" fill="currentColor"/>
                              </svg>
                              <p className="text-gray-400 text-sm">URL do vídeo não configurada</p>
                              <p className="text-gray-500 text-xs mt-2">Configure a URL do vídeo para reproduzir</p>
                            </div>
                          )}
                        </div>
                        <div className="bg-[#23244A] rounded-lg p-4 border border-[#2B254A]">
                          <h3 className="text-white font-semibold text-lg mb-2">{videoAtualAssistindo.titulo}</h3>
                          <p className="text-gray-400 text-sm">{videoAtualAssistindo.descricao}</p>
                        </div>
                      </>
                    ) : (
                      <div className="aspect-video bg-gray-900 rounded-lg flex items-center justify-center">
                        <div className="text-center">
                          <svg width="64" height="64" fill="none" viewBox="0 0 24 24" className="text-gray-600 mx-auto mb-4">
                            <path d="M8 5v14l11-7z" stroke="currentColor" strokeWidth="2" fill="currentColor"/>
                          </svg>
                          <p className="text-gray-400 text-sm">Selecione um vídeo para assistir</p>
                        </div>
                      </div>
                    )}
                  </div>
                  
                  {/* Lista de Vídeos */}
                  <div className="lg:col-span-1">
                    <div className="bg-[#23244A] rounded-lg p-4 border border-[#2B254A]">
                      <h3 className="text-white font-semibold text-lg mb-4">Vídeos</h3>
                      <div className="space-y-2 max-h-[500px] overflow-y-auto">
                        {videosPorCategoria[categoriaModalAberta].map((video: any, index) => (
                          <div key={index}>
                            {video.isSubmenu ? (
                              <>
                                <button
                                  onClick={() => setItemExpandido(itemExpandido === video.titulo ? null : video.titulo)}
                                  className={`w-full text-left p-3 rounded-lg transition-all ${
                                    itemExpandido === video.titulo
                                      ? "bg-gradient-to-r from-purple-600/20 to-purple-700/20 border border-purple-500/50"
                                      : "bg-[#181A2A] border border-[#2B254A] hover:border-purple-500/30 hover:bg-[#1f2133]"
                                  }`}
                                >
                                  <div className="flex items-center gap-3">
                                    <div className="flex-shrink-0 w-8 h-8 rounded flex items-center justify-center bg-gray-700">
                                      <svg 
                                        width="16" 
                                        height="16" 
                                        fill="none" 
                                        viewBox="0 0 24 24" 
                                        className={`text-white transition-transform ${itemExpandido === video.titulo ? 'rotate-90' : ''}`}
                                      >
                                        <path d="M9 18l6-6-6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                      </svg>
                                    </div>
                                    <div className="flex-1 min-w-0">
                                      <p className={`text-sm font-medium ${
                                        itemExpandido === video.titulo
                                          ? "text-white"
                                          : "text-gray-300"
                                      }`}>
                                        {video.titulo}
                                      </p>
                                    </div>
                                  </div>
                                </button>
                                {itemExpandido === video.titulo && video.subVideos && (
                                  <div className="ml-4 mt-2 space-y-1 border-l-2 border-purple-500/30 pl-2">
                                    {video.subVideos.map((subVideo: any, subIndex: number) => (
                                      <button
                                        key={subIndex}
                                        onClick={() => setVideoAtualAssistindo(subVideo)}
                                        className={`w-full text-left p-2 rounded-lg transition-all ${
                                          videoAtualAssistindo?.titulo === subVideo.titulo
                                            ? "bg-gradient-to-r from-purple-600/20 to-purple-700/20 border border-purple-500/50"
                                            : "bg-[#181A2A] border border-[#2B254A] hover:border-purple-500/30 hover:bg-[#1f2133]"
                                        }`}
                                      >
                                        <div className="flex items-start gap-2">
                                          <div className={`flex-shrink-0 w-6 h-6 rounded flex items-center justify-center ${
                                            videoAtualAssistindo?.titulo === subVideo.titulo
                                              ? "bg-purple-600"
                                              : "bg-gray-700"
                                          }`}>
                                            <svg width="12" height="12" fill="none" viewBox="0 0 24 24" className="text-white">
                                              <path d="M8 5v14l11-7z" stroke="currentColor" strokeWidth="2" fill="currentColor"/>
                                            </svg>
                                          </div>
                                          <div className="flex-1 min-w-0">
                                            <p className={`text-xs font-medium ${
                                              videoAtualAssistindo?.titulo === subVideo.titulo
                                                ? "text-white"
                                                : "text-gray-300"
                                            }`}>
                                              {subVideo.titulo}
                                            </p>
                                          </div>
                                        </div>
                                      </button>
                                    ))}
                                  </div>
                                )}
                              </>
                            ) : (
                              <button
                                onClick={() => setVideoAtualAssistindo(video)}
                                className={`w-full text-left p-3 rounded-lg transition-all ${
                                  videoAtualAssistindo?.titulo === video.titulo
                                    ? "bg-gradient-to-r from-purple-600/20 to-purple-700/20 border border-purple-500/50"
                                    : "bg-[#181A2A] border border-[#2B254A] hover:border-purple-500/30 hover:bg-[#1f2133]"
                                }`}
                              >
                                <div className="flex items-start gap-3">
                                  <div className={`flex-shrink-0 w-8 h-8 rounded flex items-center justify-center ${
                                    videoAtualAssistindo?.titulo === video.titulo
                                      ? "bg-purple-600"
                                      : "bg-gray-700"
                                  }`}>
                                    <svg width="16" height="16" fill="none" viewBox="0 0 24 24" className="text-white">
                                      <path d="M8 5v14l11-7z" stroke="currentColor" strokeWidth="2" fill="currentColor"/>
                                    </svg>
                                  </div>
                                  <div className="flex-1 min-w-0">
                                    <p className={`text-sm font-medium ${
                                      videoAtualAssistindo?.titulo === video.titulo
                                        ? "text-white"
                                        : "text-gray-300"
                                    }`}>
                                      {video.titulo}
                                    </p>
                                  </div>
                                </div>
                              </button>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
        {selectedMenu === "perfil" && (
          <main className="flex-1 flex flex-col items-center justify-center py-12 px-4 relative transition-all duration-300 gap-4">
            <section className="w-full max-w-md bg-white rounded-2xl shadow-xl border border-gray-200 p-8 flex flex-col gap-6 animate-fade-in overflow-y-auto" style={{ maxHeight: '700px' }}>
              <h2 className="text-2xl font-bold mb-4 text-gray-900">Configuração de Perfil</h2>
              <form className="flex flex-col gap-6" onSubmit={e => { 
                e.preventDefault(); 
                // Salvar dados do perfil
                localStorage.setItem('appmax_support_email', supportEmail);
                if (fotoPerfil) {
                  localStorage.setItem('appmax_foto_perfil', fotoPerfil);
                }
                
                // Atualizar nome do usuário logado se foi alterado
                if (usuarioLogado) {
                  // Usar o valor atual do estado (que pode ter sido editado)
                  const nomeAtualizado = usuarioLogado.nome || dadosGerais.nome;
                  const emailAtualizado = usuarioLogado.email || supportEmail;
                  const telefoneAtualizado = usuarioLogado.telefone || '';
                  const emailOriginal = usuarioLogado.email; // Guardar email original para busca
                  
                  const planoAtualizado = usuarioLogado.plano || '';
                  const usuarioAtualizado: {nome: string, email: string, telefone?: string, plano?: string} = {
                    nome: nomeAtualizado,
                    email: emailAtualizado
                  };
                  if (telefoneAtualizado) {
                    usuarioAtualizado.telefone = telefoneAtualizado;
                  }
                  if (planoAtualizado) {
                    usuarioAtualizado.plano = planoAtualizado;
                  }
                  localStorage.setItem('appmax_usuario_logado', JSON.stringify(usuarioAtualizado));
                  setUsuarioLogado(usuarioAtualizado);
                  
                  // Atualizar também na lista de usuários se existir (usar email original para busca)
                  const usuariosSalvos = localStorage.getItem('appmax_usuarios');
                  if (usuariosSalvos && emailOriginal) {
                    try {
                      const usuarios = JSON.parse(usuariosSalvos);
                      const usuarioIndex = usuarios.findIndex((u: any) => u.email === emailOriginal);
                      if (usuarioIndex !== -1) {
                        usuarios[usuarioIndex].nome = nomeAtualizado;
                        usuarios[usuarioIndex].email = emailAtualizado;
                        if (telefoneAtualizado) {
                          usuarios[usuarioIndex].telefone = telefoneAtualizado;
                        }
                        if (planoAtualizado) {
                          usuarios[usuarioIndex].plano = planoAtualizado;
                        }
                        // Atualizar senha se foi fornecida
                        if (novaSenhaPerfil.trim()) {
                          usuarios[usuarioIndex].senha = novaSenhaPerfil;
                        }
                        localStorage.setItem('appmax_usuarios', JSON.stringify(usuarios));
                      }
                    } catch (error) {
                      console.error('Erro ao atualizar lista de usuários:', error);
                    }
                  }
                  
                  // Limpar campo de nova senha após salvar
                  setNovaSenhaPerfil("");
                }
                
                alert('Perfil atualizado com sucesso!'); 
              }}>
                {/* Foto de Perfil */}
                <div className="flex flex-col items-center gap-4">
                  <div className="relative">
                    {fotoPerfil ? (
                      <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-indigo-600 shadow-lg">
                        <img 
                          src={fotoPerfil} 
                          alt="Foto de perfil" 
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ) : (
                      <div className="w-24 h-24 rounded-full flex items-center justify-center text-white font-bold text-3xl shadow-lg border-4 border-indigo-600" style={{ background: '#6c3ace' }}>
                        {dadosGerais.nome ? dadosGerais.nome.charAt(0).toUpperCase() : 'D'}
                      </div>
                    )}
                    <label 
                      htmlFor="foto-perfil-input"
                      className="absolute bottom-0 right-0 w-8 h-8 rounded-full bg-indigo-600 text-white flex items-center justify-center cursor-pointer hover:bg-indigo-700 transition-all shadow-lg border-2 border-white"
                      title="Alterar foto de perfil"
                    >
                      <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                        <path d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"/>
                      </svg>
                    </label>
                    <input
                      id="foto-perfil-input"
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          // Validar tamanho (máximo 2MB)
                          if (file.size > 2 * 1024 * 1024) {
                            alert('A imagem deve ter no máximo 2MB');
                            return;
                          }
                          // Validar tipo
                          if (!file.type.startsWith('image/')) {
                            alert('Por favor, selecione uma imagem válida');
                            return;
                          }
                          setFotoPerfilFile(file);
                          const reader = new FileReader();
                          reader.onloadend = () => {
                            setFotoPerfil(reader.result as string);
                          };
                          reader.readAsDataURL(file);
                        }
                      }}
                    />
                  </div>
                  <p className="text-sm text-gray-500 text-center">Clique no ícone para alterar sua foto de perfil</p>
                </div>
                
                <label className="flex flex-col gap-1 text-gray-900 font-semibold text-sm">
                  Nome
                  <input
                    type="text"
                    className="rounded-lg px-4 py-2 border border-gray-200 bg-gray-100 text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-600 text-base"
                    value={usuarioLogado?.nome || dadosGerais.nome || ''}
                    onChange={e => {
                      const novoNome = e.target.value;
                      setDadosGerais({ ...dadosGerais, nome: novoNome });
                      // Atualizar também no estado do usuário logado
                      if (usuarioLogado) {
                        setUsuarioLogado({ ...usuarioLogado, nome: novoNome });
                      }
                    }}
                    placeholder="Seu nome"
                  />
                </label>
                <label className="flex flex-col gap-1 text-gray-900 font-semibold text-sm">
                  E-mail
                  <input
                    type="email"
                    className="rounded-lg px-4 py-2 border border-gray-200 bg-gray-100 text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-600 text-base"
                    value={usuarioLogado?.email || supportEmail}
                    onChange={e => {
                      const novoEmail = e.target.value;
                      setSupportEmail(novoEmail);
                      // Atualizar também no estado do usuário logado
                      if (usuarioLogado) {
                        setUsuarioLogado({ ...usuarioLogado, email: novoEmail });
                      }
                    }}
                    placeholder="Seu e-mail"
                  />
                </label>
                <label className="flex flex-col gap-1 text-gray-900 font-semibold text-sm">
                  Celular
                  <input
                    type="tel"
                    className="rounded-lg px-4 py-2 border border-gray-200 bg-gray-100 text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-600 text-base"
                    value={usuarioLogado?.telefone || ''}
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
                        // Atualizar também no estado do usuário logado
                        if (usuarioLogado) {
                          setUsuarioLogado({ ...usuarioLogado, telefone: value });
                        }
                      }
                    }}
                    placeholder="(XX) XXXXX-XXXX"
                  />
                </label>
                <label className="flex flex-col gap-1 text-gray-900 font-semibold text-sm">
                  Plano de Assinatura
                  <select
                    className="rounded-lg px-4 py-2 border border-gray-200 bg-gray-100 text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-600 text-base"
                    value={usuarioLogado?.plano || ''}
                    onChange={e => {
                      const novoPlano = e.target.value;
                      if (usuarioLogado) {
                        setUsuarioLogado({ ...usuarioLogado, plano: novoPlano });
                      }
                    }}
                  >
                    <option value="">Selecione um plano</option>
                    <option value="49.90">Popular - R$ 49,90</option>
                    <option value="97.00">Premium - R$ 97,00</option>
                  </select>
                  <p className="text-xs text-gray-500 mt-1">
                    {usuarioLogado?.plano === "49.90" && "Acesso às video aulas de Introdução ao MaxApp"}
                    {usuarioLogado?.plano === "97.00" && "Acesso completo a todas as video aulas"}
                    {!usuarioLogado?.plano && "Selecione um plano para ter acesso às video aulas"}
                  </p>
                </label>
                <label className="flex flex-col gap-1 text-gray-900 font-semibold text-sm">
                  Nova senha
                  <div className="relative">
                    <input
                      type={showNovaSenhaPerfil ? "text" : "password"}
                      className="w-full rounded-lg px-4 py-2 pr-12 border border-gray-200 bg-gray-100 text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-600 text-base"
                      placeholder="Nova senha (deixe em branco para não alterar)"
                      value={novaSenhaPerfil}
                      onChange={e => setNovaSenhaPerfil(e.target.value)}
                    />
                    <button
                      type="button"
                      onClick={() => setShowNovaSenhaPerfil(!showNovaSenhaPerfil)}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-indigo-600 transition-colors"
                    >
                      {showNovaSenhaPerfil ? (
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
                </label>
                <button type="submit" className="w-full py-3 rounded-lg bg-indigo-600 text-white font-bold shadow hover:bg-indigo-700 transition-all">Salvar alterações</button>
              </form>
            </section>
          </main>
        )}
        {/* Central de Ajuda */}
        {selectedMenu === "suporte" && selectedSub === "Central de Ajuda" && (
          <main className="flex-1 flex flex-col py-12 px-4 relative transition-all duration-300">
            <div className="max-w-7xl mx-auto w-full">
              <div className="mb-8">
                <h1 className="text-3xl font-bold text-white mb-2">Central de Ajuda</h1>
                <p className="text-gray-300">Encontre respostas para suas dúvidas e aprenda a usar o MaxApp</p>
              </div>

              {/* Barra de Busca */}
              <div className="mb-8">
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Buscar artigos..."
                    value={suporteBusca}
                    onChange={(e) => setSuporteBusca(e.target.value)}
                    className="w-full px-4 py-3 pl-12 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
                  />
                  <svg
                    width="20"
                    height="20"
                    fill="none"
                    viewBox="0 0 24 24"
                    className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400"
                  >
                    <circle cx="11" cy="11" r="8" stroke="currentColor" strokeWidth="2"/>
                    <path d="m21 21-4.35-4.35" stroke="currentColor" strokeWidth="2"/>
                  </svg>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                {/* Sidebar de Categorias */}
                <div className="lg:col-span-1">
                  <div className="bg-gray-800/50 rounded-lg p-4 sticky top-4">
                    <h2 className="text-lg font-semibold text-white mb-4">Categorias</h2>
                    <div className="space-y-2">
                      {SUPORTE_CATEGORIAS.map((categoria) => (
                        <button
                          key={categoria.key}
                          onClick={() => setSuporteCategoriaAtiva(categoria.key)}
                          className={`w-full text-left px-4 py-3 rounded-lg transition-all ${
                            suporteCategoriaAtiva === categoria.key
                              ? "bg-purple-600 text-white"
                              : "bg-gray-700/50 text-gray-300 hover:bg-gray-700"
                          }`}
                        >
                          <div className="font-medium">{categoria.label}</div>
                          {categoria.destaque && (
                            <div className="text-xs mt-1 opacity-75">{categoria.destaque}</div>
                          )}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Lista de Artigos */}
                <div className="lg:col-span-2">
                  {artigosFiltrados.length === 0 ? (
                    <div className="text-center py-12">
                      <svg
                        width="64"
                        height="64"
                        fill="none"
                        viewBox="0 0 24 24"
                        className="mx-auto mb-4 text-gray-400"
                      >
                        <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
                        <path d="M12 8v4M12 16h.01" stroke="currentColor" strokeWidth="2"/>
                      </svg>
                      <h3 className="text-xl font-semibold text-white mb-2">Nenhum artigo encontrado</h3>
                      <p className="text-gray-400">Tente buscar com outros termos ou selecione outra categoria</p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {artigosFiltrados.map((artigo) => (
                        <div
                          key={artigo.id}
                          onClick={() => setArtigoSelecionado(artigo)}
                          className={`bg-gray-800/50 rounded-lg p-6 cursor-pointer transition-all border ${
                            artigoSelecionado?.id === artigo.id
                              ? "border-purple-500 bg-gray-800"
                              : "border-gray-700 hover:border-gray-600"
                          }`}
                        >
                          <div className="flex items-start justify-between mb-2">
                            <h3 className="text-lg font-semibold text-white">{artigo.titulo}</h3>
                            {artigo.tempoLeitura && (
                              <span className="text-xs text-gray-400 whitespace-nowrap ml-2">
                                {artigo.tempoLeitura}
                              </span>
                            )}
                          </div>
                          <p className="text-gray-400 text-sm mb-3">{artigo.resumo}</p>
                          {artigo.tags && artigo.tags.length > 0 && (
                            <div className="flex flex-wrap gap-2">
                              {artigo.tags.map((tag) => (
                                <span
                                  key={tag}
                                  className="px-2 py-1 bg-gray-700 text-gray-300 text-xs rounded"
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Detalhes do Artigo */}
                <div className="lg:col-span-1">
                  {artigoSelecionado ? (
                    <div className="bg-gray-800/50 rounded-lg p-6 sticky top-4">
                      <h3 className="text-xl font-bold text-white mb-4">{artigoSelecionado.titulo}</h3>
                      <p className="text-gray-300 mb-6">{artigoSelecionado.resumo}</p>

                      <div className="space-y-4">
                        <div>
                          <h4 className="text-sm font-semibold text-white mb-2">Passo a passo:</h4>
                          <ol className="list-decimal list-inside space-y-2 text-gray-300 text-sm">
                            {artigoSelecionado.passos.map((passo, index) => (
                              <li key={index}>{passo}</li>
                            ))}
                          </ol>
                        </div>

                        {artigoSelecionado.recursos && artigoSelecionado.recursos.length > 0 && (
                          <div>
                            <h4 className="text-sm font-semibold text-white mb-2">Recursos adicionais:</h4>
                            <ul className="space-y-2">
                              {artigoSelecionado.recursos.map((recurso, index) => (
                                <li key={index}>
                                  <a
                                    href={recurso.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-purple-400 hover:text-purple-300 text-sm underline"
                                  >
                                    {recurso.titulo}
                                  </a>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    </div>
                  ) : (
                    <div className="bg-gray-800/50 rounded-lg p-6 text-center text-gray-400">
                      Selecione um artigo para ver os detalhes
                    </div>
                  )}
                </div>
              </div>

              {/* FAQ Section */}
              <div className="mt-12">
                <h2 className="text-2xl font-bold text-white mb-6">Perguntas Frequentes</h2>
                <div className="space-y-4">
                  {SUPORTE_FAQ.map((faq) => (
                    <div
                      key={faq.id}
                      className="bg-gray-800/50 rounded-lg p-6 border border-gray-700"
                    >
                      <button
                        onClick={() => setFaqAberta(faqAberta === faq.id ? null : faq.id)}
                        className="w-full flex items-center justify-between text-left"
                      >
                        <h3 className="text-lg font-semibold text-white pr-4">{faq.pergunta}</h3>
                        <svg
                          width="20"
                          height="20"
                          fill="none"
                          viewBox="0 0 24 24"
                          className={`text-gray-400 transition-transform ${
                            faqAberta === faq.id ? "rotate-180" : ""
                          }`}
                        >
                          <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2"/>
                        </svg>
                      </button>
                      {faqAberta === faq.id && (
                        <p className="mt-4 text-gray-300">{faq.resposta}</p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </main>
        )}
        {/* Contato */}
        {selectedMenu === "suporte" && selectedSub === "Contato" && (
          <main className="flex-1 flex flex-col py-12 px-4 relative transition-all duration-300">
            <div className="max-w-4xl mx-auto w-full">
              <div className="mb-8">
                <h1 className="text-3xl font-bold text-white mb-2">Entre em Contato</h1>
                <p className="text-gray-300">Envie sua mensagem e nossa equipe responderá o mais breve possível</p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Formulário de Contato */}
                <div className="lg:col-span-2">
                  <div className="bg-gray-800/50 rounded-lg p-6 border border-gray-700">
                    {contatoSucesso ? (
                      <div className="text-center py-8">
                        <div className="w-16 h-16 mx-auto mb-4 bg-green-500/20 rounded-full flex items-center justify-center">
                          <svg width="32" height="32" fill="none" viewBox="0 0 24 24" className="text-green-400">
                            <path d="M20 6L9 17l-5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                          </svg>
                        </div>
                        <h3 className="text-xl font-semibold text-white mb-2">Mensagem enviada com sucesso!</h3>
                        <p className="text-gray-400 mb-6">{contatoSucesso}</p>
                        <button
                          onClick={() => {
                            setContatoSucesso(null);
                            setContatoForm({
                              nome: "",
                              email: "",
                              assunto: "",
                              mensagem: "",
                              preferencia: "email",
                              telefone: ""
                            });
                          }}
                          className="px-6 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors"
                        >
                          Enviar nova mensagem
                        </button>
                      </div>
                    ) : (
                      <form
                        onSubmit={(e) => {
                          e.preventDefault();
                          setContatoErro(null);

                          if (!contatoForm.nome || !contatoForm.email || !contatoForm.assunto || !contatoForm.mensagem) {
                            setContatoErro("Por favor, preencha todos os campos obrigatórios");
                            return;
                          }

                          if (contatoForm.preferencia === "whatsapp" && !contatoForm.telefone) {
                            setContatoErro("Por favor, informe seu telefone para contato via WhatsApp");
                            return;
                          }

                          const novoContato: RegistroContato = {
                            id: Date.now().toString(),
                            ...contatoForm,
                            status: "Recebido",
                            data: new Date().toISOString()
                          };

                          const novosContatos = [...contatosSuporte, novoContato];
                          setContatosSuporte(novosContatos);
                          localStorage.setItem("appmax_support_contacts", JSON.stringify(novosContatos));

                          setContatoSucesso("Recebemos sua mensagem! Responderemos em até 1 dia útil.");
                          setContatoForm({
                            nome: "",
                            email: "",
                            assunto: "",
                            mensagem: "",
                            preferencia: "email",
                            telefone: ""
                          });
                        }}
                        className="space-y-4"
                      >
                        {contatoErro && (
                          <div className="bg-red-500/20 border border-red-500 text-red-300 px-4 py-3 rounded-lg text-sm">
                            {contatoErro}
                          </div>
                        )}

                        <div>
                          <label className="block text-sm font-medium text-gray-300 mb-2">
                            Nome completo *
                          </label>
                          <input
                            type="text"
                            value={contatoForm.nome}
                            onChange={(e) => setContatoForm({ ...contatoForm, nome: e.target.value })}
                            className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
                            placeholder="Seu nome"
                            required
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-300 mb-2">
                            E-mail *
                          </label>
                          <input
                            type="email"
                            value={contatoForm.email}
                            onChange={(e) => setContatoForm({ ...contatoForm, email: e.target.value })}
                            className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
                            placeholder="seu@email.com"
                            required
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-300 mb-2">
                            Assunto *
                          </label>
                          <input
                            type="text"
                            value={contatoForm.assunto}
                            onChange={(e) => setContatoForm({ ...contatoForm, assunto: e.target.value })}
                            className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
                            placeholder="Qual é o assunto da sua mensagem?"
                            required
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-300 mb-2">
                            Preferência de contato
                          </label>
                          <div className="flex gap-4">
                            <label className="flex items-center">
                              <input
                                type="radio"
                                value="email"
                                checked={contatoForm.preferencia === "email"}
                                onChange={(e) => setContatoForm({ ...contatoForm, preferencia: e.target.value as "email" | "whatsapp" })}
                                className="mr-2"
                              />
                              <span className="text-gray-300">E-mail</span>
                            </label>
                            <label className="flex items-center">
                              <input
                                type="radio"
                                value="whatsapp"
                                checked={contatoForm.preferencia === "whatsapp"}
                                onChange={(e) => setContatoForm({ ...contatoForm, preferencia: e.target.value as "email" | "whatsapp" })}
                                className="mr-2"
                              />
                              <span className="text-gray-300">WhatsApp</span>
                            </label>
                          </div>
                        </div>

                        {contatoForm.preferencia === "whatsapp" && (
                          <div>
                            <label className="block text-sm font-medium text-gray-300 mb-2">
                              Telefone *
                            </label>
                            <input
                              type="tel"
                              value={contatoForm.telefone}
                              onChange={(e) => {
                                let value = e.target.value.replace(/\D/g, "");
                                if (value.length <= 11) {
                                  if (value.length > 10) {
                                    value = value.replace(/^(\d{2})(\d{5})(\d{4})/, "($1) $2-$3");
                                  } else if (value.length > 6) {
                                    value = value.replace(/^(\d{2})(\d{4})(\d{0,4})/, "($1) $2-$3");
                                  } else if (value.length > 2) {
                                    value = value.replace(/^(\d{2})(\d{0,5})/, "($1) $2");
                                  } else if (value.length > 0) {
                                    value = value.replace(/^(\d*)/, "($1");
                                  }
                                  setContatoForm({ ...contatoForm, telefone: value });
                                }
                              }}
                              className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
                              placeholder="(XX) XXXXX-XXXX"
                              required
                            />
                          </div>
                        )}

                        <div>
                          <label className="block text-sm font-medium text-gray-300 mb-2">
                            Mensagem *
                          </label>
                          <textarea
                            value={contatoForm.mensagem}
                            onChange={(e) => setContatoForm({ ...contatoForm, mensagem: e.target.value })}
                            rows={6}
                            className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none"
                            placeholder="Descreva sua dúvida ou solicitação..."
                            required
                          />
                        </div>

                        <button
                          type="submit"
                          className="w-full py-3 bg-purple-600 hover:bg-purple-700 text-white font-semibold rounded-lg transition-colors"
                        >
                          Enviar mensagem
                        </button>
                      </form>
                    )}
                  </div>
                </div>

                {/* Histórico de Contatos */}
                <div className="lg:col-span-1">
                  <div className="bg-gray-800/50 rounded-lg p-6 border border-gray-700">
                    <h2 className="text-lg font-semibold text-white mb-4">Suas mensagens</h2>
                    {contatosOrdenados.length === 0 ? (
                      <p className="text-gray-400 text-sm">Você ainda não enviou nenhuma mensagem</p>
                    ) : (
                      <div className="space-y-3 max-h-[600px] overflow-y-auto">
                        {contatosOrdenados.map((contato) => (
                          <div
                            key={contato.id}
                            className="bg-gray-700/50 rounded-lg p-4 border border-gray-600"
                          >
                            <div className="flex items-start justify-between mb-2">
                              <h3 className="text-sm font-semibold text-white">{contato.assunto}</h3>
                              <span
                                className={`text-xs px-2 py-1 rounded ${
                                  contato.status === "Resolvido"
                                    ? "bg-green-500/20 text-green-400"
                                    : contato.status === "Respondido"
                                    ? "bg-blue-500/20 text-blue-400"
                                    : "bg-yellow-500/20 text-yellow-400"
                                }`}
                              >
                                {contato.status}
                              </span>
                            </div>
                            <p className="text-xs text-gray-400 mb-2 line-clamp-2">{contato.mensagem}</p>
                            <div className="flex items-center justify-between text-xs text-gray-500">
                              <span>{new Date(contato.data).toLocaleDateString("pt-BR")}</span>
                              <span className="capitalize">{contato.preferencia}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </main>
        )}
        {selectedMenu === 'gerenciarclientes' && selectedSub !== '+ Criar Novo App' && (
          <main className="flex-1 flex flex-col py-6 px-3 sm:px-4 lg:px-6 relative transition-all duration-300 min-w-0">
            <div className="w-full max-w-none">
              {appsCriados.length === 0 ? (
                <div className="text-center py-12">
                  <div className="w-24 h-24 mx-auto mb-6 bg-gray-700 rounded-full flex items-center justify-center">
                    <svg width="48" height="48" fill="none" viewBox="0 0 24 24" className="text-gray-400">
                      <rect x="3" y="7" width="18" height="13" rx="2" stroke="currentColor" strokeWidth="2"/>
                      <path d="M16 3v4M8 3v4" stroke="currentColor" strokeWidth="2"/>
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-2">Você ainda não possui um App</h3>
                  <p className="text-gray-400 mb-6">Crie seu primeiro app para começar a gerenciar clientes</p>
                  <button
                    onClick={() => { 
                      resetNovoApp();
                      setSelectedSub("+ Criar Novo App"); 
                      setEtapaFormulario(1); 
                    }}
                    className="px-6 py-3 rounded-xl font-bold bg-gradient-to-r from-purple-600 to-purple-700 text-white hover:from-purple-700 hover:to-purple-800 transition-all transform hover:scale-105"
                  >
                    + Criar Novo App
                  </button>
                </div>
              ) : (
                <>
                  {/* Header Objetivo e Simplificado */}
                  <div className="mb-6">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                      <div>
                        <h1 className="text-2xl font-bold text-white mb-1">
                          Gerenciar Clientes
                        </h1>
                        <p className="text-gray-400 text-sm">Gerencie todos os seus clientes</p>
                      </div>
                      
                      {/* Estatísticas Simples */}
                      <div className="flex items-center gap-6 text-sm">
                        {(() => {
                          // Usar clientes filtrados memoizados
                          return (
                            <>
                              <div className="text-center">
                                <div className="text-xl font-bold text-white">{clientesFiltrados.length}</div>
                                <div className="text-gray-400">Total</div>
                              </div>
                              <div className="w-px h-8 bg-gray-600"></div>
                              <div className="text-center">
                                <div className="text-xl font-bold text-green-400">
                                  {clientesFiltrados.length > 0 
                                    ? `${Math.round((clientesFiltrados.filter(c => c.ultimoAcesso !== null).length / clientesFiltrados.length) * 100)}%`
                                    : '0%'
                                  }
                                </div>
                                <div className="text-gray-400">Ativos</div>
                              </div>
                              <div className="w-px h-8 bg-gray-600"></div>
                              <div className="text-center">
                                <div className="text-xl font-bold text-blue-400">
                                  {clientesFiltrados.filter(c => c.statusEmail === 'Enviado').length}
                                </div>
                                <div className="text-gray-400">Emails</div>
                              </div>
                            </>
                          );
                        })()}
                      </div>
                    </div>
                  </div>
                  {/* Botões de Ação Simples */}
                  <div className="flex flex-col sm:flex-row justify-end gap-2 mb-6">
                    {clientesSelecionados.size > 0 && (
                      <button
                        onClick={() => {
                          if (confirm(`Tem certeza que deseja excluir ${clientesSelecionados.size} cliente(s) selecionado(s)?`)) {
                            setClientes(clientes.filter(cliente => !clientesSelecionados.has(cliente.id)));
                            setClientesSelecionados(new Set());
                          }
                        }}
                        className="flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-md transition-colors text-sm font-medium"
                      >
                        <svg width="14" height="14" fill="none" viewBox="0 0 24 24">
                          <path d="M3 6h18M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2M10 11v6M14 11v6" stroke="currentColor" strokeWidth="2"/>
                        </svg>
                        Excluir Selecionados ({clientesSelecionados.size})
                      </button>
                    )}
                    <button
                      onClick={() => setShowImportModal(true)}
                      className="flex items-center gap-2 px-3 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-md transition-colors text-sm"
                    >
                      <svg width="14" height="14" fill="none" viewBox="0 0 24 24">
                        <path d="M7 10l5-5 5 5M12 5v12" stroke="currentColor" strokeWidth="2"/>
                      </svg>
                      Importar
                    </button>
                    
                    <button
                      onClick={() => setShowExportModal(true)}
                      className="flex items-center gap-2 px-3 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-md transition-colors text-sm"
                    >
                      <svg width="14" height="14" fill="none" viewBox="0 0 24 24">
                        <path d="M7 14l5 5 5-5M12 19V5" stroke="currentColor" strokeWidth="2"/>
                      </svg>
                      Exportar
                    </button>
                    
                    <button
                      onClick={() => {
                        // Limpar todos os campos antes de abrir o modal
                        setNovoClienteNome('');
                        setNovoClienteEmail('');
                        setNovoClienteSenha('');
                        setNovoClienteTelefone('');
                        setNovoClienteAppsSelecionados([]);
                        setShowNovoClienteModal(true);
                      }}
                      className="flex items-center gap-2 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-md transition-colors text-sm font-medium"
                    >
                      <svg width="14" height="14" fill="none" viewBox="0 0 24 24">
                        <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2"/>
                      </svg>
                      Novo Cliente
                    </button>
                  </div>
                  {/* Filtros Simples */}
                  <div className="bg-gray-800/50 rounded-lg p-4 mb-6">
                    <h3 className="text-lg font-semibold text-white mb-4">Filtros</h3>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">App</label>
                        <select 
                          value={filtroAppSelecionado}
                          onChange={(e) => setFiltroAppSelecionado(e.target.value)}
                          disabled={appsCriados.length === 0}
                          className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          <option value="">Todos os Apps</option>
                          {appsCriados.length > 0 && (
                            appsCriados.map((app) => (
                              <option key={app.id} value={app.id}>{app.nome}</option>
                            ))
                          )}
                        </select>
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">Buscar</label>
                        <div className="relative">
                          <svg className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24">
                            <path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" stroke="currentColor" strokeWidth="2"/>
                          </svg>
                          <input
                            type="text"
                            placeholder="Nome, email ou telefone"
                            value={filtroBusca}
                            onChange={handleFiltroBuscaChange}
                            onKeyDown={(e) => {
                              // Permitir Enter para buscar (já funciona em tempo real, mas garante que não submeta formulário)
                              if (e.key === 'Enter') {
                                e.preventDefault();
                                // A busca já funciona em tempo real, então apenas garante que não submeta nada
                              }
                            }}
                            className={`w-full pl-10 py-2 bg-gray-700 border border-gray-600 rounded-md text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm ${
                              filtroBusca.trim() ? 'pr-10' : 'pr-3'
                            }`}
                          />
                          {filtroBusca.trim() && (
                            <button
                              type="button"
                              onClick={() => setFiltroBusca('')}
                              className="absolute right-2 top-1/2 transform -translate-y-1/2 p-1 text-gray-400 hover:text-white transition-colors z-10"
                              title="Limpar busca"
                            >
                              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24">
                                <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="2"/>
                              </svg>
                            </button>
                          )}
                        </div>
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">Data de Cadastro</label>
                        <div className="relative">
                          <input
                            type="text"
                            placeholder="dd/mm/aaaa"
                            value={filtroDataCadastro}
                            onChange={(e) => {
                              // Permitir apenas números e barras, com formatação automática
                              let value = e.target.value.replace(/[^\d/]/g, '');
                              // Limitar tamanho
                              if (value.length > 10) value = value.slice(0, 10);
                              // Adicionar barras automaticamente
                              if (value.length > 2 && value[2] !== '/') {
                                value = value.slice(0, 2) + '/' + value.slice(2);
                              }
                              if (value.length > 5 && value[5] !== '/') {
                                value = value.slice(0, 5) + '/' + value.slice(5);
                              }
                              setFiltroDataCadastro(value);
                            }}
                            className="w-full px-3 py-2 pr-10 bg-gray-700 border border-gray-600 rounded-md text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm"
                          />
                          {/* Input de data HTML5 invisível posicionado sobre o botão */}
                          <input
                            id="data-cadastro-picker"
                            type="date"
                            className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 opacity-0 cursor-pointer z-30"
                            style={{ cursor: 'pointer' }}
                            onClick={async (e) => {
                              const dateInput = e.target as HTMLInputElement;
                              // Converter data atual do filtro para o formato do input (se houver)
                              if (filtroDataCadastro.trim()) {
                                const dataNormalizada = normalizarData(filtroDataCadastro);
                                if (dataNormalizada) {
                                  // Converter dd/mm/yyyy para yyyy-mm-dd
                                  const partes = dataNormalizada.split('/');
                                  if (partes.length === 3) {
                                    const [dia, mes, ano] = partes;
                                    dateInput.value = `${ano}-${mes}-${dia}`;
                                  }
                                }
                              }
                              
                              // Tentar usar showPicker se disponível (navegadores modernos)
                              try {
                                if (typeof (dateInput as any).showPicker === 'function') {
                                  await (dateInput as any).showPicker();
                                }
                              } catch (error) {
                                // Se showPicker falhar, o click normal do input já deve abrir o calendário
                              }
                            }}
                            onChange={(e) => {
                              if (e.target.value) {
                                // Converter yyyy-mm-dd para dd/mm/yyyy
                                const date = new Date(e.target.value + 'T00:00:00');
                                const day = String(date.getDate()).padStart(2, '0');
                                const month = String(date.getMonth() + 1).padStart(2, '0');
                                const year = date.getFullYear();
                                setFiltroDataCadastro(`${day}/${month}/${year}`);
                              }
                            }}
                          />
                          {/* Botão visual do calendário */}
                          <button
                            type="button"
                            onClick={async (e) => {
                              e.preventDefault();
                              e.stopPropagation();
                              const dateInput = document.getElementById('data-cadastro-picker') as HTMLInputElement;
                              if (dateInput) {
                                // Converter data atual do filtro para o formato do input (se houver)
                                if (filtroDataCadastro.trim()) {
                                  const dataNormalizada = normalizarData(filtroDataCadastro);
                                  if (dataNormalizada) {
                                    // Converter dd/mm/yyyy para yyyy-mm-dd
                                    const partes = dataNormalizada.split('/');
                                    if (partes.length === 3) {
                                      const [dia, mes, ano] = partes;
                                      dateInput.value = `${ano}-${mes}-${dia}`;
                                    }
                                  }
                                }
                                
                                // Tentar usar showPicker se disponível (navegadores modernos)
                                try {
                                  if (typeof (dateInput as any).showPicker === 'function') {
                                    await (dateInput as any).showPicker();
                                    } else {
                                    dateInput.focus();
                                      dateInput.click();
                                    }
                                } catch (error) {
                                  dateInput.focus();
                                  dateInput.click();
                                }
                              }
                            }}
                            className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 text-gray-400 hover:text-white hover:bg-gray-600 rounded transition-colors z-20"
                            title="Selecionar data"
                          >
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24">
                              <rect x="3" y="7" width="18" height="13" rx="2" stroke="currentColor" strokeWidth="2"/>
                              <path d="M16 3v4M8 3v4M9 10h6M9 14h6M9 18h6" stroke="currentColor" strokeWidth="2"/>
                            </svg>
                          </button>
                        </div>
                      </div>
                      
                      <div className="flex items-end">
                        <button 
                          onClick={() => {
                            setFiltroBusca('')
                            setFiltroDataCadastro('')
                            setFiltroNuncaAcessou(false)
                            setFiltroAppSelecionado('')
                          }}
                          className="w-full px-3 py-2 bg-gray-600 hover:bg-gray-500 text-white rounded-md transition-colors text-sm"
                        >
                          Limpar Filtros
                        </button>
                      </div>
                </div>
                
                <div className="flex items-center gap-3">
                  <input 
                    type="checkbox" 
                    id="neverAccessed" 
                    checked={filtroNuncaAcessou}
                    onChange={(e) => setFiltroNuncaAcessou(e.target.checked)}
                    className="w-4 h-4 text-purple-600 bg-gray-700 border-gray-600 rounded focus:ring-purple-500" 
                  />
                  <label htmlFor="neverAccessed" className="text-sm text-gray-300">
                    Mostrar apenas usuários que nunca acessaram o app
                  </label>
                </div>
              </div>
              {/* Tabela Simples */}
              <div className="bg-gray-800/50 rounded-lg overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[700px]">
                    <thead className="bg-gray-700/50">
                      <tr>
                        <th className="px-4 py-3 text-left">
                          {(() => {
                            // Usar clientes filtrados memoizados
                            // Calcular paginação
                            const clientesPorPagina = 10;
                            const indiceInicio = (paginaAtualClientes - 1) * clientesPorPagina;
                            const indiceFim = indiceInicio + clientesPorPagina;
                            const clientesPaginaAtual = clientesFiltrados.slice(indiceInicio, indiceFim);
                            
                            const todosSelecionados = clientesPaginaAtual.length > 0 && clientesPaginaAtual.every(cliente => clientesSelecionados.has(cliente.id));
                            const algunsSelecionados = clientesPaginaAtual.some(cliente => clientesSelecionados.has(cliente.id));
                            
                            return (
                              <input 
                                type="checkbox" 
                                className="w-4 h-4 text-purple-600 bg-gray-700 border-gray-600 rounded" 
                                checked={todosSelecionados}
                                ref={(input) => {
                                  if (input) input.indeterminate = algunsSelecionados && !todosSelecionados;
                                }}
                                onChange={(e) => {
                                  if (e.target.checked) {
                                    // Selecionar todos os clientes da página atual
                                    const novosSelecionados = new Set(clientesSelecionados);
                                    clientesPaginaAtual.forEach(cliente => novosSelecionados.add(cliente.id));
                                    setClientesSelecionados(novosSelecionados);
                                  } else {
                                    // Deselecionar todos os clientes da página atual
                                    const novosSelecionados = new Set(clientesSelecionados);
                                    clientesPaginaAtual.forEach(cliente => novosSelecionados.delete(cliente.id));
                                    setClientesSelecionados(novosSelecionados);
                                  }
                                }}
                              />
                            );
                          })()}
                        </th>
                        <th className="px-4 py-3 text-left text-gray-300 font-semibold text-sm uppercase tracking-wider">
                          Cliente
                        </th>
                        <th className="px-4 py-3 text-left text-gray-300 font-semibold text-sm uppercase tracking-wider">
                          Telefone
                        </th>
                        <th className="px-4 py-3 text-left text-gray-300 font-semibold text-sm uppercase tracking-wider">
                          Data Cadastro
                        </th>
                        <th className="px-4 py-3 text-left text-gray-300 font-semibold text-sm uppercase tracking-wider">
                          Último Acesso
                        </th>
                        <th className="px-4 py-3 text-left text-gray-300 font-semibold text-sm uppercase tracking-wider">
                          Status Email
                        </th>
                        <th className="px-4 py-3 text-left text-gray-300 font-semibold text-sm uppercase tracking-wider">
                          Ações
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-700">
                      {(() => {
                        // Usar clientes filtrados memoizados
                        // Calcular paginação
                        const clientesPorPagina = 10;
                        const totalPaginas = Math.ceil(clientesFiltrados.length / clientesPorPagina);
                        const indiceInicio = (paginaAtualClientes - 1) * clientesPorPagina;
                        const indiceFim = indiceInicio + clientesPorPagina;
                        const clientesPaginaAtual = clientesFiltrados.slice(indiceInicio, indiceFim);
                        
                        if (clientesFiltrados.length === 0) {
                          const temFiltrosAtivos = filtroAppSelecionado || filtroBusca.trim() || filtroDataCadastro.trim() || filtroNuncaAcessou;
                          return (
                            <tr key="empty">
                              <td colSpan={7} className="px-4 py-12 text-center">
                                <div className="flex flex-col items-center gap-4">
                                  <div className="w-16 h-16 bg-gray-700/50 rounded-full flex items-center justify-center">
                                    <svg width="32" height="32" fill="none" viewBox="0 0 24 24" className="text-gray-400">
                                      {temFiltrosAtivos ? (
                                        <path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" stroke="currentColor" strokeWidth="2"/>
                                      ) : (
                                        <>
                                          <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" stroke="currentColor" strokeWidth="2"/>
                                          <circle cx="9" cy="7" r="4" stroke="currentColor" strokeWidth="2"/>
                                          <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" stroke="currentColor" strokeWidth="2"/>
                                        </>
                                      )}
                                    </svg>
                                  </div>
                                  <div>
                                    <p className="text-gray-300 font-medium">
                                      {temFiltrosAtivos ? 'Nenhum cliente encontrado com os filtros aplicados' : 'Nenhum cliente cadastrado ainda'}
                                    </p>
                                    <p className="text-gray-500 text-sm mt-1">
                                      {temFiltrosAtivos 
                                        ? 'Tente ajustar os filtros ou limpar para ver todos os clientes' 
                                        : 'Clique em "+ Novo Cliente" para começar a cadastrar'
                                      }
                                    </p>
                                  </div>
                                </div>
                              </td>
                            </tr>
                          );
                        }
                        
                        return clientesPaginaAtual.map((cliente) => {
                          // Gerar iniciais do nome
                          const iniciais = cliente.nome
                            .split(' ')
                            .map(n => n[0])
                            .join('')
                            .toUpperCase()
                            .slice(0, 2);
                          
                          // Cores diferentes para avatares
                          const coresClasses = [
                            'bg-purple-600',
                            'bg-pink-600',
                            'bg-blue-600',
                            'bg-green-600',
                            'bg-yellow-600',
                            'bg-indigo-600'
                          ];
                          const corIndex = cliente.nome.charCodeAt(0) % coresClasses.length;
                          const corClasse = coresClasses[corIndex];
                          
                          return (
                            <tr key={cliente.id} className="hover:bg-gray-700/30 transition-colors">
                              <td className="px-4 py-3">
                                <input 
                                  type="checkbox" 
                                  className="w-4 h-4 text-purple-600 bg-gray-700 border-gray-600 rounded" 
                                  checked={clientesSelecionados.has(cliente.id)}
                                  onChange={(e) => {
                                    const novosSelecionados = new Set(clientesSelecionados);
                                    if (e.target.checked) {
                                      novosSelecionados.add(cliente.id);
                                    } else {
                                      novosSelecionados.delete(cliente.id);
                                    }
                                    setClientesSelecionados(novosSelecionados);
                                  }}
                                />
                              </td>
                              <td className="px-4 py-3">
                                <div className="flex items-center gap-3">
                                  <div className={`w-8 h-8 ${corClasse} rounded-md flex items-center justify-center text-white font-semibold text-sm`}>
                                    {iniciais}
                                  </div>
                                  <div>
                                    <div className="text-white font-medium">{cliente.nome}</div>
                                    <div className="text-gray-400 text-sm">{cliente.email}</div>
                                  </div>
                                </div>
                              </td>
                              <td className="px-4 py-3 text-gray-300 text-sm">{cliente.telefone || '-'}</td>
                              <td className="px-4 py-3 text-gray-300 text-sm">{cliente.dataCadastro}</td>
                              <td className="px-4 py-3">
                                {cliente.ultimoAcesso ? (
                                  <span className="inline-flex items-center gap-1 px-2 py-1 bg-green-500/20 text-green-400 rounded-md text-sm">
                                    <div className="w-1.5 h-1.5 bg-green-400 rounded-full"></div>
                                    {cliente.ultimoAcesso}
                                  </span>
                                ) : (
                                  <span className="inline-flex items-center gap-1 px-2 py-1 bg-gray-500/20 text-gray-400 rounded-md text-sm">
                                    <div className="w-1.5 h-1.5 bg-gray-400 rounded-full"></div>
                                    Nunca acessou
                                  </span>
                                )}
                              </td>
                              <td className="px-4 py-3">
                                {cliente.statusEmail === 'Enviado' ? (
                                  <span className="inline-flex items-center gap-1 px-2 py-1 bg-green-500/20 text-green-400 rounded-md text-sm">
                                    <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24">
                                      <path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="2"/>
                                    </svg>
                                    Enviado
                                  </span>
                                ) : (
                                  <span className="inline-flex items-center gap-1 px-2 py-1 bg-yellow-500/20 text-yellow-400 rounded-md text-sm">
                                    <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24">
                                      <path d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" stroke="currentColor" strokeWidth="2"/>
                                    </svg>
                                    Pendente
                                  </span>
                                )}
                              </td>
                              <td className="px-4 py-3">
                                <div className="flex items-center gap-1">
                                  <button 
                                    onClick={() => {
                                      // Marcar email como enviado ou enviar email
                                      const novosClientes = clientes.map(c => 
                                        c.id === cliente.id 
                                          ? { ...c, statusEmail: 'Enviado' as const }
                                          : c
                                      );
                                      setClientes(novosClientes);
                                      localStorage.setItem('appmax_clientes', JSON.stringify(novosClientes));
                                    }}
                                    className="p-1 text-gray-400 hover:text-blue-400 hover:bg-blue-500/20 rounded transition-colors"
                                    title="Marcar email como enviado"
                                  >
                                    <svg width="14" height="14" fill="none" viewBox="0 0 24 24">
                                      <path d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" stroke="currentColor" strokeWidth="2"/>
                                    </svg>
                                  </button>
                                  <button 
                                    onClick={() => {
                                      // Abrir modal de editar cliente
                                      setClienteEditando({
                                        id: cliente.id,
                                        nome: cliente.nome,
                                        email: cliente.email,
                                        telefone: cliente.telefone,
                                        dataCadastro: cliente.dataCadastro,
                                        appsIds: cliente.appsIds || []
                                      });
                                      setShowEditarClienteModal(true);
                                    }}
                                    className="p-1 text-gray-400 hover:text-purple-400 hover:bg-purple-500/20 rounded transition-colors"
                                    title="Editar cliente"
                                  >
                                    <svg width="14" height="14" fill="none" viewBox="0 0 24 24">
                                      <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" stroke="currentColor" strokeWidth="2"/>
                                      <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" stroke="currentColor" strokeWidth="2"/>
                                    </svg>
                                  </button>
                                  <button 
                                    onClick={() => {
                                      const novosClientes = clientes.filter(c => c.id !== cliente.id);
                                      setClientes(novosClientes);
                                      localStorage.setItem('appmax_clientes', JSON.stringify(novosClientes));
                                      // Remover o cliente dos selecionados se estiver selecionado
                                      if (clientesSelecionados.has(cliente.id)) {
                                        const novosSelecionados = new Set(clientesSelecionados);
                                        novosSelecionados.delete(cliente.id);
                                        setClientesSelecionados(novosSelecionados);
                                      }
                                    }}
                                    className="p-1 text-gray-400 hover:text-red-400 hover:bg-red-500/20 rounded transition-colors"
                                  >
                                    <svg width="14" height="14" fill="none" viewBox="0 0 24 24">
                                      <path d="M3 6h18M8 6V4a2 2 0 012-2h4a2 2 0 012 2v2M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6" stroke="currentColor" strokeWidth="2"/>
                                    </svg>
                                  </button>
                                  <button className="px-2 py-1 bg-purple-600 hover:bg-purple-700 text-white rounded text-xs transition-colors">
                                    Acessos
                                  </button>
                                </div>
                              </td>
                            </tr>
                          );
                        });
                      })()}
                    </tbody>
                  </table>
                </div>
                {/* Paginação */}
                {(() => {
                  // Usar clientes filtrados memoizados
                  const clientesPorPagina = 10;
                  const totalPaginas = Math.ceil(clientesFiltrados.length / clientesPorPagina);
                  
                  return (
                    <div className="px-4 py-3 bg-gray-700/50 border-t border-gray-600">
                      <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <button 
                            onClick={() => setPaginaAtualClientes(prev => Math.max(1, prev - 1))}
                            disabled={paginaAtualClientes === 1}
                            className={`p-1 rounded transition-colors ${
                              paginaAtualClientes === 1
                                ? 'text-gray-600 cursor-not-allowed'
                                : 'text-gray-400 hover:text-white hover:bg-gray-600'
                            }`}
                          >
                            <svg width="16" height="16" fill="none" viewBox="0 0 24 24">
                              <path d="M15 18l-6-6 6-6" stroke="currentColor" strokeWidth="2"/>
                            </svg>
                          </button>
                          <span className="text-gray-300 text-sm">
                            Página {paginaAtualClientes} de {totalPaginas || 1} • {clientesFiltrados.length} {clientesFiltrados.length === 1 ? 'cliente' : 'clientes'}
                          </span>
                          <button 
                            onClick={() => setPaginaAtualClientes(prev => Math.min(totalPaginas, prev + 1))}
                            disabled={paginaAtualClientes >= totalPaginas}
                            className={`p-1 rounded transition-colors ${
                              paginaAtualClientes >= totalPaginas
                                ? 'text-gray-600 cursor-not-allowed'
                                : 'text-gray-400 hover:text-white hover:bg-gray-600'
                            }`}
                          >
                            <svg width="16" height="16" fill="none" viewBox="0 0 24 24">
                              <path d="M9 18l6-6-6-6" stroke="currentColor" strokeWidth="2"/>
                            </svg>
                          </button>
                        </div>
                        
                        <div className="flex items-center gap-2">
                          <span className="text-gray-300 text-sm">10 por página</span>
                        </div>
                      </div>
                    </div>
                  );
                })()}
              </div>
                </>
              )}
            </div>
          </main>
        )}
        {selectedMenu === 'integracoes' && selectedSub === 'Plataformas' && (
          <main className="flex-1 flex flex-col items-stretch justify-center py-12 px-4 relative transition-all duration-300 gap-4">
            <div className="max-w-5xl mx-auto py-10 px-4">
              <h1 className="text-3xl font-bold mb-2">Integração de Plataformas</h1>
              <p className="text-muted-foreground mb-8">
                Conecte sua conta às principais plataformas do mercado para potencializar seu negócio.
              </p>
              <Separator className="mb-8" />
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                {PLATFORMS.map((platform) => (
                  <Card
                    key={platform.name}
                    className="flex flex-col items-center p-6 bg-gradient-to-br from-[#181A2A] to-[#23244A] border border-[#2B254A] rounded-2xl shadow-lg hover:scale-105 hover:shadow-purple-700/30 transition-all duration-300 group relative overflow-hidden"
                    style={{ minHeight: 320 }}
                  >
                    <div className="w-24 h-24 mb-4 relative drop-shadow-xl group-hover:scale-110 transition-transform duration-300">
                      <Image
                        src={platform.logo}
                        alt={platform.name}
                        fill
                        style={{ objectFit: "contain" }}
                        sizes="96px"
                        className="rounded"
                        priority
                      />
                    </div>
                    <h2 className="text-lg font-semibold mb-1 text-center group-hover:text-[#8B5CF6] transition-colors">{platform.name}</h2>
                    <p className="text-gray-400 text-sm mb-4 text-center min-h-[48px]">{platform.desc}</p>
                    {platform.name === "Hotmart" ? (
                      <Button
                        className="w-full mt-auto font-bold bg-gradient-to-r from-[#8B5CF6] to-[#A084E8] hover:from-[#A084E8] hover:to-[#8B5CF6] shadow hover:shadow-purple-500/30 hover:brightness-110 transition-all duration-300"
                        variant="default"
                        onClick={() => setOpenHotmart(true)}
                      >
                        Integrar
                      </Button>
                    ) : platform.name === "Eduzz" ? (
                      <Button
                        className="w-full mt-auto font-bold bg-gradient-to-r from-[#8B5CF6] to-[#A084E8] hover:from-[#A084E8] hover:to-[#8B5CF6] shadow hover:shadow-purple-500/30 hover:brightness-110 transition-all duration-300"
                        variant="default"
                        onClick={() => setOpenEduzz(true)}
                      >
                        Integrar
                      </Button>
                    ) : platform.name === "Kiwify" ? (
                      <Button
                        className="w-full mt-auto font-bold bg-gradient-to-r from-[#8B5CF6] to-[#A084E8] hover:from-[#A084E8] hover:to-[#8B5CF6] shadow hover:shadow-purple-500/30 hover:brightness-110 transition-all duration-300"
                        variant="default"
                        onClick={() => setOpenKiwify(true)}
                      >
                        Integrar
                      </Button>
                    ) : platform.name === "PerfectPay" ? (
                      <Button
                        className="w-full mt-auto font-bold bg-gradient-to-r from-[#8B5CF6] to-[#A084E8] hover:from-[#A084E8] hover:to-[#8B5CF6] shadow hover:shadow-purple-500/30 hover:brightness-110 transition-all duration-300"
                        variant="default"
                        onClick={() => setOpenPerfectPay(true)}
                      >
                        Integrar
                      </Button>
                    ) : platform.name === "Cartpanda" ? (
                      <Button
                        className="w-full mt-auto font-bold bg-gradient-to-r from-[#8B5CF6] to-[#A084E8] hover:from-[#A084E8] hover:to-[#8B5CF6] shadow hover:shadow-purple-500/30 hover:brightness-110 transition-all duration-300"
                        variant="default"
                        onClick={() => setOpenCartpanda(true)}
                      >
                        Integrar
                      </Button>
                    ) : platform.name === "Cakto" ? (
                      <Button
                        className="w-full mt-auto font-bold bg-gradient-to-r from-[#8B5CF6] to-[#A084E8] hover:from-[#A084E8] hover:to-[#8B5CF6] shadow hover:shadow-purple-500/30 hover:brightness-110 transition-all duration-300"
                        variant="default"
                        onClick={() => setOpenCakto(true)}
                      >
                        Integrar
                      </Button>
                    ) : platform.name === "Kirvano" ? (
                      <Button
                        className="w-full mt-auto font-bold bg-gradient-to-r from-[#8B5CF6] to-[#A084E8] hover:from-[#A084E8] hover:to-[#8B5CF6] shadow hover:shadow-purple-500/30 hover:brightness-110 transition-all duration-300"
                        variant="default"
                        onClick={() => setOpenKirvano(true)}
                      >
                        Integrar
                      </Button>
                    ) : platform.name === "Lastlink" ? (
                      <Button
                        className="w-full mt-auto font-bold bg-gradient-to-r from-[#8B5CF6] to-[#A084E8] hover:from-[#A084E8] hover:to-[#8B5CF6] shadow hover:shadow-purple-500/30 hover:brightness-110 transition-all duration-300"
                        variant="default"
                        onClick={() => setOpenLastlink(true)}
                      >
                        Integrar
                      </Button>
                    ) : (
                      <Button
                        className="w-full mt-auto font-bold bg-gradient-to-r from-[#8B5CF6] to-[#A084E8] hover:from-[#A084E8] hover:to-[#8B5CF6] shadow hover:shadow-purple-500/30 hover:brightness-110 transition-all duration-300"
                        variant="default"
                        disabled
                      >
                        Integrar
                      </Button>
                    )}
                    <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{boxShadow: '0 0 32px 8px #8B5CF6AA'}} />
                  </Card>
                ))}
              </div>
              {/* Modal Hotmart */}
              <Dialog open={openHotmart} onOpenChange={setOpenHotmart}>
                <DialogContent hideDefaultClose className="max-w-xl w-full bg-white text-gray-900 p-0 rounded-[2.5rem] shadow-2xl border border-gray-200 flex flex-col" style={{ maxHeight: '90vh', overflowY: 'auto' }}>
                  <div className="flex items-center justify-between px-8 pt-6 pb-2 border-b border-gray-100">
                    <DialogTitle className="text-2xl font-bold text-[#8B5CF6]">Integrar Hotmart</DialogTitle>
                    <button onClick={() => setOpenHotmart(false)} className="text-gray-400 hover:text-gray-700 p-2 rounded-full focus:outline-none">
                      <X size={22} />
                    </button>
                  </div>
                  <div className="space-y-6 text-base max-h-[70vh] overflow-y-auto px-8 pb-6 pt-2">
                    <div className="bg-gray-50 rounded-2xl p-6 mb-2 border border-gray-100">
                      <b className="block mb-3 text-lg text-gray-900">Você está criando a comunicação entre a Hotmart e a MaxApp...</b>
                      <ol className="list-decimal pl-6 space-y-2 text-gray-700">
                        <li>No menu lateral, abra a seção "Ferramentas" e clique em "Ver todas".</li>
                        <li>Na barra de pesquisa, busque por "Webhook" e clique em "Webhook (API e Notificações)".</li>
                        <li>Clique em "Cadastrar Webhook".</li>
                        <li>Em nome da configuração, escreva "MaxApp"</li>
                        <li>Em produtos selecione todos.</li>
                        <li>Em URL para envio de dados insira a seguinte URL:</li>
                      </ol>
                      <div className="flex items-center gap-2 mt-3">
                        <input
                          type="text"
                          className="flex-1 rounded border px-3 py-2 text-gray-900 bg-white text-sm font-mono outline-none border-gray-200"
                          value="https://api.appmax.app.com/api/webhook/hotmart"
                          readOnly
                        />
                        <button
                          type="button"
                          className="text-xs px-3 py-2 bg-[#8B5CF6] text-white rounded-lg hover:bg-[#A084E8] border-none transition flex items-center gap-1"
                          onClick={() => navigator.clipboard.writeText("https://api.appmax.app.com/api/webhook/hotmart")}
                        >
                          <svg width="16" height="16" fill="none" viewBox="0 0 24 24"><rect x="8" y="8" width="12" height="12" rx="2" stroke="currentColor" strokeWidth="2"/><rect x="4" y="4" width="12" height="12" rx="2" fill="none" stroke="currentColor" strokeWidth="2"/></svg>
                          Copiar
                        </button>
                      </div>
                      <ol start={7} className="list-decimal pl-6 space-y-2 mt-3 text-gray-700">
                        <li>Selecione a versão 2.0.0.</li>
                        <li>Em eventos, selecione "Todos" e desmarque apenas: "Aguardando pagamento", "Abandono de carrinho", "Compra cancelada" e "Compra completa".</li>
                        <li>Aceite os termos e clique em "Salvar".</li>
                        <li>Se você preencher corretamente, você verá uma mensagem de sucesso.</li>
                        <li>Agora clique na aba "Autenticação".</li>
                        <li>Copie o token de autenticação (Hottok) e cole no campo abaixo:</li>
                      </ol>
                      <div className="mt-4">
                        <label className="block text-sm font-semibold mb-1">Hottok</label>
                        <input
                          type="text"
                          className="w-full rounded border px-3 py-2 text-gray-900 bg-white outline-none border-gray-200"
                          placeholder="Cole seu Hottok aqui..."
                        />
                      </div>
                    </div>
                    <div className="flex justify-end pt-2">
                      <Button className="bg-[#8B5CF6] hover:bg-[#A084E8] text-white px-8 py-2 rounded-lg font-bold shadow" onClick={() => setOpenHotmart(false)}>
                        Salvar
                      </Button>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
              {/* Modal Eduzz */}
              <Dialog open={openEduzz} onOpenChange={setOpenEduzz}>
                <DialogContent hideDefaultClose className="max-w-xl w-full bg-white text-gray-900 p-0 rounded-[2.5rem] shadow-2xl border border-gray-200 flex flex-col" style={{ maxHeight: '90vh', overflowY: 'auto' }}>
                  <div className="flex items-center justify-between px-8 pt-6 pb-2 border-b border-gray-100">
                    <DialogTitle className="text-2xl font-bold text-[#8B5CF6]">Integrar Eduzz</DialogTitle>
                    <button onClick={() => setOpenEduzz(false)} className="text-gray-400 hover:text-gray-700 p-2 rounded-full focus:outline-none">
                      <X size={22} />
                    </button>
                  </div>
                  <div className="space-y-6 text-base max-h-[70vh] overflow-y-auto px-8 pb-6 pt-2">
                    <div className="bg-gray-50 rounded-2xl p-6 mb-2 border border-gray-100">
                      <b className="block mb-3 text-lg text-gray-900">Você está criando a comunicação entre a Eduzz e a MaxApp...</b>
                      <ol className="list-decimal pl-6 space-y-2 text-gray-700">
                        <li>Logado em sua conta da Eduzz, acesse o seguinte link:<br/><a href="http://console.eduzz.com/webhook/configs" className="text-blue-600 underline" target="_blank">http://console.eduzz.com/webhook/configs</a></li>
                        <li>Clique no botão azul "Nova Configuração".</li>
                        <li>Em "Nome", escreva "appmaxwebhook".</li>
                        <li>Deixe Secret como "Padrão".</li>
                        <li>Em "URL para envio dos dados", copie e cole o url abaixo:</li>
                      </ol>
                      <div className="flex items-center gap-2 mt-3">
                        <input
                          type="text"
                          className="flex-1 rounded border px-3 py-2 text-gray-900 bg-white text-sm font-mono outline-none border-gray-200"
                          value="https://api.appmax.com/api/webhook/eduzz"
                          readOnly
                        />
                        <button
                          type="button"
                          className="text-xs px-3 py-2 bg-[#8B5CF6] text-white rounded-lg hover:bg-[#A084E8] border-none transition flex items-center gap-1"
                          onClick={() => navigator.clipboard.writeText("https://api.appmax.com/api/webhook/eduzz")}
                        >
                          <svg width="16" height="16" fill="none" viewBox="0 0 24 24"><rect x="8" y="8" width="12" height="12" rx="2" stroke="currentColor" strokeWidth="2"/><rect x="4" y="4" width="12" height="12" rx="2" fill="none" stroke="currentColor" strokeWidth="2"/></svg>
                          Copiar
                        </button>
                      </div>
                      <ol start={6} className="list-decimal pl-6 space-y-2 mt-3 text-gray-700">
                        <li>Clique no botão azul "Verificar URL"</li>
                        <li>No final da página, clique em "MyEduzz"</li>
                        <li>Selecione os 4 eventos abaixo:<br/>- Fatura reembolsada<br/>- Fatura Paga<br/>- Fatura expirada<br/>- Fatura cancelada</li>
                        <li>Agora, clique no botão "Criar configuração".</li>
                        <li>E então, ative a configuração.</li>
                        <li>Por fim, na coluna da esquerda, clique em "Chaves de acesso"</li>
                        <li>Copie e cole abaixo a chave que você utilizou na configuração (nesse guia utilizamos a padrão).</li>
                      </ol>
                      <div className="mt-4">
                        <label className="block text-sm font-semibold mb-1">Token</label>
                        <input
                          type="text"
                          className="w-full rounded border px-3 py-2 text-gray-900 bg-white outline-none border-gray-200"
                          placeholder="Cole o token aqui..."
                        />
                      </div>
                    </div>
                    <div className="flex justify-end pt-2">
                      <Button className="bg-[#8B5CF6] hover:bg-[#A084E8] text-white px-8 py-2 rounded-lg font-bold shadow" onClick={() => setOpenEduzz(false)}>
                        Salvar
                      </Button>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
              {/* Modal Kiwify */}
              <Dialog open={openKiwify} onOpenChange={setOpenKiwify}>
                <DialogContent hideDefaultClose className="max-w-xl w-full bg-white text-gray-900 p-0 rounded-[2.5rem] shadow-2xl border border-gray-200 flex flex-col" style={{ maxHeight: '90vh', overflowY: 'auto' }}>
                  <div className="flex items-center justify-between px-8 pt-6 pb-2 border-b border-gray-100">
                    <DialogTitle className="text-2xl font-bold text-[#8B5CF6]">Integrar Kiwify</DialogTitle>
                    <button onClick={() => setOpenKiwify(false)} className="text-gray-400 hover:text-gray-700 p-2 rounded-full focus:outline-none">
                      <X size={22} />
                    </button>
                  </div>
                  <div className="space-y-6 text-base max-h-[70vh] overflow-y-auto px-8 pb-6 pt-2">
                    <div className="bg-gray-50 rounded-2xl p-6 mb-2 border border-gray-100">
                      <b className="block mb-3 text-lg text-gray-900">Você está criando a comunicação entre a Kiwify e a MaxApp...</b>
                      <ol className="list-decimal pl-6 space-y-2 text-gray-700">
                        <li>No menu lateral da página da Kiwify, clique em "Apps".</li>
                        <li>Clique em "Webhooks".</li>
                        <li>Clique no botão azul "Criar Webhook".</li>
                        <li>Em nome, escreva "appmax".</li>
                        <li>Em URL para envio de dados insira a seguinte URL:</li>
                      </ol>
                      <div className="flex items-center gap-2 mt-3">
                        <input
                          type="text"
                          className="flex-1 rounded border px-3 py-2 text-gray-900 bg-white text-sm font-mono outline-none border-gray-200"
                          value="https://api.appmax.com/api/webhook/kiwify"
                          readOnly
                        />
                        <button
                          type="button"
                          className="text-xs px-3 py-2 bg-[#8B5CF6] text-white rounded-lg hover:bg-[#A084E8] border-none transition flex items-center gap-1"
                          onClick={() => navigator.clipboard.writeText("https://api.appmax.com/api/webhook/kiwify")}
                        >
                          <svg width="16" height="16" fill="none" viewBox="0 0 24 24"><rect x="8" y="8" width="12" height="12" rx="2" stroke="currentColor" strokeWidth="2"/><rect x="4" y="4" width="12" height="12" rx="2" fill="none" stroke="currentColor" strokeWidth="2"/></svg>
                          Copiar
                        </button>
                      </div>
                      <div className="mt-4">
                        <label className="block text-sm font-semibold mb-1">Token</label>
                        <input
                          type="text"
                          className="w-full rounded border px-3 py-2 text-gray-900 bg-white outline-none border-gray-200"
                          placeholder="Cole o token aqui..."
                        />
                      </div>
                      <ol start={7} className="list-decimal pl-6 space-y-2 mt-3 text-gray-700">
                        <li>Em produtos, selecione todos os produtos que sou produtor.</li>
                        <li>Selecione os 6 últimos eventos: "Compra aprovada", "Reembolso", "Chargeback", "Assinatura cancelada", "Assinatura atrasada" e "Assinatura renovada".</li>
                        <li>Por fim, clique em "Criar" no canto inferior direito.</li>
                        <li>Você verá uma mensagem de sucesso.</li>
                      </ol>
                    </div>
                    <div className="flex justify-end pt-2">
                      <Button className="bg-[#8B5CF6] hover:bg-[#A084E8] text-white px-8 py-2 rounded-lg font-bold shadow" onClick={() => setOpenKiwify(false)}>
                        Salvar
                      </Button>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
              {/* Modal PerfectPay */}
              <Dialog open={openPerfectPay} onOpenChange={setOpenPerfectPay}>
                <DialogContent hideDefaultClose className="max-w-xl w-full bg-white text-gray-900 p-0 rounded-[2.5rem] shadow-2xl border border-gray-200 flex flex-col" style={{ maxHeight: '90vh', overflowY: 'auto' }}>
                  <div className="flex items-center justify-between px-8 pt-6 pb-2 border-b border-gray-100">
                    <DialogTitle className="text-2xl font-bold text-[#8B5CF6]">Integrar Perfect Pay</DialogTitle>
                    <button onClick={() => setOpenPerfectPay(false)} className="text-gray-400 hover:text-gray-700 p-2 rounded-full focus:outline-none">
                      <X size={22} />
                    </button>
                  </div>
                  <div className="space-y-6 text-base max-h-[70vh] overflow-y-auto px-8 pb-6 pt-2">
                    <div className="bg-gray-50 rounded-2xl p-6 mb-2 border border-gray-100">
                      <b className="block mb-3 text-lg text-gray-900">Você está criando a comunicação entre a Perfect Pay e a MaxApp...</b>
                      <ol className="list-decimal pl-6 space-y-2 text-gray-700">
                        <li>No menu lateral da página da Perfect Pay, clique em "Ferramentas" e depois em "Webhook - Vendas".</li>
                        <li>Clique em "Adicionar".</li>
                        <li>Selecione todos os produtos.</li>
                        <li>Em URL insira a seguinte URL:</li>
                      </ol>
                      <div className="flex items-center gap-2 mt-3">
                        <input
                          type="text"
                          className="flex-1 rounded border px-3 py-2 text-gray-900 bg-white text-sm font-mono outline-none border-gray-200"
                          value="https://api.appmax.com/api/webhook/perfectpay"
                          readOnly
                        />
                        <button
                          type="button"
                          className="text-xs px-3 py-2 bg-[#8B5CF6] text-white rounded-lg hover:bg-[#A084E8] border-none transition flex items-center gap-1"
                          onClick={() => navigator.clipboard.writeText("https://api.appmax.com/api/webhook/perfectpay")}
                        >
                          <svg width="16" height="16" fill="none" viewBox="0 0 24 24"><rect x="8" y="8" width="12" height="12" rx="2" stroke="currentColor" strokeWidth="2"/><rect x="4" y="4" width="12" height="12" rx="2" fill="none" stroke="currentColor" strokeWidth="2"/></svg>
                          Copiar
                        </button>
                      </div>
                      <ol start={5} className="list-decimal pl-6 space-y-2 mt-3 text-gray-700">
                        <li>Selecione todos os eventos.</li>
                        <li>Mantenha "Enviar após (minutos)" em 0.</li>
                        <li>Mantenha Formato postback em PerfectPay.</li>
                        <li>Copie o Public Token e cole no campo abaixo:</li>
                      </ol>
                      <div className="mt-4">
                        <label className="block text-sm font-semibold mb-1">Token</label>
                        <input
                          type="text"
                          className="w-full rounded border px-3 py-2 text-gray-900 bg-white outline-none border-gray-200"
                          placeholder="Cole o token aqui..."
                        />
                      </div>
                      <ol start={9} className="list-decimal pl-6 space-y-2 mt-3 text-gray-700">
                        <li>Clique em "Salvar".</li>
                        <li>Se tudo der certo, você verá uma mensagem de sucesso.</li>
                        <li>Finalize a integração clicando no botão "Salvar" abaixo.</li>
                      </ol>
                    </div>
                    <div className="flex justify-end pt-2">
                      <Button className="bg-[#8B5CF6] hover:bg-[#A084E8] text-white px-8 py-2 rounded-lg font-bold shadow" onClick={() => setOpenPerfectPay(false)}>
                        Salvar
                      </Button>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
              {/* Modal Cartpanda */}
              <Dialog open={openCartpanda} onOpenChange={setOpenCartpanda}>
                <DialogContent hideDefaultClose className="max-w-xl w-full bg-white text-gray-900 p-0 rounded-[2.5rem] shadow-2xl border border-gray-200 flex flex-col" style={{ maxHeight: '90vh', overflowY: 'auto' }}>
                  <div className="flex items-center justify-between px-8 pt-6 pb-2 border-b border-gray-100">
                    <DialogTitle className="text-2xl font-bold text-[#8B5CF6]">Integrar Cart Panda</DialogTitle>
                    <button onClick={() => setOpenCartpanda(false)} className="text-gray-400 hover:text-gray-700 p-2 rounded-full focus:outline-none">
                      <X size={22} />
                    </button>
                  </div>
                  <div className="space-y-6 text-base max-h-[70vh] overflow-y-auto px-8 pb-6 pt-2">
                    <div className="bg-gray-50 rounded-2xl p-6 mb-2 border border-gray-100">
                      <b className="block mb-3 text-lg text-gray-900">Você está criando a comunicação entre a CartPanda e a MaxApp...</b>
                      <ol className="list-decimal pl-6 space-y-2 text-gray-700">
                        <li>No menu lateral na página da CartPanda, na parte inferior esquerda, clique em "Admin".</li>
                        <li>Clique então em "Notificações".</li>
                        <li>Role a tela até a seção "Webhooks" e clique em configurar webhooks.</li>
                        <li>Clique em "Criar webhook".</li>
                        <li>Em evento, selecione "Pedido pago".</li>
                        <li>Em URL insira a seguinte URL:</li>
                      </ol>
                      <div className="flex items-center gap-2 mt-3">
                        <input
                          type="text"
                          className="flex-1 rounded border px-3 py-2 text-gray-900 bg-white text-sm font-mono outline-none border-gray-200"
                          value="https://api.appmax.com/api/webhook/cartpanda"
                          readOnly
                        />
                        <button
                          type="button"
                          className="text-xs px-3 py-2 bg-[#8B5CF6] text-white rounded-lg hover:bg-[#A084E8] border-none transition flex items-center gap-1"
                          onClick={() => navigator.clipboard.writeText("https://api.appmax.com/api/webhook/cartpanda")}
                        >
                          <svg width="16" height="16" fill="none" viewBox="0 0 24 24"><rect x="8" y="8" width="12" height="12" rx="2" stroke="currentColor" strokeWidth="2"/><rect x="4" y="4" width="12" height="12" rx="2" fill="none" stroke="currentColor" strokeWidth="2"/></svg>
                          Copiar
                        </button>
                      </div>
                      <ol start={7} className="list-decimal pl-6 space-y-2 mt-3 text-gray-700">
                        <li>Selecione todos os produtos que estão no App.</li>
                        <li>E então clique em "Salvar webhook".</li>
                        <li>Repita o mesmo processo para os eventos "Pedido Atualizado" e "Pedido Reembolsado".</li>
                        <li>Agora clique no menu com as iniciais do usuário no canto superior direito.</li>
                        <li>Copie o seu token e cole no campo abaixo:</li>
                      </ol>
                      <div className="mt-4">
                        <label className="block text-sm font-semibold mb-1">Token</label>
                        <input
                          type="text"
                          className="w-full rounded border px-3 py-2 text-gray-900 bg-white outline-none border-gray-200"
                          placeholder="Cole o token aqui..."
                        />
                      </div>
                    </div>
                    <div className="flex justify-end pt-2">
                      <Button className="bg-[#8B5CF6] hover:bg-[#A084E8] text-white px-8 py-2 rounded-lg font-bold shadow" onClick={() => setOpenCartpanda(false)}>
                        Salvar
                      </Button>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
              {/* Modal Cakto */}
              <Dialog open={openCakto} onOpenChange={setOpenCakto}>
                <DialogContent hideDefaultClose className="max-w-xl w-full bg-white text-gray-900 p-0 rounded-[2.5rem] shadow-2xl border border-gray-200 flex flex-col" style={{ maxHeight: '90vh', overflowY: 'auto' }}>
                  <div className="flex items-center justify-between px-8 pt-6 pb-2 border-b border-gray-100">
                    <DialogTitle className="text-2xl font-bold text-[#8B5CF6]">Integrar Cakto</DialogTitle>
                    <button onClick={() => setOpenCakto(false)} className="text-gray-400 hover:text-gray-700 p-2 rounded-full focus:outline-none">
                      <X size={22} />
                    </button>
                  </div>
                  <div className="space-y-6 text-base max-h-[70vh] overflow-y-auto px-8 pb-6 pt-2">
                    <div className="bg-gray-50 rounded-2xl p-6 mb-2 border border-gray-100">
                      <b className="block mb-3 text-lg text-gray-900">Você está criando a comunicação entre a Cakto e a MaxApp...</b>
                      <ol className="list-decimal pl-6 space-y-2 text-gray-700">
                        <li>Na coluna da esquerda na página inicial da Cakto, clique em "Apps" e, depois em "Webhook".</li>
                        <li>Agora, clique no botão "Adicionar".</li>
                        <li>Em "Nome", escreva appmax.</li>
                        <li>Em "URL do Webhook", copie e cole o url abaixo:</li>
                      </ol>
                      <div className="flex items-center gap-2 mt-3">
                        <input
                          type="text"
                          className="flex-1 rounded border px-3 py-2 text-gray-900 bg-white text-sm font-mono outline-none border-gray-200"
                          value="https://api.appmax.com/api/webhook/cakto"
                          readOnly
                        />
                        <button
                          type="button"
                          className="text-xs px-3 py-2 bg-[#8B5CF6] text-white rounded-lg hover:bg-[#A084E8] border-none transition flex items-center gap-1"
                          onClick={() => navigator.clipboard.writeText("https://api.appmax.com/api/webhook/cakto")}
                        >
                          <svg width="16" height="16" fill="none" viewBox="0 0 24 24"><rect x="8" y="8" width="12" height="12" rx="2" stroke="currentColor" strokeWidth="2"/><rect x="4" y="4" width="12" height="12" rx="2" fill="none" stroke="currentColor" strokeWidth="2"/></svg>
                          Copiar
                        </button>
                      </div>
                      <ol start={5} className="list-decimal pl-6 space-y-2 mt-3 text-gray-700">
                        <li>Em "Produtos", selecione todos.</li>
                        <li>Em Eventos, selecione: "Compra aprovada", "Reembolso", "Chargeback", "Assinatura Cancelada" e "Assinatura renovada".</li>
                        <li>Por fim, finalize na página da Cakto.</li>
                        <li>Agora clique em ; e, depois, em editar.</li>
                        <li>Clique no 0 para revelar a chave secreta do webhook.</li>
                        <li>Copie a chave e cole no campo abaixo:</li>
                      </ol>
                      <div className="mt-4">
                        <label className="block text-sm font-semibold mb-1">Token</label>
                        <input
                          type="text"
                          className="w-full rounded border px-3 py-2 text-gray-900 bg-white outline-none border-gray-200"
                          placeholder="Cole o token aqui..."
                        />
                      </div>
                      <ol start={11} className="list-decimal pl-6 space-y-2 mt-3 text-gray-700">
                        <li>Por fim, clique em salvar abaixo:</li>
                      </ol>
                    </div>
                    <div className="flex justify-end pt-2">
                      <Button className="bg-[#8B5CF6] hover:bg-[#A084E8] text-white px-8 py-2 rounded-lg font-bold shadow" onClick={() => setOpenCakto(false)}>
                        Salvar
                      </Button>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
              {/* Modal Kirvano */}
              <Dialog open={openKirvano} onOpenChange={setOpenKirvano}>
                <DialogContent hideDefaultClose className="max-w-xl w-full bg-white text-gray-900 p-0 rounded-[2.5rem] shadow-2xl border border-gray-200 flex flex-col" style={{ maxHeight: '90vh', overflowY: 'auto' }}>
                  <div className="flex items-center justify-between px-8 pt-6 pb-2 border-b border-gray-100">
                    <DialogTitle className="text-2xl font-bold text-[#8B5CF6]">Integrar Kirvano</DialogTitle>
                    <button onClick={() => setOpenKirvano(false)} className="text-gray-400 hover:text-gray-700 p-2 rounded-full focus:outline-none">
                      <X size={22} />
                    </button>
                  </div>
                  <div className="space-y-6 text-base max-h-[70vh] overflow-y-auto px-8 pb-6 pt-2">
                    <div className="bg-gray-50 rounded-2xl p-6 mb-2 border border-gray-100">
                      <b className="block mb-3 text-lg text-gray-900">Você está criando a comunicação entre a Kirvano e a MaxApp...</b>
                      <ol className="list-decimal pl-6 space-y-2 text-gray-700">
                        <li>Na coluna da esquerda na página inicial da Kirvano, clique em "Integrações".</li>
                        <li>Clique em "Webhooks".</li>
                        <li>Clique no botão azul "Criar webhook"</li>
                        <li>Em nome, escreva appmax.</li>
                        <li>Em URL, copie e cole a URL informada abaixo:</li>
                      </ol>
                      <div className="flex items-center gap-2 mt-3">
                        <input
                          type="text"
                          className="flex-1 rounded border px-3 py-2 text-gray-900 bg-white text-sm font-mono outline-none border-gray-200"
                          value="https://api.appmax.com/api/webhook/kirvano"
                          readOnly
                        />
                        <button
                          type="button"
                          className="text-xs px-3 py-2 bg-[#8B5CF6] text-white rounded-lg hover:bg-[#A084E8] border-none transition flex items-center gap-1"
                          onClick={() => navigator.clipboard.writeText("https://api.appmax.com/api/webhook/kirvano")}
                        >
                          <svg width="16" height="16" fill="none" viewBox="0 0 24 24"><rect x="8" y="8" width="12" height="12" rx="2" stroke="currentColor" strokeWidth="2"/><rect x="4" y="4" width="12" height="12" rx="2" fill="none" stroke="currentColor" strokeWidth="2"/></svg>
                          Copiar
                        </button>
                      </div>
                      <div className="flex items-center gap-2 mt-3">
                        <input
                          type="text"
                          className="flex-1 rounded border px-3 py-2 text-gray-900 bg-white text-sm font-mono outline-none border-gray-200"
                          value="VMBY1D4AOFOR"
                          readOnly
                        />
                        <button
                          type="button"
                          className="text-xs px-3 py-2 bg-[#8B5CF6] text-white rounded-lg hover:bg-[#A084E8] border-none transition flex items-center gap-1"
                          onClick={() => navigator.clipboard.writeText("VMBY1D4AOFOR")}
                        >
                          <svg width="16" height="16" fill="none" viewBox="0 0 24 24"><rect x="8" y="8" width="12" height="12" rx="2" stroke="currentColor" strokeWidth="2"/><rect x="4" y="4" width="12" height="12" rx="2" fill="none" stroke="currentColor" strokeWidth="2"/></svg>
                          Copiar
                        </button>
                      </div>
                      <ol start={7} className="list-decimal pl-6 space-y-2 mt-3 text-gray-700">
                        <li>Em produtos, mantendo como "Todos os produtos".</li>
                        <li>Em eventos, selecione os 6 últimos:<br/>- Chargeback<br/>- Compra aprovada<br/>- Reembolso<br/>- Assinatura Cancelada<br/>- Assinatura Renovada<br/>- Assinatura Atrasada</li>
                        <li>Por fim, clique em criar na Kirvano.</li>
                        <li>Clique em salvar no botão abaixo:</li>
                      </ol>
                    </div>
                    <div className="flex justify-end pt-2">
                      <Button className="bg-[#8B5CF6] hover:bg-[#A084E8] text-white px-8 py-2 rounded-lg font-bold shadow" onClick={() => setOpenKirvano(false)}>
                        Salvar
                      </Button>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
              {/* Modal Lastlink */}
              <Dialog open={openLastlink} onOpenChange={setOpenLastlink}>
                <DialogContent hideDefaultClose className="max-w-xl w-full bg-white text-gray-900 p-0 rounded-[2.5rem] shadow-2xl border border-gray-200 flex flex-col" style={{ maxHeight: '90vh', overflowY: 'auto' }}>
                  <div className="flex items-center justify-between px-8 pt-6 pb-2 border-b border-gray-100">
                    <DialogTitle className="text-2xl font-bold text-[#8B5CF6]">Integrar Last Link</DialogTitle>
                    <button onClick={() => setOpenLastlink(false)} className="text-gray-400 hover:text-gray-700 p-2 rounded-full focus:outline-none">
                      <X size={22} />
                    </button>
                  </div>
                  <div className="space-y-6 text-base max-h-[70vh] overflow-y-auto px-8 pb-6 pt-2">
                    <div className="bg-gray-50 rounded-2xl p-6 mb-2 border border-gray-100">
                      <b className="block mb-3 text-lg text-gray-900">Você está criando a comunicação entre a LastLink e a MaxApp...</b>
                      <ol className="list-decimal pl-6 space-y-2 text-gray-700">
                        <li>No menu lateral da página inicial da LastLink, clique em "Produtos".</li>
                        <li>Selecione o produto.</li>
                        <li>Clique em "Integrações".</li>
                        <li>Procure por "LastLink - Webhook" e clique em "Ativar/Editar"</li>
                        <li>Clique em "Novo Webhook".</li>
                        <li>Em nome, escreva appmax.</li>
                        <li>Em URL, insira a seguinte URL:</li>
                      </ol>
                      <div className="flex items-center gap-2 mt-3">
                        <input
                          type="text"
                          className="flex-1 rounded border px-3 py-2 text-gray-900 bg-white text-sm font-mono outline-none border-gray-200"
                          value="https://api.appmax.com/api/webhook/lastlink"
                          readOnly
                        />
                        <button
                          type="button"
                          className="text-xs px-3 py-2 bg-[#8B5CF6] text-white rounded-lg hover:bg-[#A084E8] border-none transition flex items-center gap-1"
                          onClick={() => navigator.clipboard.writeText("https://api.appmax.com/api/webhook/lastlink")}
                        >
                          <svg width="16" height="16" fill="none" viewBox="0 0 24 24"><rect x="8" y="8" width="12" height="12" rx="2" stroke="currentColor" strokeWidth="2"/><rect x="4" y="4" width="12" height="12" rx="2" fill="none" stroke="currentColor" strokeWidth="2"/></svg>
                          Copiar
                        </button>
                      </div>
                      <div className="mt-4">
                        <label className="block text-sm font-semibold mb-1">Token</label>
                        <input
                          type="text"
                          className="w-full rounded border px-3 py-2 text-gray-900 bg-white outline-none border-gray-200"
                          placeholder="Cole o token aqui..."
                        />
                      </div>
                      <ol start={9} className="list-decimal pl-6 space-y-2 mt-3 text-gray-700">
                        <li>Selecione os 10 eventos abaixo:<br/>-Pagamento aprovado<br/>-Pagamento estornado<br/>-Pagamento reembolsado<br/>-Pagamento cancelado<br/>-Assinatura criada<br/>-Assinatura cancelada<br/>-Assinatura renovada<br/>-Assinatura bloqueada (limite)<br/>-Acesso concedido<br/>-Acesso removido</li>
                        <li>Por fim, clique em "Salvar".</li>
                        <li>Se tudo der certo, você verá uma mensagem de sucesso.</li>
                      </ol>
                      <div className="mt-2 text-xs text-red-500 font-semibold">OBS: Repita esse processo para todos os seus produtos.</div>
                    </div>
                    <div className="flex justify-end pt-2">
                      <Button className="bg-[#8B5CF6] hover:bg-[#A084E8] text-white px-8 py-2 rounded-lg font-bold shadow" onClick={() => setOpenLastlink(false)}>
                        Salvar
                      </Button>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            </div>
          </main>
        )}
        {selectedMenu === 'integracoes' && selectedSub === 'WhatsApp' && (
          <main className="flex-1 flex flex-col items-stretch justify-start py-8 px-6 relative transition-all duration-300">
            <div className="flex-1 flex flex-col gap-6 max-w-7xl mx-auto w-full">
              {/* Cabeçalho */}
              <div className="flex items-center gap-3 mb-2">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M17.472 14.382c-.297-.149-1.758-1.089-2.03-1.213-.273-.124-.471-.187-.67.187-.197.373-.771 1.213-.945 1.463-.173.249-.347.311-.644.161-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.056-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" fill="#25D366"/>
                </svg>
                <div>
                  <h1 className="text-3xl font-bold text-white">WhatsApp</h1>
                  <p className="text-gray-400 text-sm">Gerencie suas conexões e templates de mensagens</p>
                </div>
              </div>

              {/* Cards de Resumo - Só aparece quando houver sessões */}
              {sessoes.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="bg-gradient-to-br from-[#181A2A] to-[#23244A] border border-[#2B254A] rounded-xl p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-gray-400 text-sm mb-1">Total</p>
                        <p className="text-2xl font-bold text-white">{sessoes.length}</p>
                      </div>
                      <div className="w-10 h-10 rounded-lg bg-[#23244A] flex items-center justify-center">
                        <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" className="text-gray-400">
                          <rect x="5" y="2" width="14" height="20" rx="2" ry="2"/>
                        </svg>
                      </div>
                    </div>
                  </div>
                  <div className="bg-gradient-to-br from-[#181A2A] to-[#23244A] border border-[#2B254A] rounded-xl p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-gray-400 text-sm mb-1">Conectado</p>
                        <p className="text-2xl font-bold text-white">{sessoes.filter(s => s.status === 'conectado').length}</p>
                      </div>
                      <div className="w-10 h-10 rounded-lg bg-[#23244A] flex items-center justify-center">
                        <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" className="text-green-400">
                          <path d="M5 13l4 4L19 7"/>
                        </svg>
                      </div>
                    </div>
                  </div>
                  <div className="bg-gradient-to-br from-[#181A2A] to-[#23244A] border border-[#FFD700] rounded-xl p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-gray-400 text-sm mb-1">Pendente</p>
                        <p className="text-2xl font-bold text-white">{sessoes.filter(s => s.status === 'iniciando' || s.status === 'pendente').length}</p>
                      </div>
                      <div className="w-10 h-10 rounded-lg bg-[#23244A] flex items-center justify-center border border-[#FFD700]">
                        <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" className="text-[#FFD700]">
                          <rect x="5" y="2" width="14" height="20" rx="2" ry="2"/>
                        </svg>
                      </div>
                    </div>
                  </div>
                  <div className="bg-gradient-to-br from-[#181A2A] to-[#23244A] border border-red-500 rounded-xl p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-gray-400 text-sm mb-1">Desconectado</p>
                        <p className="text-2xl font-bold text-white">{sessoes.filter(s => s.status === 'desconectado').length}</p>
                      </div>
                      <div className="w-10 h-10 rounded-lg bg-[#23244A] flex items-center justify-center border border-red-500">
                        <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" className="text-red-400">
                          <rect x="5" y="2" width="14" height="20" rx="2" ry="2"/>
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Abas e Botão Nova Sessão */}
              <div className="flex items-center justify-between gap-4">
                <div className="flex gap-2">
                  <button
                    onClick={() => setWhatsappTab("sessoes")}
                    className={`px-6 py-3 rounded-xl font-semibold text-base transition-all flex items-center gap-2 ${
                      whatsappTab === "sessoes"
                        ? 'bg-[#6338bd] text-white border-2 border-[#a884fa] shadow-lg'
                        : 'bg-[#181A2A] text-gray-300 border border-[#2B254A] hover:bg-[#23244A]'
                    }`}
                  >
                    <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                      <rect x="5" y="2" width="14" height="20" rx="2" ry="2"/>
                      <path d="M12 18h.01"/>
                    </svg>
                    Sessões {sessoes.length > 0 && <span className="ml-1 text-sm">({sessoes.length})</span>}
                  </button>
                  <button
                    onClick={() => setWhatsappTab("templates")}
                    className={`px-6 py-3 rounded-xl font-semibold text-base transition-all flex items-center gap-2 ${
                      whatsappTab === "templates"
                        ? 'bg-[#6338bd] text-white border-2 border-[#a884fa] shadow-lg'
                        : 'bg-[#181A2A] text-gray-300 border border-[#2B254A] hover:bg-[#23244A]'
                    }`}
                  >
                    <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                      <path d="M14 2v6h6M16 13H8M16 17H8M10 9H8"/>
                    </svg>
                    Templates
                  </button>
                </div>
                <button
                  onClick={() => setOpenNovaSessaoModal(true)}
                  className="px-4 py-2 bg-gradient-to-r from-[#8B5CF6] to-[#A084E8] text-white font-semibold rounded-xl hover:from-[#7C4AE8] hover:to-[#9069E8] transition-all shadow-lg flex items-center gap-2"
                >
                  <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path d="M12 5v14M5 12h14"/>
                  </svg>
                  Nova Sessão
                </button>
              </div>
              {/* Conteúdo Principal - Sessões */}
              {whatsappTab === "sessoes" && (
                <div className="flex-1 flex gap-6">
                  {/* Coluna Esquerda - Lista de Sessões */}
                  <div className="flex-1 flex flex-col gap-6">
                    {sessoes.length === 0 ? (
                    <>
                      {/* Área de Conteúdo Principal Vazio */}
                      <div className="flex-1 flex flex-col items-center justify-center bg-gradient-to-br from-[#181A2A] to-[#23244A] border border-[#2B254A] rounded-2xl p-12 min-h-[400px]">
                        <div className="flex flex-col items-center justify-center text-center max-w-md">
                          <div className="mb-6">
                            <svg width="80" height="80" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5" className="text-white">
                              <rect x="5" y="2" width="14" height="20" rx="2" ry="2"/>
                              <path d="M12 18h.01"/>
                            </svg>
                          </div>
                          <h2 className="text-3xl font-bold text-white mb-3">Nenhuma sessão criada</h2>
                          <p className="text-gray-300 text-lg mb-8">Conecte seu primeiro número do WhatsApp para começar a enviar mensagens automáticas</p>
                          <button 
                            onClick={() => setOpenNovaSessaoModal(true)}
                            className="px-6 py-3 bg-gradient-to-r from-[#8B5CF6] to-[#A084E8] text-white font-semibold rounded-xl hover:from-[#7C4AE8] hover:to-[#9069E8] transition-all shadow-lg flex items-center gap-2"
                          >
                            <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                              <path d="M12 5v14M5 12h14"/>
                            </svg>
                            Criar Primeira Sessão
                          </button>
                        </div>
                      </div>
                      {/* Seção "Como começar?" */}
                      <div className="bg-gradient-to-br from-[#181A2A] to-[#23244A] border border-[#2B254A] rounded-2xl p-6">
                        <div className="flex items-center gap-2 mb-4">
                          <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" className="text-[#a884fa]">
                            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
                          </svg>
                          <h3 className="text-xl font-semibold text-white">Como começar?</h3>
                        </div>
                        <ul className="space-y-2">
                          <li className="flex items-start gap-2 text-[#a884fa]">
                            <span className="text-[#a884fa] font-bold mt-1">&gt;</span>
                            <span className="text-gray-300">Crie uma sessão e escaneie o QR Code com seu WhatsApp</span>
                          </li>
                          <li className="flex items-start gap-2 text-[#a884fa]">
                            <span className="text-[#a884fa] font-bold mt-1">&gt;</span>
                            <span className="text-gray-300">Configure templates de mensagens para diferentes eventos</span>
                          </li>
                          <li className="flex items-start gap-2 text-[#a884fa]">
                            <span className="text-[#a884fa] font-bold mt-1">&gt;</span>
                            <span className="text-gray-300">Mensagens automáticas serão enviadas quando os eventos ocorrerem</span>
                          </li>
                        </ul>
                      </div>
                    </>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {sessoes.map((sessao) => (
                        <div 
                          key={sessao.id} 
                          className="bg-gradient-to-br from-[#181A2A] to-[#23244A] border border-[#2B254A] rounded-xl p-5 hover:border-[#8B5CF6] transition-all relative"
                        >
                          <div className="flex items-start justify-between mb-3">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 rounded-lg bg-[#23244A] flex items-center justify-center flex-shrink-0">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                  <path d="M17.472 14.382c-.297-.149-1.758-1.089-2.03-1.213-.273-.124-.471-.187-.67.187-.197.373-.771 1.213-.945 1.463-.173.249-.347.311-.644.161-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.056-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" fill="#25D366"/>
                                </svg>
                              </div>
                              <div className="flex-1">
                                <h3 className="text-white font-semibold">{sessao.nome}</h3>
                                {sessao.status === 'iniciando' && (
                                  <div className="flex items-center gap-2 mt-1">
                                    <span className="text-[#FFD700] text-sm">Iniciando...</span>
                                    <svg className="animate-spin" width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                      <path d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" strokeLinecap="round"/>
                                      <path d="M12 3v3m0 12v3m9-9h-3M6 12H3" strokeLinecap="round"/>
                                    </svg>
                                  </div>
                                )}
                                {sessao.status === 'conectado' && (
                                  <div className="flex items-center gap-2 mt-1">
                                    <span className="text-[#25D366] text-sm font-medium">Conectado</span>
                                    <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                    </svg>
                                  </div>
                                )}
                                {sessao.status === 'pendente' && (
                                  <div className="flex items-center gap-2 mt-1">
                                    <span className="text-yellow-400 text-sm">Pendente</span>
                                  </div>
                                )}
                                {sessao.status === 'desconectado' && (
                                  <div className="flex items-center gap-2 mt-1">
                                    <span className="text-red-400 text-sm">Desconectado</span>
                                  </div>
                                )}
                              </div>
                            </div>
                            <div className="relative menu-dropdown">
                              <button 
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setMenuAberto(menuAberto === sessao.id ? null : sessao.id);
                                }}
                                className="text-gray-400 hover:text-white transition-colors"
                              >
                                <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                  <circle cx="12" cy="12" r="1"/>
                                  <circle cx="12" cy="5" r="1"/>
                                  <circle cx="12" cy="19" r="1"/>
                                </svg>
                              </button>
                              {menuAberto === sessao.id && (
                                <div className="absolute right-0 top-8 bg-gradient-to-br from-[#181A2A] to-[#23244A] border border-[#2B254A] rounded-xl shadow-xl py-2 min-w-[200px] z-50 menu-dropdown">
                                  <button
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      setMenuAberto(null);
                                      setSessaoVincularProdutos(sessao.id);
                                      setOpenVincularProdutosModal(true);
                                    }}
                                    className="w-full px-4 py-2 text-left text-gray-300 hover:bg-[#23244A] transition-colors flex items-center gap-2"
                                  >
                                    <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                      <path d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/>
                                      <path d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
                                    </svg>
                                    Configurar Produtos
                                  </button>
                                  <button
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      setMenuAberto(null);
                                      setSessaoConectando(sessao.id);
                                      setOpenConectarModal(true);
                                      setTentativaQR(1);
                                      setQrCodeGerado(false);
                                      // Gerar ou usar QR Code existente para a sessão
                                      if (!qrCodeData[sessao.id]) {
                                        const qrCodeValue = `WHATSAPP_SESSION_${sessao.id}_${Date.now()}_${Math.random().toString(36).substring(7)}`;
                                        setQrCodeData({
                                          ...qrCodeData,
                                          [sessao.id]: qrCodeValue
                                        });
                                      }
                                      setTimeout(() => {
                                        setQrCodeGerado(true);
                                        // Iniciar simulação de conexão após 5 segundos
                                        setTimeout(() => {
                                          if (!simulandoConexao[sessao.id]) {
                                            setSimulandoConexao({
                                              ...simulandoConexao,
                                              [sessao.id]: true
                                            });
                          // Simular conexão após 3 segundos
                          setTimeout(() => {
                            setSessoes(prevSessoes => prevSessoes.map(s => 
                              s.id === sessao.id ? {...s, status: 'conectado'} : s
                            ));
                                              setOpenConectarModal(false);
                                              setSessaoConectando(null);
                                              setQrCodeGerado(false);
                                              setSimulandoConexao({
                                                ...simulandoConexao,
                                                [sessao.id]: false
                                              });
                                              // Mostrar modal de sucesso
                                              setSessaoConectadaNome(sessao.nome);
                                              setShowConexaoSucesso(true);
                                            }, 3000);
                                          }
                                        }, 5000);
                                      }, 1500);
                                    }}
                                    className="w-full px-4 py-2 text-left text-gray-300 hover:bg-[#23244A] transition-colors flex items-center gap-2"
                                  >
                                    <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                      <rect x="3" y="3" width="18" height="18" rx="2"/>
                                      <rect x="7" y="7" width="10" height="10"/>
                                      <path d="M7 3v6M17 15v6M3 7h6M15 17h6"/>
                                    </svg>
                                    Ver QR Code
                                  </button>
                                  <button
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      setMenuAberto(null);
                                      // Reiniciar sessão - resetar completamente
                                      setSessoes(sessoes.map(s => 
                                        s.id === sessao.id ? {...s, status: 'iniciando'} : s
                                      ));
                                      // Limpar QR Code da sessão
                                      const novosQrCodes = { ...qrCodeData };
                                      delete novosQrCodes[sessao.id];
                                      setQrCodeData(novosQrCodes);
                                      // Limpar estados de conexão
                                      if (sessaoAguardandoQR === sessao.id) {
                                        setSessaoAguardandoQR(null);
                                        setTentativaQRDireita(1);
                                        setQrCodeGeradoDireita(false);
                                      }
                                      if (sessaoConectando === sessao.id) {
                                        setSessaoConectando(null);
                                        setQrCodeGerado(false);
                                      }
                                      // Limpar simulação de conexão
                                      const novasSimulacoes = { ...simulandoConexao };
                                      delete novasSimulacoes[sessao.id];
                                      setSimulandoConexao(novasSimulacoes);
                                    }}
                                    className="w-full px-4 py-2 text-left text-gray-300 hover:bg-[#23244A] transition-colors flex items-center gap-2"
                                  >
                                    <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                      <path d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/>
                                    </svg>
                                    Reiniciar Sessão
                                  </button>
                                  <div className="border-t border-[#2B254A] my-1"></div>
                                  <button
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      setMenuAberto(null);
                                      setSessaoParaDeletar(sessao.id);
                                      setOpenDeletarSessaoModal(true);
                                    }}
                                    className="w-full px-4 py-2 text-left text-red-400 hover:bg-[#23244A] transition-colors flex items-center gap-2"
                                  >
                                    <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                      <path d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/>
                                    </svg>
                                    Deletar
                                  </button>
                                </div>
                              )}
                            </div>
                          </div>
                          {sessao.status === 'iniciando' && (
                            <p className="text-gray-400 text-sm mb-3">Carregando...</p>
                          )}
                          <div className="flex items-center justify-between mt-4 pt-4 border-t border-[#2B254A]">
                            <span className="text-gray-400 text-xs">Criado {sessao.dataCriacao}</span>
                            <button 
                              onClick={(e) => {
                                e.stopPropagation();
                                setSessaoVincularProdutos(sessao.id);
                                setOpenVincularProdutosModal(true);
                              }}
                              className="text-[#8B5CF6] text-sm hover:text-[#A084E8] transition-colors"
                            >
                              {produtosVinculados[sessao.id] !== undefined && produtosVinculados[sessao.id].length === 0
                                ? "Nenhum produto vinculado"
                                : "Vincular produtos"}
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                  </div>
                  
                  {/* Coluna Direita - Selecione uma sessão ou Gerando QR Code */}
                  {sessoes.length > 0 && (
                    <div className="w-80 flex-shrink-0">
                      {sessaoAguardandoQR && sessoes.find(s => s.id === sessaoAguardandoQR) ? (
                        <div className="bg-gradient-to-br from-[#181A2A] to-[#23244A] border border-[#2B254A] rounded-2xl p-6 flex flex-col">
                          {/* Cabeçalho */}
                          <div className="flex items-center justify-between mb-6">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 rounded-lg bg-[#25D366]/20 flex items-center justify-center">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                  <rect x="3" y="3" width="7" height="7" rx="1" fill="#25D366" stroke="#25D366" strokeWidth="1.5"/>
                                  <rect x="14" y="3" width="7" height="7" rx="1" fill="#25D366" stroke="#25D366" strokeWidth="1.5"/>
                                  <rect x="3" y="14" width="7" height="7" rx="1" fill="#25D366" stroke="#25D366" strokeWidth="1.5"/>
                                  <rect x="11" y="11" width="3" height="3" fill="#25D366"/>
                                  <rect x="15" y="11" width="1" height="1" fill="#25D366"/>
                                  <rect x="11" y="15" width="1" height="1" fill="#25D366"/>
                                  <rect x="17" y="15" width="1" height="1" fill="#25D366"/>
                                  <rect x="15" y="17" width="1" height="1" fill="#25D366"/>
                                </svg>
                              </div>
                              <div>
                                <h3 className="text-white font-semibold text-lg">Conectar WhatsApp</h3>
                                <p className="text-sm text-gray-400 mt-1">
                                  {sessoes.find(s => s.id === sessaoAguardandoQR)?.nome || ''}
                                </p>
                              </div>
                            </div>
                            <button
                              onClick={() => {
                                setSessaoAguardandoQR(null);
                                setTentativaQRDireita(1);
                                setQrCodeGeradoDireita(false);
                              }}
                              className="text-gray-400 hover:text-white transition-colors p-1 rounded-lg hover:bg-[#2B254A]"
                            >
                              <X size={20} />
                            </button>
                          </div>
                          
                          {/* Conteúdo - Loading ou QR Code */}
                          {!qrCodeGeradoDireita ? (
                            <div className="flex-1 flex flex-col items-center justify-center py-8">
                              <div className="relative mb-6">
                                <div className="w-24 h-24 border-4 border-[#8B5CF6] border-t-transparent rounded-full animate-spin"></div>
                              </div>
                              <p className="text-white text-lg font-semibold mb-2">Gerando QR Code...</p>
                              <p className="text-gray-400 text-sm">(tentativa {tentativaQRDireita}/10)</p>
                            </div>
                          ) : (
                            <div className="flex-1 flex flex-col items-center justify-start overflow-y-auto">
                              {/* QR Code */}
                              <div className="flex flex-col items-center mb-6">
                                <div className="w-full max-w-[240px] bg-white p-4 rounded-xl mb-6 flex items-center justify-center">
                                  {sessaoAguardandoQR && qrCodeData[sessaoAguardandoQR] ? (
                                    <QRCodeDisplay
                                      value={qrCodeData[sessaoAguardandoQR]}
                                      size={240}
                                      level="H"
                                    />
                                  ) : (
                                    <div className="w-[240px] h-[240px] flex items-center justify-center">
                                      <div className="w-16 h-16 border-4 border-[#8B5CF6] border-t-transparent rounded-full animate-spin"></div>
                                    </div>
                                  )}
                                </div>
                                
                                {/* Status de Conexão */}
                                {sessaoAguardandoQR && simulandoConexao[sessaoAguardandoQR] && (
                                  <div className="w-full mb-4 p-4 bg-gradient-to-r from-[#25D366]/20 to-[#25D366]/10 border border-[#25D366]/30 rounded-xl">
                                    <div className="flex items-center gap-3">
                                      <div className="w-8 h-8 rounded-full bg-[#25D366] flex items-center justify-center">
                                        <svg className="w-5 h-5 text-white animate-pulse" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                                        </svg>
                                      </div>
                                      <div>
                                        <p className="text-[#25D366] font-semibold text-sm">Conectando...</p>
                                        <p className="text-[#25D366]/80 text-xs">Aguarde enquanto verificamos a conexão</p>
                                      </div>
                                    </div>
                                  </div>
                                )}
                                
                                {/* Instruções */}
                                <h3 className="text-white font-semibold text-lg mb-4">Escaneie o QR Code</h3>
                                <ol className="space-y-2 text-gray-300 text-sm text-left w-full mb-6">
                                  <li className="flex items-start gap-2">
                                    <span className="text-[#8B5CF6] font-bold mt-0.5">1.</span>
                                    <span>Abra o WhatsApp no celular</span>
                                  </li>
                                  <li className="flex items-start gap-2">
                                    <span className="text-[#8B5CF6] font-bold mt-0.5">2.</span>
                                    <span>Toque em Menu ou Configurações</span>
                                  </li>
                                  <li className="flex items-start gap-2">
                                    <span className="text-[#8B5CF6] font-bold mt-0.5">3.</span>
                                    <span>Toque em Aparelhos conectados</span>
                                  </li>
                                  <li className="flex items-start gap-2">
                                    <span className="text-[#8B5CF6] font-bold mt-0.5">4.</span>
                                    <span>Toque em Conectar aparelho</span>
                                  </li>
                                  <li className="flex items-start gap-2">
                                    <span className="text-[#8B5CF6] font-bold mt-0.5">5.</span>
                                    <span>Aponte o celular para esta tela</span>
                                  </li>
                                </ol>
                                
                                {/* Botão Atualizar QR Code */}
                                <button
                      onClick={() => {
                        if (!sessaoAguardandoQR) return;
                        setQrCodeGeradoDireita(false);
                        setTentativaQRDireita(tentativaQRDireita < 10 ? tentativaQRDireita + 1 : 1);
                        // Gerar novo QR Code
                        const qrCodeValue = `WHATSAPP_SESSION_${sessaoAguardandoQR}_${Date.now()}_${Math.random().toString(36).substring(7)}`;
                        setQrCodeData({
                          ...qrCodeData,
                          [sessaoAguardandoQR]: qrCodeValue
                        });
                        setTimeout(() => {
                          setQrCodeGeradoDireita(true);
                        }, 1500);
                      }}
                                  className="w-full px-4 py-2 bg-gradient-to-r from-[#181A2A] to-[#23244A] border border-[#2B254A] text-white font-semibold rounded-lg hover:bg-[#23244A] transition-all shadow-lg flex items-center justify-center gap-2"
                                >
                                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                                  </svg>
                                  Atualizar QR Code
                                </button>
                              </div>
                            </div>
                          )}
                          
                          {/* Seção Dica - Só aparece quando QR Code foi gerado */}
                          {qrCodeGeradoDireita && (
                            <div className="mt-6 pt-6 border-t border-[#2B254A]">
                              <div className="bg-gradient-to-br from-[#25D366]/10 to-[#25D366]/5 border border-[#25D366]/30 rounded-xl p-4">
                                <div className="flex items-start gap-2">
                                  <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" className="text-[#25D366] flex-shrink-0 mt-0.5">
                                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
                                  </svg>
                                  <div>
                                    <p className="text-[#25D366] font-semibold text-sm mb-1">Dica</p>
                                    <p className="text-[#25D366]/90 text-xs">
                                      Após conectar, mensagens serão enviadas automaticamente quando os eventos ocorrerem nos produtos atribuídos.
                                    </p>
                                  </div>
                                </div>
                              </div>
                            </div>
                          )}
                        </div>
                      ) : (
                        sessoes.some(s => s.status === 'conectado') ? (
                          <div className="bg-gradient-to-br from-[#181A2A] to-[#23244A] border-2 border-dashed border-[#25D366]/30 rounded-2xl p-8 flex flex-col items-center justify-center text-center min-h-[300px]">
                            <div className="w-20 h-20 rounded-full bg-[#0D4F3C] border-2 border-[#0D4F3C] flex items-center justify-center mb-6">
                              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M17.472 14.382c-.297-.149-1.758-1.089-2.03-1.213-.273-.124-.471-.187-.67.187-.197.373-.771 1.213-.945 1.463-.173.249-.347.311-.644.161-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.056-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" fill="#25D366"/>
                              </svg>
                            </div>
                            <h3 className="text-white font-semibold text-xl mb-3">Aguardando nova sessão</h3>
                            <p className="text-gray-400 text-sm leading-relaxed max-w-sm">
                              Crie uma sessão e o QR Code aparecerá automaticamente aqui para conexão
                            </p>
                        </div>
                      ) : (
                        <div className="bg-gradient-to-br from-[#181A2A] to-[#23244A] border border-[#25D366] rounded-2xl p-6 flex flex-col items-center justify-center text-center">
                          <div className="w-16 h-16 rounded-full bg-[#25D366] flex items-center justify-center mb-4">
                            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <path d="M17.472 14.382c-.297-.149-1.758-1.089-2.03-1.213-.273-.124-.471-.187-.67.187-.197.373-.771 1.213-.945 1.463-.173.249-.347.311-.644.161-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.056-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" fill="white"/>
                            </svg>
                          </div>
                          <h3 className="text-white font-semibold text-lg mb-2">Selecione uma sessão</h3>
                          <p className="text-gray-400 text-sm leading-relaxed">
                            Clique em "Ver QR Code" em qualquer sessão para conectar seu WhatsApp
                          </p>
                        </div>
                        )
                      )}
                    </div>
                  )}
                </div>
              )}
              {/* Conteúdo Principal - Templates */}
              {whatsappTab === "templates" && (
                <div className="flex-1 flex flex-col bg-gradient-to-br from-[#181A2A] to-[#23244A] border border-[#2B254A] rounded-2xl p-5 overflow-y-auto">
                  {/* Cabeçalho */}
                  <div className="flex items-center justify-between mb-5">
                    <div>
                      <h2 className="text-xl font-bold text-white mb-1">Templates de Mensagens</h2>
                      <p className="text-gray-400 text-xs">Configure mensagens automáticas para cada tipo de evento</p>
                    </div>
                    {sessoes.filter(s => s.status === 'conectado').length > 0 && (
                    <button
                      onClick={() => {
                        setCategoriaTemplate("pagamento_confirmado");
                        setMensagemTemplate("");
                        setSessaoTemplate(sessoes.length > 0 ? sessoes[0].id : "");
                          setTipoEnvioTemplate("texto");
                          setArquivoTemplate(null);
                          setImagemTemplate(null);
                        setAClienteTemplate(true);
                          setAAdminTemplate(false);
                          setDelayTemplate("0");
                          setPreviewTab("edit");
                        setOpenNovoTemplateModal(true);
                      }}
                      className="px-4 py-2 bg-gradient-to-r from-[#8B5CF6] to-[#A084E8] text-white text-sm font-semibold rounded-lg hover:from-[#7C4AE8] hover:to-[#9069E8] transition-all shadow-lg flex items-center gap-1.5"
                    >
                      <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                        <path d="M12 5v14M5 12h14"/>
                      </svg>
                      Novo Template
                    </button>
                    )}
                    </div>
                    
                  {/* Estado vazio quando não há sessões conectadas */}
                  {sessoes.filter(s => s.status === 'conectado').length === 0 ? (
                    <div className="flex-1 flex flex-col items-center justify-center bg-gradient-to-br from-[#181A2A] to-[#23244A] border border-[#2B254A] rounded-2xl p-12 min-h-[400px]">
                      <div className="flex flex-col items-center justify-center text-center max-w-md">
                        <div className="w-12 h-12 rounded-full bg-[#3B82F6] flex items-center justify-center mb-4">
                          <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" className="text-white">
                            <path d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
                          </svg>
                        </div>
                        <p className="text-white text-lg">
                          Você precisa conectar uma sessão do WhatsApp antes de criar templates. Vá para a aba <span className="font-semibold">"Sessões"</span> para conectar um número.
                        </p>
                      </div>
                    </div>
                  ) : (
                    /* Lista de Templates por Categoria */
                  <div className="space-y-4">
                    {[
                      { key: "pagamento_confirmado", nome: "Pagamento Confirmado", descricao: "Mensagem enviada quando o pagamento é aprovado", icon: "✓", color: "#25D366" },
                      { key: "entrega_produto", nome: "Entrega de Produto", descricao: "Mensagem com link do produto após pagamento confirmado", icon: "📦", color: "#8B6914" },
                      { key: "pagamento_pendente", nome: "Pagamento Pendente", descricao: "Mensagem enviada enquanto aguarda confirmação", icon: "⏳", color: "#FFA500" },
                      { key: "pagamento_falhou", nome: "Pagamento Falhou", descricao: "Mensagem enviada quando o pagamento é recusado", icon: "✕", color: "#EF4444" },
                      { key: "pagamento_reembolsado", nome: "Pagamento Reembolsado", descricao: "Mensagem enviada quando há reembolso", icon: "↻", color: "#3B82F6" },
                      { key: "pagamento_expirado", nome: "Pagamento Expirado", descricao: "Mensagem enviada quando o pagamento expira", icon: "⏰", color: "#EF4444" },
                      { key: "pagamento_cancelado", nome: "Pagamento Cancelado", descricao: "Mensagem enviada quando o pagamento é cancelado", icon: "🚫", color: "#EF4444" }
                    ].map((categoria) => {
                      // Filtrar templates que têm sessão válida
                      const templatesCategoria = templates.filter(t => {
                        if (t.categoria !== categoria.key) return false;
                        const sessao = sessoes.find(s => s.id === t.sessaoId);
                        return sessao !== undefined;
                      });
                      const templatesAtivos = templatesCategoria.filter(t => t.ativo).length;
                      const expandido = categoriasExpandidas[categoria.key];
                      
                      return (
                        <div key={categoria.key} className="bg-[#23244A] border border-[#2B254A] rounded-lg overflow-hidden">
                          {/* Cabeçalho da Categoria */}
                          <button
                            onClick={() => setCategoriasExpandidas({...categoriasExpandidas, [categoria.key]: !expandido})}
                            className="w-full px-4 py-3 flex items-center justify-between hover:bg-[#2B254A]/50 transition-colors"
                          >
                            <div className="flex items-center gap-3 flex-1 text-left">
                              <div className="text-lg">{categoria.icon}</div>
                              <div className="flex-1">
                                <div className="flex items-center gap-2">
                                  <h3 className="text-purple-300 font-semibold text-sm">{categoria.nome}</h3>
                                  {templatesCategoria.length > 0 && (
                                    <span className="text-gray-400 text-xs">{templatesCategoria.length}</span>
                                  )}
                                </div>
                                <p className="text-gray-400 text-[10px] mt-0.5 leading-tight">{categoria.descricao}</p>
                              </div>
                            </div>
                            <div className="flex items-center gap-2.5">
                              {templatesAtivos > 0 && (
                                <span className="px-2 py-0.5 bg-[#25D366]/20 text-[#25D366] text-[10px] font-semibold rounded-full border border-[#25D366]/30">
                                  {templatesAtivos} ativos
                                </span>
                              )}
                              <svg 
                                width="16" 
                                height="16" 
                                fill="none" 
                                viewBox="0 0 24 24" 
                                stroke="currentColor" 
                                strokeWidth="2"
                                className={`text-gray-400 transition-transform ${expandido ? 'rotate-180' : ''}`}
                              >
                                <path d="M19 9l-7 7-7-7"/>
                              </svg>
                            </div>
                          </button>

                          {/* Conteúdo da Categoria */}
                          {expandido && (
                            <div className="px-4 py-3 border-t border-[#2B254A]">
                              {templatesCategoria.length === 0 ? (
                                <div className="text-center py-6">
                                  <p className="text-gray-400 text-xs">Nenhum template criado para esta categoria</p>
                                </div>
                              ) : (
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                  {templatesCategoria.map((template) => {
                                    const sessao = sessoes.find(s => s.id === template.sessaoId);
                                    // Se não encontrar a sessão, não renderizar o template
                                    if (!sessao) return null;
                                    // Formatar mensagem para preview
                                    let previewMensagem = template.mensagem;
                                    if (template.categoria !== "entrega_produto") {
                                      // Adiciona bullets nas linhas (exceto primeira linha se for pagamento_confirmado)
                                      const linhas = template.mensagem.split('\n');
                                      previewMensagem = linhas.map((line, idx) => {
                                        const trimmed = line.trim();
                                        if (!trimmed) return line;
                                        // Se já tem bullet ou emoji, mantém
                                        if (trimmed.startsWith('•') || trimmed.startsWith('✨')) return line;
                                        // Primeira linha de pagamento_confirmado não recebe bullet (vai receber emoji depois)
                                        if (idx === 0 && template.categoria === "pagamento_confirmado" && trimmed.includes("Pagamento Confirmado")) {
                                          return trimmed;
                                        }
                                        return `• ${trimmed}`;
                                      }).join('\n');
                                    }
                                    
                                    return (
                                      <div key={template.id} className="bg-[#181A2A] border-2 border-[#8B5CF6] rounded-xl p-5" style={{ width: '443px', minHeight: '266px' }}>
                                        {/* Cabeçalho do Template - Nome da sessão e Toggle */}
                                        <div className="flex items-center justify-between mb-4">
                                          <div className="flex items-center gap-1.5">
                                            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="flex-shrink-0">
                                              <path d="M20 2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h4l4 4 4-4h4c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H6l-2 2V4h16v12z" stroke="white" strokeWidth="1.5" fill="none" strokeLinejoin="round"/>
                                              <path d="M4 16l-2 2v-2" stroke="white" strokeWidth="1.5" fill="none" strokeLinejoin="round" strokeLinecap="round"/>
                      </svg>
                                            <span className="text-white text-sm font-medium">{sessao.nome}</span>
                                          </div>
                                          <div className="flex items-center gap-2">
                                            <label className="relative inline-flex items-center cursor-pointer group">
                                              <input
                                                type="checkbox"
                                                checked={template.ativo}
                                                onChange={() => {
                                                  setTemplates(templates.map(t => 
                                                    t.id === template.id ? {...t, ativo: !t.ativo} : t
                                                  ));
                                                }}
                                                className="sr-only peer"
                                              />
                                              <div className="w-11 h-6 bg-[#2B254A] peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-[#8B5CF6] peer-focus:ring-offset-2 peer-focus:ring-offset-[#181A2A] rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-400 after:border after:rounded-full after:h-5 after:w-5 after:transition-all after:shadow-md peer-checked:bg-[#25D366] peer-checked:border-2 peer-checked:border-[#25D366] border-2 border-[#3B3F5C]"></div>
                                            </label>
                                            <span className={`px-2.5 py-1 text-white text-xs font-semibold rounded-full shadow-sm ${template.ativo ? 'bg-[#25D366]' : 'bg-gray-500'}`}>
                                              {template.ativo ? 'Ativo' : 'Inativo'}
                                            </span>
                                          </div>
                                        </div>
                                        {/* Preview da Mensagem */}
                                        <div className="mb-2 p-2.5 bg-[#0F1117] rounded-xl border border-[#1A1C2E] h-auto max-h-[120px] overflow-hidden">
                                          {template.categoria === "pagamento_confirmado" ? (
                                            <div className="text-white whitespace-pre-wrap leading-relaxed">
                                            {(() => {
                                              let mensagemFormatada = previewMensagem || template.mensagem;
                                                const linhas = mensagemFormatada.split('\n');
                                                
                                                if (linhas.length > 0) {
                                                  let primeiraLinha = linhas[0].trim();
                                                  // Remove bullet se existir
                                                  if (primeiraLinha.startsWith('•')) {
                                                    primeiraLinha = primeiraLinha.substring(1).trim();
                                                  }
                                                  
                                                  // Verifica se já tem emoji (qualquer emoji Unicode)
                                                  const temEmoji = /^[\u{1F300}-\u{1F9FF}]|^[\u{2600}-\u{26FF}]|^[\u{2700}-\u{27BF}]/u.test(primeiraLinha);
                                                  
                                                  // Se não tem emoji e contém "Pagamento Confirmado", adiciona emoji 🎉
                                                  if (!temEmoji && primeiraLinha.includes("Pagamento Confirmado")) {
                                                    linhas[0] = `🎉 ${primeiraLinha}`;
                                                  } else if (!temEmoji) {
                                                    // Se não tem emoji, adiciona 🎉
                                                    linhas[0] = `🎉 ${primeiraLinha}`;
                                                  }
                                                  
                                                  // Limita a exibição para mostrar apenas as primeiras 2-3 linhas
                                                  const primeiraLinhaFormatada = linhas[0];
                                                  const restoMensagem = linhas.slice(1, 3).join('\n');
                                                  const temMaisLinhas = linhas.length > 3;
                                                  
                                                  return (
                                                    <>
                                                      <div className="text-base font-bold mb-1">{primeiraLinhaFormatada}</div>
                                                      {restoMensagem && <div className="text-sm">{restoMensagem}</div>}
                                                      {temMaisLinhas && <div className="text-sm text-gray-400 mt-1">...</div>}
                                                    </>
                                                  );
                                                }
                                                
                                                return mensagemFormatada;
                                              })()}
                                            </div>
                                          ) : (
                                            <div className="text-white text-sm whitespace-pre-wrap leading-relaxed">
                                              {(() => {
                                                let mensagemFormatada = previewMensagem || template.mensagem;
                                                const linhas = mensagemFormatada.split('\n');
                                                
                                                // Limita a exibição para mostrar apenas as primeiras 2-3 linhas
                                                if (linhas.length > 3) {
                                                  const linhasLimitadas = linhas.slice(0, 3).join('\n');
                                                  return (
                                                    <>
                                                      {linhasLimitadas}
                                                      <div className="text-gray-400 mt-1">...</div>
                                                    </>
                                                  );
                                              }
                                              
                                              return mensagemFormatada;
                                            })()}
                                          </div>
                                          )}
                                        </div>

                                        {/* Rodapé - Tags e Botões */}
                                        <div className="space-y-4">
                                          {/* Tags */}
                                          <div className="flex items-center gap-2">
                                            {/* Tag Apenas Texto */}
                                            {template.apenasTexto && (
                                              <div className="flex items-center gap-1.5 px-3.5 py-1.5 bg-[#23244A] border border-[#3B3F5C] rounded-full">
                                                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                  <path d="M17.472 14.382c-.297-.149-1.758-1.089-2.03-1.213-.273-.124-.471-.187-.67.187-.197.373-.771 1.213-.945 1.463-.173.249-.347.311-.644.161-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.056-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" stroke="white" strokeWidth="1.5" fill="none"/>
                                                </svg>
                                                <span className="text-white text-xs font-medium">Apenas Texto</span>
                                              </div>
                                            )}
                                            {/* Tag Cliente */}
                                            {template.aCliente && (
                                              <div className="flex items-center gap-1.5 px-3.5 py-1.5 bg-[#23244A] border border-[#3B3F5C] rounded-full">
                                                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                  <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" stroke="white" strokeWidth="1.5" fill="none"/>
                                                </svg>
                                                <span className="text-white text-xs font-medium">Cliente</span>
                                              </div>
                                            )}
                                          </div>
                                          {/* Botões */}
                                          <div className="flex items-center gap-2">
                                            <button
                                              onClick={() => {
                                                const templateData = templates.find(t => t.id === template.id);
                                                if (templateData) {
                                                  setTemplateEditando(template.id);
                                                  setCategoriaTemplate(templateData.categoria);
                                                  // Se for pagamento_confirmado, usa o texto padrão especificado
                                                  if (templateData.categoria === "pagamento_confirmado") {
                                                    setMensagemTemplate("🎉 *Pagamento Confirmado!*\n\nOlá {{nome}}!\n\nSeu pagamento foi confirmado com sucesso para o produto \"{{produto}}\".\n\n✅ Status: APROVADO\n\n💰 Valor: R$ {{valor}}\n\nObrigado pela sua compra!");
                                                  } else if (templateData.categoria === "entrega_produto") {
                                                    setMensagemTemplate("📦 *Produto Entregue!*\n\nOlá {{nome}}!\n\nSeu produto \"{{produto}}\" está pronto!\n\n🔗 Acesse aqui: {{link}}\n\nAproveite sua compra!");
                                                  } else if (templateData.categoria === "pagamento_pendente") {
                                                    setMensagemTemplate("⏳ *Pagamento Pendente*\n\nOlá {{nome}}!\n\nSeu pagamento está pendente para o produto \"{{produto}}\".\n\n⏱️ Status: AGUARDANDO\n\n💰 Valor: R$ {{valor}}\n\nAssim que o pagamento for confirmado, você receberá uma nova mensagem.");
                                                  } else if (templateData.categoria === "pagamento_falhou") {
                                                    setMensagemTemplate("❌ *Pagamento Recusado*\n\nOlá {{nome}}!\n\nInfelizmente seu pagamento foi recusado para o produto \"{{produto}}\".\n\n❌ Status: RECUSADO\n\n💰 Valor: R$ {{valor}}\n\nPor favor, tente novamente ou entre em contato conosco.");
                                                  } else if (templateData.categoria === "pagamento_reembolsado") {
                                                    setMensagemTemplate("Olá {{nome}}!\n\nO valor referente ao produto \"{{produto}}\" foi reembolsado com sucesso.\n\n\n\n💰 Valor: R$ {{valor}}\n\n🔁 Status: REEMBOLSADO\n\nO estorno pode levar até 3 dias úteis para aparecer na sua conta, dependendo do seu banco.");
                                                  } else if (templateData.categoria === "pagamento_expirado") {
                                                    setMensagemTemplate("Olá {{nome}}!\n\nO pagamento referente ao produto \"{{produto}}\" expirou antes da confirmação.\n\n💰 Valor: R$ {{valor}}\n\n📅 Status: EXPIRADO\n\n\n\nMas relaxa, você pode gerar um novo link e finalizar sua compra agora mesmo.");
                                                  } else if (templateData.categoria === "pagamento_cancelado") {
                                                    setMensagemTemplate("Olá {{nome}}!\n\nO pagamento referente ao produto \"{{produto}}\" foi cancelado.\n\n💰 Valor: R$ {{valor}}\n\n📋 Status: CANCELADO\n\n\n\nCaso tenha ocorrido algum engano, você pode gerar um novo link e tentar novamente.");
                                                  } else {
                                                  setMensagemTemplate(templateData.mensagem);
                                                  }
                                                  setSessaoTemplate(templateData.sessaoId);
                                                  setTipoEnvioTemplate((templateData as any).tipoEnvio || (templateData.apenasTexto ? "texto" : "arquivo"));
                                                  setArquivoTemplate((templateData as any).arquivo || null);
                                                  setImagemTemplate((templateData as any).imagem || null);
                                                  setAClienteTemplate(templateData.aCliente);
                                                  setOpenEditarTemplateModal(true);
                                                }
                                              }}
                                              className="flex-1 px-3 py-2 bg-transparent border border-[#3B3F5C] text-white hover:border-[#4B4F6C] hover:bg-[#1A1C2E]/30 rounded flex items-center justify-center gap-1.5 text-sm font-medium transition-all"
                                            >
                                              <svg width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                                <path d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/>
                                              </svg>
                                              Editar
                                            </button>
                                            <button
                                              onClick={() => {
                                                if (confirm('Tem certeza que deseja deletar este template?')) {
                                                  setTemplates(templates.filter(t => t.id !== template.id));
                                                }
                                              }}
                                              className="p-2 text-red-400 hover:text-red-300 hover:bg-red-400/10 rounded transition-colors"
                                              title="Deletar"
                                            >
                                              <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                                <path d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/>
                                              </svg>
                                            </button>
                                          </div>
                                        </div>
                                      </div>
                                    );
                                  })}
                                </div>
                              )}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                  )}
                </div>
              )}
            </div>
          </main>
        )}
        {/* Modal Nova Sessão WhatsApp */}
        <Dialog open={openNovaSessaoModal} onOpenChange={setOpenNovaSessaoModal}>
          <DialogContent className="max-w-md w-full bg-gradient-to-br from-[#181A2A] to-[#23244A] border border-[#2B254A] rounded-2xl shadow-2xl p-0 flex flex-col" hideDefaultClose>
            {/* Cabeçalho do Modal */}
            <div className="flex items-center justify-between px-6 pt-6 pb-4 border-b border-[#2B254A]">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-[#8B5CF6] to-[#A084E8] flex items-center justify-center">
                  <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" className="text-white">
                    <path d="M12 5v14M5 12h14"/>
                  </svg>
                </div>
                <DialogTitle className="text-xl font-bold text-white m-0">Nova Sessão WhatsApp</DialogTitle>
              </div>
              <button
                onClick={() => {
                  setOpenNovaSessaoModal(false);
                  setNomeSessao("");
                }}
                className="text-gray-400 hover:text-white transition-colors p-1 rounded-lg hover:bg-[#2B254A]"
              >
                <X size={20} />
              </button>
            </div>

            {/* Conteúdo do Modal */}
            <div className="px-6 py-6 space-y-6">
              {/* Descrição */}
              <p className="text-gray-300 text-sm">
                Crie uma nova sessão para conectar um número do WhatsApp
              </p>

              {/* Campo de Entrada */}
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-white">
                  Nome da Sessão <span className="text-red-400">*</span>
                </label>
                <input
                  type="text"
                  value={nomeSessao}
                  onChange={handleNomeSessaoChange}
                  placeholder="Ex: WhatsApp Principal, Vendas, Suporte..."
                  className="w-full px-4 py-3 bg-[#23244A] border border-[#2B254A] rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#8B5CF6] focus:border-[#8B5CF6] transition-all"
                  autoFocus
                />
                <p className="text-xs text-gray-400">
                  Escolha um nome para identificar esta sessão
                </p>
              </div>
            </div>

            {/* Rodapé com Botões */}
            <div className="flex justify-end gap-3 px-6 pb-6 pt-4 border-t border-[#2B254A]">
              <button
                onClick={() => {
                  setOpenNovaSessaoModal(false);
                  setNomeSessao("");
                }}
                className="px-5 py-2 rounded-xl text-gray-300 hover:text-white bg-[#23244A] border border-[#2B254A] hover:bg-[#2B254A] transition-all font-medium"
              >
                Cancelar
              </button>
              <button
                onClick={() => {
                  if (nomeSessao.trim()) {
                    const novaSessao = {
                      id: Date.now().toString(),
                      nome: nomeSessao.trim(),
                      status: 'iniciando' as const,
                      dataCriacao: new Date().toLocaleDateString('pt-BR')
                    };
                    setSessoes([...sessoes, novaSessao]);
                    setSessaoAguardandoQR(novaSessao.id);
                    setTentativaQRDireita(1);
                    setQrCodeGeradoDireita(false);
                    setOpenNovaSessaoModal(false);
                    setNomeSessao("");
                    
                    // Criar templates padrão para a nova sessão
                    const templatesPadrao = [
                      {
                        id: `template_${novaSessao.id}_pagamento_confirmado_${Date.now()}`,
                        categoria: "pagamento_confirmado",
                        sessaoId: novaSessao.id,
                        mensagem: "🎉 *Pagamento Confirmado!*\n\nOlá {{nome}}!\n\nSeu pagamento foi confirmado com sucesso para o produto \"{{produto}}\".\n\n✅ Status: APROVADO\n\n💰 Valor: R$ {{valor}}\n\nObrigado pela sua compra!",
                        ativo: true,
                        apenasTexto: true,
                        aCliente: true
                      },
                      {
                        id: `template_${novaSessao.id}_entrega_produto_${Date.now()}`,
                        categoria: "entrega_produto",
                        sessaoId: novaSessao.id,
                        mensagem: "📦 *Produto Entregue!*\n\nOlá {{nome}}!\n\nSeu produto \"{{produto}}\" está pronto!\n\n🔗 Acesse aqui: {{link}}\n\nAproveite sua compra!",
                        ativo: false,
                        apenasTexto: true,
                        aCliente: true
                      },
                      {
                        id: `template_${novaSessao.id}_pagamento_pendente_${Date.now()}`,
                        categoria: "pagamento_pendente",
                        sessaoId: novaSessao.id,
                        mensagem: "⏳ *Pagamento Pendente*\n\nOlá {{nome}}!\n\nSeu pagamento está pendente para o produto \"{{produto}}\".\n\n⏱️ Status: AGUARDANDO\n\n💰 Valor: R$ {{valor}}\n\nAssim que o pagamento for confirmado, você receberá uma nova mensagem.",
                        ativo: false,
                        apenasTexto: true,
                        aCliente: true
                      },
                      {
                        id: `template_${novaSessao.id}_pagamento_falhou_${Date.now()}`,
                        categoria: "pagamento_falhou",
                        sessaoId: novaSessao.id,
                        mensagem: "❌ *Pagamento Recusado*\n\nOlá {{nome}}!\n\nInfelizmente seu pagamento foi recusado para o produto \"{{produto}}\".\n\n❌ Status: RECUSADO\n\n💰 Valor: R$ {{valor}}\n\nPor favor, tente novamente ou entre em contato conosco.",
                        ativo: false,
                        apenasTexto: true,
                        aCliente: true
                      },
                      {
                        id: `template_${novaSessao.id}_pagamento_reembolsado_${Date.now()}`,
                        categoria: "pagamento_reembolsado",
                        sessaoId: novaSessao.id,
                        mensagem: "Olá {{nome}}!\n\nO valor referente ao produto \"{{produto}}\" foi reembolsado com sucesso.\n\n\n\n💰 Valor: R$ {{valor}}\n\n🔁 Status: REEMBOLSADO\n\nO estorno pode levar até 3 dias úteis para aparecer na sua conta, dependendo do seu banco.",
                        ativo: false,
                        apenasTexto: true,
                        aCliente: true
                      },
                      {
                        id: `template_${novaSessao.id}_pagamento_expirado_${Date.now()}`,
                        categoria: "pagamento_expirado",
                        sessaoId: novaSessao.id,
                        mensagem: "Olá {{nome}}!\n\nO pagamento referente ao produto \"{{produto}}\" expirou antes da confirmação.\n\n💰 Valor: R$ {{valor}}\n\n📅 Status: EXPIRADO\n\n\n\nMas relaxa, você pode gerar um novo link e finalizar sua compra agora mesmo.",
                        ativo: false,
                        apenasTexto: true,
                        aCliente: true
                      },
                      {
                        id: `template_${novaSessao.id}_pagamento_cancelado_${Date.now()}`,
                        categoria: "pagamento_cancelado",
                        sessaoId: novaSessao.id,
                        mensagem: "Olá {{nome}}!\n\nO pagamento referente ao produto \"{{produto}}\" foi cancelado.\n\n💰 Valor: R$ {{valor}}\n\n📋 Status: CANCELADO\n\n\n\nCaso tenha ocorrido algum engano, você pode gerar um novo link e tentar novamente.",
                        ativo: false,
                        apenasTexto: true,
                        aCliente: true
                      }
                    ];
                    
                    setTemplates(prev => [...prev, ...templatesPadrao]);
                    
                    // Gerar QR Code único para a sessão
                    const qrCodeValue = `WHATSAPP_SESSION_${novaSessao.id}_${Date.now()}_${Math.random().toString(36).substring(7)}`;
                    setQrCodeData({
                      ...qrCodeData,
                      [novaSessao.id]: qrCodeValue
                    });
                    // Simular geração do QR Code após 1.5 segundos
                    setTimeout(() => {
                      setQrCodeGeradoDireita(true);
                      // Iniciar simulação automática de conexão após 5 segundos
                      setTimeout(() => {
                        if (!simulandoConexao[novaSessao.id]) {
                          setSimulandoConexao({
                            ...simulandoConexao,
                            [novaSessao.id]: true
                          });
                          // Simular conexão após 3 segundos
                          setTimeout(() => {
                            setSessoes(prevSessoes => prevSessoes.map(s => 
                              s.id === novaSessao.id ? {...s, status: 'conectado'} : s
                            ));
                            setSessaoAguardandoQR(null);
                            setQrCodeGeradoDireita(false);
                            setSimulandoConexao({
                              ...simulandoConexao,
                              [novaSessao.id]: false
                            });
                            // Mostrar modal de sucesso
                            setSessaoConectadaNome(novaSessao.nome);
                            setShowConexaoSucesso(true);
                          }, 3000);
                        }
                      }, 5000);
                    }, 1500);
                  }
                }}
                disabled={!nomeSessao.trim()}
                className="px-5 py-2 rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#A084E8] text-white font-semibold hover:from-[#7C4AE8] hover:to-[#9069E8] transition-all shadow-lg flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path d="M12 5v14M5 12h14"/>
                </svg>
                Criar Sessão
              </button>
            </div>
          </DialogContent>
        </Dialog>
        {/* Modal Conectar WhatsApp */}
        <Dialog open={openConectarModal} onOpenChange={setOpenConectarModal}>
          <DialogContent className="max-w-md w-full bg-gradient-to-br from-[#181A2A] to-[#23244A] border border-[#2B254A] rounded-2xl shadow-2xl p-0 flex flex-col max-h-[90vh]" hideDefaultClose>
            {/* Cabeçalho */}
            <div className="flex items-center justify-between px-6 pt-6 pb-4 border-b border-[#2B254A]">
              <div className="flex items-center gap-3">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M17.472 14.382c-.297-.149-1.758-1.089-2.03-1.213-.273-.124-.471-.187-.67.187-.197.373-.771 1.213-.945 1.463-.173.249-.347.311-.644.161-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.056-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" fill="#25D366"/>
                </svg>
                <div>
                  <DialogTitle className="text-xl font-bold text-white m-0">Conectar WhatsApp</DialogTitle>
                  {sessaoConectando && (
                    <p className="text-sm text-gray-400 mt-1">{sessoes.find(s => s.id === sessaoConectando)?.nome || ''}</p>
                  )}
                </div>
              </div>
              <button
                onClick={() => {
                  setOpenConectarModal(false);
                  setSessaoConectando(null);
                  setTentativaQR(1);
                  setQrCodeGerado(false);
                }}
                className="text-gray-400 hover:text-white transition-colors p-1 rounded-lg hover:bg-[#2B254A]"
              >
                <X size={20} />
              </button>
            </div>

            {/* Conteúdo do Modal */}
            <div className="flex-1 flex flex-col items-center justify-start px-6 py-8 overflow-y-auto min-h-0">
              {!qrCodeGerado ? (
                <>
                  {/* Loading Animation */}
                  <div className="flex flex-col items-center justify-center py-8">
                    <div className="relative mb-6">
                      <div className="w-32 h-32 border-4 border-[#8B5CF6] border-t-transparent rounded-full animate-spin"></div>
                    </div>
                    {/* Status Message */}
                    <p className="text-white text-lg font-semibold mb-2">Gerando QR Code...</p>
                    <p className="text-gray-400 text-sm">(tentativa {tentativaQR}/10)</p>
                  </div>
                </>
              ) : (
                <>
                  {/* QR Code */}
                  <div className="flex flex-col items-center w-full">
                    <div className="w-full max-w-[280px] bg-white p-4 rounded-xl mb-6 flex items-center justify-center">
                      {sessaoConectando && qrCodeData[sessaoConectando] ? (
                        <QRCodeDisplay
                          value={qrCodeData[sessaoConectando]}
                          size={240}
                          level="H"
                        />
                      ) : (
                        <div className="w-[240px] h-[240px] flex items-center justify-center">
                          <div className="w-16 h-16 border-4 border-[#8B5CF6] border-t-transparent rounded-full animate-spin"></div>
                        </div>
                      )}
                    </div>
                    
                    {/* Status de Conexão */}
                    {sessaoConectando && simulandoConexao[sessaoConectando] && (
                      <div className="w-full max-w-xs mb-4 p-4 bg-gradient-to-r from-[#25D366]/20 to-[#25D366]/10 border border-[#25D366]/30 rounded-xl">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-[#25D366] flex items-center justify-center">
                            <svg className="w-5 h-5 text-white animate-pulse" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                            </svg>
                          </div>
                          <div>
                            <p className="text-[#25D366] font-semibold text-sm">Conectando...</p>
                            <p className="text-[#25D366]/80 text-xs">Aguarde enquanto verificamos a conexão</p>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Instruções */}
                    <h3 className="text-white font-semibold text-lg mb-4">Escaneie o QR Code</h3>
                    <ol className="space-y-2 text-gray-300 text-sm text-left w-full max-w-xs mb-6">
                      <li className="flex items-start gap-2">
                        <span className="text-[#8B5CF6] font-bold mt-0.5">1.</span>
                        <span>Abra o WhatsApp no celular</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-[#8B5CF6] font-bold mt-0.5">2.</span>
                        <span>Toque em Menu ou Configurações</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-[#8B5CF6] font-bold mt-0.5">3.</span>
                        <span>Toque em Aparelhos conectados</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-[#8B5CF6] font-bold mt-0.5">4.</span>
                        <span>Toque em Conectar aparelho</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-[#8B5CF6] font-bold mt-0.5">5.</span>
                        <span>Aponte o celular para esta tela</span>
                      </li>
                    </ol>
                    
                    {/* Botões */}
                    <div className="w-full max-w-xs space-y-3">
                      {/* Botão Simular Conexão (para testes) */}
                      <button
                        onClick={() => {
                          if (!sessaoConectando) return;
                          const sessaoAtual = sessoes.find(s => s.id === sessaoConectando);
                          if (!sessaoAtual) return;
                          
                          setSimulandoConexao({
                            ...simulandoConexao,
                            [sessaoConectando]: true
                          });
                          
                          // Simular conexão após 2 segundos
                          setTimeout(() => {
                            setSessoes(prevSessoes => prevSessoes.map(s => 
                              s.id === sessaoConectando ? {...s, status: 'conectado'} : s
                            ));
                            setOpenConectarModal(false);
                            setSessaoConectando(null);
                            setQrCodeGerado(false);
                            setSimulandoConexao({
                              ...simulandoConexao,
                              [sessaoConectando]: false
                            });
                            // Mostrar modal de sucesso
                            setSessaoConectadaNome(sessaoAtual.nome);
                            setShowConexaoSucesso(true);
                          }, 2000);
                        }}
                        disabled={sessaoConectando ? simulandoConexao[sessaoConectando] : false}
                        className="w-full px-4 py-2 bg-gradient-to-r from-[#25D366] to-[#128C7E] text-white font-semibold rounded-lg hover:from-[#20BA5A] hover:to-[#0F7A6D] transition-all shadow-lg flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                        {sessaoConectando && simulandoConexao[sessaoConectando] ? "Conectando..." : "Simular Conexão"}
                      </button>
                      
                      {/* Botão Atualizar QR Code */}
                      <button
                        onClick={() => {
                          if (!sessaoConectando) return;
                          setQrCodeGerado(false);
                          setTentativaQR(tentativaQR < 10 ? tentativaQR + 1 : 1);
                          // Gerar novo QR Code
                          const qrCodeValue = `WHATSAPP_SESSION_${sessaoConectando}_${Date.now()}_${Math.random().toString(36).substring(7)}`;
                          setQrCodeData({
                            ...qrCodeData,
                            [sessaoConectando]: qrCodeValue
                          });
                          // Resetar simulação se estava ativa
                          if (simulandoConexao[sessaoConectando]) {
                            setSimulandoConexao({
                              ...simulandoConexao,
                              [sessaoConectando]: false
                            });
                          }
                          setTimeout(() => {
                            setQrCodeGerado(true);
                          }, 1500);
                        }}
                        className="w-full px-4 py-2 bg-gradient-to-r from-[#8B5CF6] to-[#A084E8] text-white font-semibold rounded-lg hover:from-[#7C4AE8] hover:to-[#9069E8] transition-all shadow-lg flex items-center justify-center gap-2"
                      >
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                        </svg>
                        Atualizar QR Code
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Seção Dica */}
            <div className="px-6 pb-6 border-t border-[#2B254A] pt-6">
              <div className="bg-gradient-to-br from-[#23244A] to-[#2B254A] border border-[#8B5CF6] rounded-xl p-4">
                <div className="flex items-start gap-2">
                  <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" className="text-[#8B5CF6] flex-shrink-0 mt-0.5">
                    <path d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
                  </svg>
                  <div>
                    <p className="text-white font-semibold text-sm mb-1">Dica</p>
                    <p className="text-gray-300 text-xs">
                      Após conectar, mensagens serão enviadas automaticamente quando os eventos ocorrerem nos produtos atribuídos.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </DialogContent>
        </Dialog>
        {/* Modal Vincular Produtos */}
        <Dialog open={openVincularProdutosModal} onOpenChange={setOpenVincularProdutosModal}>
          <DialogContent className="max-w-2xl w-full bg-gradient-to-br from-[#181A2A] to-[#23244A] border border-[#2B254A] rounded-2xl shadow-2xl p-0 flex flex-col" hideDefaultClose>
            {/* Cabeçalho */}
            <div className="flex items-center justify-between px-6 pt-6 pb-4 border-b border-[#2B254A]">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-[#8B5CF6] to-[#A084E8] flex items-center justify-center">
                  <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" className="text-white">
                    <path d="M12 6v6m0 0v6m0-6h6m-6 0H6"/>
                  </svg>
                </div>
                <div>
                  <DialogTitle className="text-xl font-bold text-white m-0">Vincular Produtos</DialogTitle>
                  {sessaoVincularProdutos && (
                    <p className="text-sm text-gray-400 mt-1">
                      {sessoes.find(s => s.id === sessaoVincularProdutos)?.nome || ''}
                    </p>
                  )}
                </div>
              </div>
              <button
                onClick={() => {
                  setOpenVincularProdutosModal(false);
                  setSessaoVincularProdutos(null);
                }}
                className="text-gray-400 hover:text-white transition-colors p-1 rounded-lg hover:bg-[#2B254A]"
              >
                <X size={20} />
              </button>
            </div>

            {/* Conteúdo */}
            <div className="flex-1 flex flex-col px-6 py-6 overflow-y-auto max-h-[600px]">
              {appsCriados.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <div className="w-16 h-16 rounded-full bg-[#23244A] flex items-center justify-center mb-4">
                    <svg width="32" height="32" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" className="text-gray-400">
                      <path d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/>
                    </svg>
                  </div>
                  <h3 className="text-white font-semibold text-lg mb-2">Nenhum produto criado</h3>
                  <p className="text-gray-400 text-sm">
                    Crie um app primeiro para poder vinculá-lo a esta sessão
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  <p className="text-gray-300 text-sm mb-4">
                    Selecione os produtos que deseja vincular a esta sessão do WhatsApp
                  </p>
                  {appsCriados.map((app) => {
                    const isVinculado = sessaoVincularProdutos && produtosVinculados[sessaoVincularProdutos]?.includes(app.id);
                    return (
                      <div
                        key={app.id}
                        className={`flex items-center justify-between p-4 rounded-xl border transition-all ${
                          isVinculado
                            ? 'bg-gradient-to-r from-[#8B5CF6]/20 to-[#A084E8]/20 border-[#8B5CF6]'
                            : 'bg-[#23244A] border-[#2B254A] hover:border-[#8B5CF6]/50'
                        }`}
                      >
                        <div className="flex items-center gap-3 flex-1">
                          <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#8B5CF6] to-[#A084E8] flex items-center justify-center flex-shrink-0 overflow-hidden">
                            {app.logoFile ? (
                              <img src={app.logoFile} alt={app.nome} className="w-full h-full rounded-lg object-cover" />
                            ) : app.logo && typeof app.logo === 'string' && app.logo.startsWith('#') ? (
                              <div className="w-full h-full rounded-lg" style={{ backgroundColor: app.logo }}></div>
                            ) : (
                              <span className="text-white font-bold text-lg">
                                {app.nome.charAt(0).toUpperCase()}
                              </span>
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <h4 className="text-white font-semibold truncate">{app.nome}</h4>
                            <p className="text-gray-400 text-xs truncate">{app.tipo}</p>
                          </div>
                        </div>
                        <button
                          onClick={() => {
                            if (!sessaoVincularProdutos) return;
                            const produtosAtuais = produtosVinculados[sessaoVincularProdutos] || [];
                            if (isVinculado) {
                              // Desvincular
                              setProdutosVinculados({
                                ...produtosVinculados,
                                [sessaoVincularProdutos]: produtosAtuais.filter(id => id !== app.id)
                              });
                            } else {
                              // Vincular
                              setProdutosVinculados({
                                ...produtosVinculados,
                                [sessaoVincularProdutos]: [...produtosAtuais, app.id]
                              });
                            }
                          }}
                          className={`ml-4 px-4 py-2 rounded-lg font-semibold text-sm transition-all flex items-center gap-2 ${
                            isVinculado
                              ? 'bg-[#8B5CF6] text-white hover:bg-[#7C4AE8]'
                              : 'bg-[#2B254A] text-gray-300 border border-[#2B254A] hover:border-[#8B5CF6] hover:text-white'
                          }`}
                        >
                          {isVinculado ? (
                            <>
                              <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                <path d="M5 13l4 4L19 7"/>
                              </svg>
                              Vinculado
                            </>
                          ) : (
                            <>
                              <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                <path d="M12 5v14m7-7H5"/>
                              </svg>
                              Vincular
                            </>
                          )}
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Rodapé */}
            <div className="flex justify-end gap-3 px-6 pb-6 pt-4 border-t border-[#2B254A]">
              <button
                onClick={() => {
                  setOpenVincularProdutosModal(false);
                  setSessaoVincularProdutos(null);
                }}
                className="px-5 py-2 rounded-xl text-gray-300 hover:text-white bg-[#23244A] border border-[#2B254A] hover:bg-[#2B254A] transition-all font-medium"
              >
                Fechar
              </button>
            </div>
          </DialogContent>
        </Dialog>
        {/* Modal de Sucesso - WhatsApp Conectado */}
        <Dialog open={showConexaoSucesso} onOpenChange={setShowConexaoSucesso}>
          <DialogContent className="max-w-md w-full bg-gradient-to-br from-[#181A2A] to-[#23244A] border border-[#25D366] rounded-2xl shadow-2xl p-0 flex flex-col" hideDefaultClose>
            <div className="flex flex-col items-center justify-center px-6 py-8">
              {/* Ícone de Sucesso */}
              <div className="w-20 h-20 rounded-full bg-[#25D366] flex items-center justify-center mb-6">
                <svg className="w-12 h-12 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              
              {/* Título */}
              <DialogTitle className="text-2xl font-bold text-white mb-2 text-center">
                WhatsApp Conectado!
              </DialogTitle>
              
              {/* Mensagem */}
              <p className="text-gray-300 text-center mb-6">
                A sessão <span className="font-semibold text-white">"{sessaoConectadaNome}"</span> foi conectada com sucesso.
              </p>
              
              {/* Botão OK */}
              <button
                onClick={() => {
                  setShowConexaoSucesso(false);
                  setSessaoConectadaNome("");
                }}
                className="w-full px-6 py-3 bg-gradient-to-r from-[#25D366] to-[#128C7E] text-white font-semibold rounded-xl hover:from-[#20BA5A] hover:to-[#0F7A6D] transition-all shadow-lg flex items-center justify-center gap-2"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
                Entendi
              </button>
            </div>
          </DialogContent>
        </Dialog>

        {/* Modal de Confirmação - Deletar Sessão */}
        <Dialog open={openDeletarSessaoModal} onOpenChange={setOpenDeletarSessaoModal}>
          <DialogContent className="max-w-md w-full bg-gradient-to-br from-[#181A2A] to-[#23244A] border border-red-500/50 rounded-2xl shadow-2xl p-0 flex flex-col" hideDefaultClose>
            <div className="flex flex-col items-center justify-center px-6 py-8">
              {/* Ícone de Alerta */}
              <div className="w-20 h-20 rounded-full bg-red-500/20 border-2 border-red-500/50 flex items-center justify-center mb-6">
                <svg className="w-12 h-12 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
      </div>
              
              {/* Título */}
              <DialogTitle className="text-2xl font-bold text-white mb-2 text-center">
                Deletar Sessão?
              </DialogTitle>
              
              {/* Mensagem */}
              <p className="text-gray-300 text-center mb-2">
                Tem certeza que deseja deletar a sessão{" "}
                <span className="font-semibold text-white">
                  "{sessaoParaDeletar ? sessoes.find(s => s.id === sessaoParaDeletar)?.nome : ''}"
                </span>?
              </p>
              <p className="text-red-400 text-sm text-center mb-6">
                Esta ação não pode ser desfeita.
              </p>
              
              {/* Botões */}
              <div className="flex gap-3 w-full">
                <button
                  onClick={() => {
                    setOpenDeletarSessaoModal(false);
                    setSessaoParaDeletar(null);
                  }}
                  className="flex-1 px-6 py-3 bg-[#23244A] border border-[#2B254A] text-white font-semibold rounded-xl hover:bg-[#2B254A] transition-all shadow-lg"
                >
                  Cancelar
                </button>
                <button
                  onClick={() => {
                    if (!sessaoParaDeletar) return;
                    const sessao = sessoes.find(s => s.id === sessaoParaDeletar);
                    if (sessao) {
                      setSessoes(sessoes.filter(s => s.id !== sessaoParaDeletar));
                      // Deletar também os templates dessa sessão
                      setTemplates(templates.filter(t => t.sessaoId !== sessaoParaDeletar));
                      // Limpar produtos vinculados da sessão deletada
                      const novosProdutosVinculados = { ...produtosVinculados };
                      delete novosProdutosVinculados[sessaoParaDeletar];
                      setProdutosVinculados(novosProdutosVinculados);
                      if (sessaoAguardandoQR === sessaoParaDeletar) {
                        setSessaoAguardandoQR(null);
                        setTentativaQRDireita(1);
                        setQrCodeGeradoDireita(false);
                      }
                      if (sessaoConectando === sessaoParaDeletar) {
                        setSessaoConectando(null);
                        setQrCodeGerado(false);
                      }
                      // Limpar QR Code da sessão deletada
                      const novosQrCodes = { ...qrCodeData };
                      delete novosQrCodes[sessaoParaDeletar];
                      setQrCodeData(novosQrCodes);
                      // Limpar simulação de conexão
                      const novasSimulacoes = { ...simulandoConexao };
                      delete novasSimulacoes[sessaoParaDeletar];
                      setSimulandoConexao(novasSimulacoes);
                    }
                    setOpenDeletarSessaoModal(false);
                    setSessaoParaDeletar(null);
                  }}
                  className="flex-1 px-6 py-3 bg-gradient-to-r from-red-600 to-red-700 text-white font-semibold rounded-xl hover:from-red-700 hover:to-red-800 transition-all shadow-lg flex items-center justify-center gap-2"
                >
                  <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/>
                  </svg>
                  Deletar
                </button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>
      {/* Modal Novo Template */}
      <Dialog open={openNovoTemplateModal} onOpenChange={setOpenNovoTemplateModal}>
        <DialogContent className="max-w-2xl w-full bg-gradient-to-br from-[#181A2A] to-[#23244A] border border-[#2B254A] rounded-2xl shadow-2xl p-0 flex flex-col max-h-[90vh] overflow-hidden" hideDefaultClose>
          {/* Header */}
          <div className="flex items-start justify-between px-6 pt-6 pb-4 border-b border-[#2B254A]">
            <div className="flex flex-col gap-1">
              <DialogTitle className="text-2xl font-bold text-white m-0 flex items-center gap-2">
                <span className="text-[#8B5CF6]">+</span> Novo Template
              </DialogTitle>
              <p className="text-sm text-gray-400 mt-1">
                Configure uma mensagem automática para ser enviada após eventos de pagamento
              </p>
            </div>
            <button
              onClick={() => {
                setOpenNovoTemplateModal(false);
                setCategoriaTemplate("pagamento_confirmado");
                setMensagemTemplate("");
                setSessaoTemplate("");
                setTipoEnvioTemplate("texto");
                setArquivoTemplate(null);
                setImagemTemplate(null);
                setAClienteTemplate(true);
                setAAdminTemplate(false);
                setDelayTemplate("0");
                setPreviewTab("edit");
              }}
              className="text-gray-400 hover:text-white transition-colors p-1 rounded-lg hover:bg-[#2B254A]"
            >
              <X size={20} />
            </button>
          </div>

          {/* Content - Scrollable */}
          <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6">
            {/* Configuração Básica */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-white">Configuração Básica</h3>
              
              {/* Sessão WhatsApp */}
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-white">
                  Sessão WhatsApp <span className="text-red-400">*</span>
                </label>
                <select
                  value={sessaoTemplate}
                  onChange={(e) => setSessaoTemplate(e.target.value)}
                  className="w-full px-4 py-2.5 bg-[#23244A] border border-[#2B254A] rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-[#8B5CF6] focus:border-transparent"
                >
                  <option value="">Selecione uma sessão</option>
                  {sessoes.filter(s => s.status === 'conectado').map(sessao => (
                    <option key={sessao.id} value={sessao.id}>{sessao.nome}</option>
                  ))}
                </select>
              </div>

              {/* Evento */}
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-white">
                  Evento <span className="text-red-400">*</span>
              </label>
              <select
                value={categoriaTemplate}
                onChange={(e) => setCategoriaTemplate(e.target.value)}
                className="w-full px-4 py-2.5 bg-[#23244A] border border-[#2B254A] rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-[#8B5CF6] focus:border-transparent"
              >
                <option value="pagamento_confirmado">Pagamento Confirmado</option>
                <option value="entrega_produto">Entrega de Produto</option>
                <option value="pagamento_pendente">Pagamento Pendente</option>
                <option value="pagamento_falhou">Pagamento Falhou</option>
                <option value="pagamento_reembolsado">Pagamento Reembolsado</option>
                <option value="pagamento_expirado">Pagamento Expirado</option>
                <option value="pagamento_cancelado">Pagamento Cancelado</option>
              </select>
              </div>
            </div>
            {/* Mensagem */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-white">Mensagem</h3>
              </div>
              
              {/* Inserir variável */}
              <div className="space-y-2">
                <label className="block text-sm text-gray-400">Inserir variável</label>
                <div className="flex flex-nowrap gap-1.5 overflow-x-auto pb-1">
                  <button
                    type="button"
                    onClick={() => {
                      const currentText = mensagemTemplate || ""
                      const newText = currentText + (currentText && !currentText.endsWith(" ") ? " " : "") + "{{customer_name}}"
                      setMensagemTemplate(newText)
                    }}
                    className="px-2 py-1.5 bg-[#7c44f1] border border-[#7c44f1] rounded-md text-white text-xs hover:bg-[#6d3dd9] transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0"
                  >
                    <svg width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                      <path d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
                    </svg>
                    Nome
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const currentText = mensagemTemplate || ""
                      const newText = currentText + (currentText && !currentText.endsWith(" ") ? " " : "") + "{{amount}}"
                      setMensagemTemplate(newText)
                    }}
                    className="px-2 py-1.5 bg-[#7c44f1] border border-[#7c44f1] rounded-md text-white text-xs hover:bg-[#6d3dd9] transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0"
                  >
                    <svg width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                      <path d="M12 2v20M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"/>
                    </svg>
                    Valor
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const currentText = mensagemTemplate || ""
                      const newText = currentText + (currentText && !currentText.endsWith(" ") ? " " : "") + "{{product_title}}"
                      setMensagemTemplate(newText)
                    }}
                    className="px-2 py-1.5 bg-[#7c44f1] border border-[#7c44f1] rounded-md text-white text-xs hover:bg-[#6d3dd9] transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0"
                  >
                    <svg width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                      <path d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/>
                    </svg>
                    Produto
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const currentText = mensagemTemplate || ""
                      const newText = currentText + (currentText && !currentText.endsWith(" ") ? " " : "") + "{{product_url}}"
                      setMensagemTemplate(newText)
                    }}
                    className="px-2 py-1.5 bg-[#7c44f1] border border-[#7c44f1] rounded-md text-white text-xs hover:bg-[#6d3dd9] transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0"
                  >
                    <svg width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                      <path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71"/>
                      <path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71"/>
                    </svg>
                    Link Produto
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const currentText = mensagemTemplate || ""
                      const newText = currentText + (currentText && !currentText.endsWith(" ") ? " " : "") + "{{checkout_url}}"
                      setMensagemTemplate(newText)
                    }}
                    className="px-2 py-1.5 bg-[#7c44f1] border border-[#7c44f1] rounded-md text-white text-xs hover:bg-[#6d3dd9] transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0"
                  >
                    <svg width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                      <path d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"/>
                    </svg>
                    Link Checkout
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const currentText = mensagemTemplate || ""
                      const newText = currentText + (currentText && !currentText.endsWith(" ") ? " " : "") + "{{payment_id}}"
                      setMensagemTemplate(newText)
                    }}
                    className="px-2 py-1.5 bg-[#7c44f1] border border-[#7c44f1] rounded-md text-white text-xs hover:bg-[#6d3dd9] transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0"
                  >
                    <svg width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                      <path d="M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 114 0v1m-4 0a2 2 0 104 0m-5 8a2 2 0 100-4 2 2 0 000 4zm0 0c1.306 0 2.417.835 2.83 2M9 14a3.001 3.001 0 00-2.83 2M15 11h3m-3 4h2"/>
                    </svg>
                    ID Pedido
                  </button>
                </div>
              </div>

              {/* Tabs Editar/Preview */}
              <div className="flex gap-2 border-b border-[#2B254A]">
                <button
                  type="button"
                  onClick={() => setPreviewTab("edit")}
                  className={`px-4 py-2 text-sm font-medium transition-colors ${
                    previewTab === "edit"
                      ? "text-[#8B5CF6] border-b-2 border-[#8B5CF6]"
                      : "text-gray-400 hover:text-white"
                  }`}
                >
                  Editar
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewTab("preview")}
                  className={`px-4 py-2 text-sm font-medium transition-colors ${
                    previewTab === "preview"
                      ? "text-[#8B5CF6] border-b-2 border-[#8B5CF6]"
                      : "text-gray-400 hover:text-white"
                  }`}
                >
                  Preview
                </button>
              </div>

              {/* Text Area / Preview */}
              {previewTab === "edit" ? (
                <textarea
                  value={mensagemTemplate}
                  onChange={handleMensagemTemplateChange}
                  placeholder="Digite sua mensagem aqui..."
                  rows={8}
                  className="w-full px-4 py-3 bg-[#181A2A] border border-[#2B254A] rounded-lg text-white text-sm placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#8B5CF6] focus:border-transparent resize-none"
                />
              ) : (
                <div className="w-full px-6 py-5 bg-[#0F1117] border border-[#1A1C2E] rounded-xl text-white min-h-[280px]">
                  {mensagemTemplate ? (
                    <div className="space-y-2.5 text-sm leading-relaxed">
                      {mensagemTemplate.split('\n').map((line, lineIndex) => {
                        const isFirstLine = lineIndex === 0;
                        const isBoldLine = isFirstLine && line.includes('Pagamento Confirmado');
                        
                        return (
                          <div key={lineIndex} className={isBoldLine ? "text-sm font-bold" : ""}>
                            {line.split(/(\{\{[^}]+\}\})/g).map((part, partIndex) => {
                        // Verifica se é uma variável
                        const variableMatch = part.match(/\{\{([^}]+)\}\}/);
                        if (variableMatch) {
                          const variableName = variableMatch[1];
                          // Mapeia variáveis para ícones e labels
                          const variableConfig: { [key: string]: { icon: React.ReactElement; label: string } } = {
                            customer_name: {
                              icon: (
                                      <svg width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                  <path d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
                                </svg>
                              ),
                              label: "{{customer_name}}"
                            },
                            amount: {
                              icon: (
                                      <svg width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                  <path d="M12 2v20M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"/>
                                </svg>
                              ),
                              label: "{{amount}}"
                            },
                            product_title: {
                              icon: (
                                      <svg width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                  <path d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/>
                                </svg>
                              ),
                              label: "{{product_title}}"
                            },
                            product_url: {
                              icon: (
                                      <svg width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                  <path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71"/>
                                  <path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71"/>
                                </svg>
                              ),
                              label: "{{product_url}}"
                            },
                            checkout_url: {
                              icon: (
                                      <svg width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                  <path d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"/>
                                </svg>
                              ),
                              label: "{{checkout_url}}"
                            },
                            payment_id: {
                              icon: (
                                      <svg width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                  <path d="M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 114 0v1m-4 0a2 2 0 104 0m-5 8a2 2 0 100-4 2 2 0 000 4zm0 0c1.306 0 2.417.835 2.83 2M9 14a3.001 3.001 0 00-2.83 2M15 11h3m-3 4h2"/>
                                </svg>
                              ),
                              label: "{{payment_id}}"
                                  },
                                  nome: {
                                    icon: (
                                      <svg width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                        <path d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
                                      </svg>
                                    ),
                                    label: "{{nome}}"
                                  },
                                  produto: {
                                    icon: (
                                      <svg width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                        <path d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/>
                                      </svg>
                                    ),
                                    label: "{{produto}}"
                                  },
                                  valor: {
                                    icon: (
                                      <svg width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                        <path d="M12 2v20M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"/>
                                      </svg>
                                    ),
                                    label: "{{valor}}"
                            }
                          };
                          
                          const config = variableConfig[variableName] || {
                            icon: (
                                    <svg width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                <path d="M7 8h10M7 12h10m-7 4h7"/>
                              </svg>
                            ),
                            label: part
                          };
                          
                          return (
                            <span
                                    key={partIndex}
                                    className="inline-flex items-center gap-1 px-2 py-0.5 bg-[#181A2A] border border-[#3B82F6] rounded-full text-white text-xs font-medium"
                            >
                              <span className="text-[#60A5FA]">
                                {config.icon}
                              </span>
                              <span>{config.label}</span>
                            </span>
                          );
                        }
                              // Texto normal - processa asteriscos para negrito
                        if (part) {
                                // Processa texto com asteriscos para negrito
                                const parts = part.split(/(\*[^*]+\*)/g);
                          return (
                                  <span key={partIndex} className="inline">
                                    {parts.map((textPart, textIndex) => {
                                      if (textPart.startsWith('*') && textPart.endsWith('*')) {
                                        return (
                                          <strong key={textIndex} className="font-bold">
                                            {textPart.slice(1, -1)}
                                          </strong>
                                        );
                                      }
                                      return <span key={textIndex}>{textPart}</span>;
                                    })}
                            </span>
                          );
                        }
                        return null;
                            })}
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <span className="text-gray-500">Digite uma mensagem para ver o preview...</span>
                  )}
                </div>
              )}
              
              {/* Dica */}
              <div className="p-3 bg-[#23244A]/50 border border-[#2B254A] rounded-lg">
                <p className="text-xs text-gray-400 flex items-center gap-2">
                  <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" className="text-yellow-400">
                    <path d="M12 2v1m0 18v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"/>
                  </svg>
                  <span><strong className="text-white">Dica:</strong> Clique nos botões acima para inserir variáveis automaticamente</span>
                </p>
              </div>
            </div>

            {/* Variáveis disponíveis */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-[#A084E8] flex items-center gap-2">
                <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" className="text-[#A084E8]">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                </svg>
                Variáveis disponíveis
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                <div className="px-3 py-2.5 bg-[#7c44f1] border border-[#7c44f1] rounded-lg">
                  <div className="flex items-start gap-2">
                    <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" className="text-white flex-shrink-0 mt-0.5">
                      <path d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
                    </svg>
                    <div className="flex-1 min-w-0">
                      <code className="text-xs text-white font-mono block mb-1">{`{{customer_name}}`}</code>
                      <p className="text-xs text-white/90 leading-relaxed">Nome do cliente</p>
                    </div>
                  </div>
                </div>
                <div className="px-3 py-2.5 bg-[#7c44f1] border border-[#7c44f1] rounded-lg">
                  <div className="flex items-start gap-2">
                    <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" className="text-white flex-shrink-0 mt-0.5">
                      <path d="M12 2v20M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"/>
                    </svg>
                    <div className="flex-1 min-w-0">
                      <code className="text-xs text-white font-mono block mb-1">{`{{amount}}`}</code>
                      <p className="text-xs text-white/90 leading-relaxed">Valor formatado do pagamento</p>
                    </div>
                  </div>
                </div>
                <div className="px-3 py-2.5 bg-[#7c44f1] border border-[#7c44f1] rounded-lg">
                  <div className="flex items-start gap-2">
                    <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" className="text-white flex-shrink-0 mt-0.5">
                      <path d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/>
                    </svg>
                    <div className="flex-1 min-w-0">
                      <code className="text-xs text-white font-mono block mb-1">{`{{product_title}}`}</code>
                      <p className="text-xs text-white/90 leading-relaxed">Nome do produto</p>
                    </div>
                  </div>
                </div>
                <div className="px-3 py-2.5 bg-[#7c44f1] border border-[#7c44f1] rounded-lg">
                  <div className="flex items-start gap-2">
                    <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" className="text-white flex-shrink-0 mt-0.5">
                      <path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71"/>
                      <path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71"/>
                    </svg>
                    <div className="flex-1 min-w-0">
                      <code className="text-xs text-white font-mono block mb-1">{`{{product_url}}`}</code>
                      <p className="text-xs text-white/90 leading-relaxed">Link do produto (mesmo que vai no email. Deixe vazio se não configurado)</p>
                    </div>
                  </div>
                </div>
                <div className="px-3 py-2.5 bg-[#7c44f1] border border-[#7c44f1] rounded-lg">
                  <div className="flex items-start gap-2">
                    <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" className="text-white flex-shrink-0 mt-0.5">
                      <path d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"/>
                    </svg>
                    <div className="flex-1 min-w-0">
                      <code className="text-xs text-white font-mono block mb-1">{`{{checkout_url}}`}</code>
                      <p className="text-xs text-white/90 leading-relaxed">URL da página de checkout onde o cliente comprou</p>
                    </div>
                  </div>
                </div>
                <div className="px-3 py-2.5 bg-[#7c44f1] border border-[#7c44f1] rounded-lg">
                  <div className="flex items-start gap-2">
                    <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" className="text-white flex-shrink-0 mt-0.5">
                      <path d="M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 114 0v1m-4 0a2 2 0 104 0m-5 8a2 2 0 100-4 2 2 0 000 4zm0 0c1.306 0 2.417.835 2.83 2M9 14a3.001 3.001 0 00-2.83 2M15 11h3m-3 4h2"/>
                    </svg>
                    <div className="flex-1 min-w-0">
                      <code className="text-xs text-white font-mono block mb-1">{`{{payment_id}}`}</code>
                      <p className="text-xs text-white/90 leading-relaxed">ID único do pagamento</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Tipo de Envio */}
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-white">
                Tipo de Envio
              </label>
              <select
                value={tipoEnvioTemplate}
                onChange={(e) => {
                  setTipoEnvioTemplate(e.target.value)
                  // Limpar arquivos quando mudar o tipo
                  if (e.target.value !== "arquivo") setArquivoTemplate(null)
                  if (e.target.value !== "imagem") setImagemTemplate(null)
                }}
                className="w-full px-4 py-2.5 bg-[#23244A] border border-[#2B254A] rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-[#8B5CF6] focus:border-transparent"
              >
                <option value="texto">Apenas Texto</option>
                <option value="arquivo">Texto + Arquivo</option>
                <option value="imagem">Texto + Imagem</option>
              </select>
            </div>
            {/* Upload de Arquivo */}
            {tipoEnvioTemplate === "arquivo" && (
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-white">
                  Upload de Arquivo
              </label>
                <div className="relative">
                  <input
                    type="file"
                    onChange={(e) => {
                      const file = e.target.files?.[0] || null
                      setArquivoTemplate(file)
                    }}
                    accept=".pdf,.doc,.docx,.txt,.xls,.xlsx"
                    className="w-full px-4 py-2.5 bg-[#23244A] border border-[#2B254A] rounded-lg text-white file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-[#7c44f1] file:text-white hover:file:bg-[#6d3dd9] file:cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#8B5CF6] focus:border-transparent"
                  />
            </div>
                {arquivoTemplate && (
                  <p className="text-xs text-gray-400">
                    Arquivo selecionado: {arquivoTemplate.name}
                  </p>
                )}
              </div>
            )}
            {/* Upload de Imagem */}
            {tipoEnvioTemplate === "imagem" && (
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-white">
                  Upload de Imagem
                </label>
                <div className="relative">
                <input
                    type="file"
                    onChange={(e) => {
                      const file = e.target.files?.[0] || null
                      setImagemTemplate(file)
                    }}
                    accept="image/*"
                    className="w-full px-4 py-2.5 bg-[#23244A] border border-[#2B254A] rounded-lg text-white file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-[#7c44f1] file:text-white hover:file:bg-[#6d3dd9] file:cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#8B5CF6] focus:border-transparent"
                  />
                </div>
                {imagemTemplate && (
                  <div className="mt-2">
                    <p className="text-xs text-gray-400 mb-2">
                      Imagem selecionada: {imagemTemplate.name}
                    </p>
                    <div className="relative w-full max-w-xs h-48 bg-[#181A2A] border border-[#2B254A] rounded-lg overflow-hidden">
                      <img
                        src={URL.createObjectURL(imagemTemplate)}
                        alt="Preview"
                        className="w-full h-full object-contain"
                      />
                    </div>
                  </div>
                )}
              </div>
            )}
            {/* Configurações Avançadas */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-white">Configurações Avançadas</h3>
              
              {/* Delay */}
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-white">
                  Delay (minutos)
              </label>
                <input
                  type="number"
                  value={delayTemplate}
                  onChange={(e) => setDelayTemplate(e.target.value)}
                  min="0"
                  className="w-full px-4 py-2.5 bg-[#23244A] border border-[#2B254A] rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-[#8B5CF6] focus:border-transparent"
                />
                <p className="text-xs text-gray-400">Tempo de espera antes de enviar a mensagem (0 = Imediato)</p>
              </div>

              {/* Enviar para Cliente */}
              <div className="flex items-center justify-between p-4 bg-[#23244A] border border-[#2B254A] rounded-lg">
                <div className="flex-1 mr-4">
                  <label className="block text-sm font-semibold text-white mb-1 cursor-pointer" htmlFor="switch-cliente">
                    Enviar para Cliente
                  </label>
                  <p className="text-xs text-gray-400">Enviar mensagem para o cliente que fez o pagamento</p>
                </div>
                <div className="shrink-0">
                  <Switch
                    id="switch-cliente"
                  checked={aClienteTemplate}
                    onCheckedChange={setAClienteTemplate}
                    className="data-[state=checked]:bg-[#7c44f1] data-[state=unchecked]:bg-[#3B3F5C] [&>span]:!bg-white [&>span]:!shadow-md"
                  />
                </div>
              </div>

              {/* Enviar para Admin */}
              <div className="flex items-center justify-between p-4 bg-[#23244A] border border-[#2B254A] rounded-lg">
                <div className="flex-1 mr-4">
                  <label className="block text-sm font-semibold text-white mb-1 cursor-pointer" htmlFor="switch-admin">
                    Enviar para Admin
              </label>
                  <p className="text-xs text-gray-400">Enviar cópia da mensagem para um administrador</p>
                </div>
                <div className="shrink-0">
                  <Switch
                    id="switch-admin"
                    checked={aAdminTemplate}
                    onCheckedChange={setAAdminTemplate}
                    className="data-[state=checked]:bg-[#7c44f1] data-[state=unchecked]:bg-[#3B3F5C] [&>span]:!bg-white [&>span]:!shadow-md"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="flex justify-end gap-3 px-6 pb-6 pt-4 border-t border-[#2B254A]">
            <button
              onClick={() => {
                setOpenNovoTemplateModal(false);
                setCategoriaTemplate("pagamento_confirmado");
                setMensagemTemplate("");
                setSessaoTemplate("");
                setTipoEnvioTemplate("texto");
                setArquivoTemplate(null);
                setImagemTemplate(null);
                setAClienteTemplate(true);
                setAAdminTemplate(false);
                setDelayTemplate("0");
                setPreviewTab("edit");
              }}
              className="px-5 py-2 rounded-xl text-gray-300 hover:text-white bg-[#23244A] border border-[#2B254A] hover:bg-[#2B254A] transition-all font-medium"
            >
              Cancelar
            </button>
            <button
              onClick={() => {
                if (!mensagemTemplate.trim() || !sessaoTemplate) {
                  alert('Por favor, preencha todos os campos obrigatórios');
                  return;
                }
                const novoTemplate = {
                  id: `template_${Date.now()}_${Math.random().toString(36).substring(7)}`,
                  categoria: categoriaTemplate,
                  sessaoId: sessaoTemplate,
                  mensagem: mensagemTemplate,
                  ativo: true,
                  apenasTexto: tipoEnvioTemplate === "texto",
                  tipoEnvio: tipoEnvioTemplate,
                  arquivo: arquivoTemplate,
                  imagem: imagemTemplate,
                  aCliente: aClienteTemplate
                };
                setTemplates([...templates, novoTemplate]);
                setOpenNovoTemplateModal(false);
                setCategoriaTemplate("pagamento_confirmado");
                setMensagemTemplate("");
                setSessaoTemplate("");
                setTipoEnvioTemplate("texto");
                setArquivoTemplate(null);
                setImagemTemplate(null);
                setAClienteTemplate(true);
                setAAdminTemplate(false);
                setDelayTemplate("0");
                setPreviewTab("edit");
              }}
              className="px-5 py-2 rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#A084E8] text-white font-semibold hover:from-[#7C4AE8] hover:to-[#9069E8] transition-all shadow-lg flex items-center gap-2"
            >
              <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path d="M12 5v14M5 12h14"/>
              </svg>
              Criar Template
            </button>
          </div>
        </DialogContent>
      </Dialog>
      {/* Modal Editar Template */}
      <Dialog open={openEditarTemplateModal} onOpenChange={setOpenEditarTemplateModal}>
        <DialogContent className="max-w-2xl w-full bg-gradient-to-br from-[#181A2A] to-[#23244A] border border-[#2B254A] rounded-2xl shadow-2xl p-0 flex flex-col max-h-[90vh] overflow-hidden" hideDefaultClose>
          {/* Header */}
          <div className="flex items-start justify-between px-6 pt-6 pb-4 border-b border-[#2B254A]">
            <div className="flex flex-col gap-1">
              <DialogTitle className="text-2xl font-bold text-white m-0 flex items-center gap-2">
                Editar Template
              </DialogTitle>
              <p className="text-sm text-gray-400 mt-1">
                Configure uma mensagem automática para ser enviada após eventos de pagamento
              </p>
            </div>
            <button
              onClick={() => {
                setOpenEditarTemplateModal(false);
                setTemplateEditando(null);
              }}
              className="text-gray-400 hover:text-white transition-colors p-1 rounded-lg hover:bg-[#2B254A]"
            >
              <X size={20} />
            </button>
          </div>

          {/* Content - Scrollable */}
          <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6">
            {/* Configuração Básica */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-white">Configuração Básica</h3>
              
              {/* Sessão WhatsApp */}
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-white">
                  Sessão WhatsApp <span className="text-red-400">*</span>
                </label>
                <select
                  value={sessaoTemplate}
                  onChange={(e) => setSessaoTemplate(e.target.value)}
                  className="w-full px-4 py-2.5 bg-[#23244A] border border-[#2B254A] rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-[#8B5CF6] focus:border-transparent"
                >
                  <option value="">Selecione uma sessão</option>
                  {sessoes.filter(s => s.status === 'conectado').map(sessao => (
                    <option key={sessao.id} value={sessao.id}>{sessao.nome}</option>
                  ))}
                </select>
              </div>

              {/* Evento */}
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-white">
                  Evento <span className="text-red-400">*</span>
              </label>
              <select
                value={categoriaTemplate}
                onChange={(e) => setCategoriaTemplate(e.target.value)}
                className="w-full px-4 py-2.5 bg-[#23244A] border border-[#2B254A] rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-[#8B5CF6] focus:border-transparent"
              >
                <option value="pagamento_confirmado">Pagamento Confirmado</option>
                <option value="entrega_produto">Entrega de Produto</option>
                <option value="pagamento_pendente">Pagamento Pendente</option>
                <option value="pagamento_falhou">Pagamento Falhou</option>
                <option value="pagamento_reembolsado">Pagamento Reembolsado</option>
                <option value="pagamento_expirado">Pagamento Expirado</option>
                <option value="pagamento_cancelado">Pagamento Cancelado</option>
              </select>
              </div>
            </div>

            {/* Mensagem */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-white">Mensagem</h3>
              </div>
              
              {/* Inserir variável */}
              <div className="space-y-2">
                <label className="block text-sm text-gray-400">Inserir variável</label>
                <div className="flex flex-nowrap gap-1.5 overflow-x-auto pb-1">
                  <button
                    type="button"
                    onClick={() => {
                      const currentText = mensagemTemplate || ""
                      const newText = currentText + (currentText && !currentText.endsWith(" ") ? " " : "") + "{{customer_name}}"
                      setMensagemTemplate(newText)
                    }}
                    className="px-2 py-1.5 bg-[#7c44f1] border border-[#7c44f1] rounded-md text-white text-xs hover:bg-[#6d3dd9] transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0"
                  >
                    <svg width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                      <path d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
                    </svg>
                    Nome
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const currentText = mensagemTemplate || ""
                      const newText = currentText + (currentText && !currentText.endsWith(" ") ? " " : "") + "{{amount}}"
                      setMensagemTemplate(newText)
                    }}
                    className="px-2 py-1.5 bg-[#7c44f1] border border-[#7c44f1] rounded-md text-white text-xs hover:bg-[#6d3dd9] transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0"
                  >
                    <svg width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                      <path d="M12 2v20M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"/>
                    </svg>
                    Valor
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const currentText = mensagemTemplate || ""
                      const newText = currentText + (currentText && !currentText.endsWith(" ") ? " " : "") + "{{product_title}}"
                      setMensagemTemplate(newText)
                    }}
                    className="px-2 py-1.5 bg-[#7c44f1] border border-[#7c44f1] rounded-md text-white text-xs hover:bg-[#6d3dd9] transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0"
                  >
                    <svg width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                      <path d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/>
                    </svg>
                    Produto
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const currentText = mensagemTemplate || ""
                      const newText = currentText + (currentText && !currentText.endsWith(" ") ? " " : "") + "{{product_url}}"
                      setMensagemTemplate(newText)
                    }}
                    className="px-2 py-1.5 bg-[#7c44f1] border border-[#7c44f1] rounded-md text-white text-xs hover:bg-[#6d3dd9] transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0"
                  >
                    <svg width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                      <path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71"/>
                      <path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71"/>
                    </svg>
                    Link Produto
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const currentText = mensagemTemplate || ""
                      const newText = currentText + (currentText && !currentText.endsWith(" ") ? " " : "") + "{{checkout_url}}"
                      setMensagemTemplate(newText)
                    }}
                    className="px-2 py-1.5 bg-[#7c44f1] border border-[#7c44f1] rounded-md text-white text-xs hover:bg-[#6d3dd9] transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0"
                  >
                    <svg width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                      <path d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"/>
                    </svg>
                    Link Checkout
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const currentText = mensagemTemplate || ""
                      const newText = currentText + (currentText && !currentText.endsWith(" ") ? " " : "") + "{{payment_id}}"
                      setMensagemTemplate(newText)
                    }}
                    className="px-2 py-1.5 bg-[#7c44f1] border border-[#7c44f1] rounded-md text-white text-xs hover:bg-[#6d3dd9] transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0"
                  >
                    <svg width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                      <path d="M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 114 0v1m-4 0a2 2 0 104 0m-5 8a2 2 0 100-4 2 2 0 000 4zm0 0c1.306 0 2.417.835 2.83 2M9 14a3.001 3.001 0 00-2.83 2M15 11h3m-3 4h2"/>
                    </svg>
                    ID Pedido
                  </button>
                </div>
              </div>

              {/* Tabs Editar/Preview */}
              <div className="flex gap-2 border-b border-[#2B254A]">
                <button
                  type="button"
                  onClick={() => setPreviewTab("edit")}
                  className={`px-4 py-2 text-sm font-medium transition-colors ${
                    previewTab === "edit"
                      ? "text-[#8B5CF6] border-b-2 border-[#8B5CF6]"
                      : "text-gray-400 hover:text-white"
                  }`}
                >
                  Editar
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewTab("preview")}
                  className={`px-4 py-2 text-sm font-medium transition-colors ${
                    previewTab === "preview"
                      ? "text-[#8B5CF6] border-b-2 border-[#8B5CF6]"
                      : "text-gray-400 hover:text-white"
                  }`}
                >
                  Preview
                </button>
              </div>
              {/* Text Area / Preview */}
              {previewTab === "edit" ? (
                <textarea
                  value={mensagemTemplate}
                  onChange={handleMensagemTemplateChange}
                  placeholder="Digite sua mensagem aqui..."
                  rows={8}
                  className="w-full px-4 py-3 bg-[#181A2A] border border-[#2B254A] rounded-lg text-white text-sm placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#8B5CF6] focus:border-transparent resize-none"
                />
              ) : (
                <div className="w-full px-6 py-5 bg-[#0F1117] border border-[#1A1C2E] rounded-xl text-white min-h-[280px]">
                  {mensagemTemplate ? (
                    <div className="space-y-2.5 text-sm leading-relaxed">
                      {mensagemTemplate.split('\n').map((line, lineIndex) => {
                        const isFirstLine = lineIndex === 0;
                        const isBoldLine = isFirstLine && line.includes('Pagamento Confirmado');
                        
                        return (
                          <div key={lineIndex} className={isBoldLine ? "text-sm font-bold" : ""}>
                            {line.split(/(\{\{[^}]+\}\})/g).map((part, partIndex) => {
                        // Verifica se é uma variável
                        const variableMatch = part.match(/\{\{([^}]+)\}\}/);
                        if (variableMatch) {
                          const variableName = variableMatch[1];
                          // Mapeia variáveis para ícones e labels
                          const variableConfig: { [key: string]: { icon: React.ReactElement; label: string } } = {
                            customer_name: {
                              icon: (
                                      <svg width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                  <path d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
                                </svg>
                              ),
                              label: "{{customer_name}}"
                            },
                            amount: {
                              icon: (
                                      <svg width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                  <path d="M12 2v20M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"/>
                                </svg>
                              ),
                              label: "{{amount}}"
                            },
                            product_title: {
                              icon: (
                                      <svg width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                  <path d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/>
                                </svg>
                              ),
                              label: "{{product_title}}"
                            },
                            product_url: {
                              icon: (
                                      <svg width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                  <path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71"/>
                                  <path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71"/>
                                </svg>
                              ),
                              label: "{{product_url}}"
                            },
                            checkout_url: {
                              icon: (
                                      <svg width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                  <path d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"/>
                                </svg>
                              ),
                              label: "{{checkout_url}}"
                            },
                            payment_id: {
                              icon: (
                                      <svg width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                  <path d="M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 114 0v1m-4 0a2 2 0 104 0m-5 8a2 2 0 100-4 2 2 0 000 4zm0 0c1.306 0 2.417.835 2.83 2M9 14a3.001 3.001 0 00-2.83 2M15 11h3m-3 4h2"/>
                                </svg>
                              ),
                              label: "{{payment_id}}"
                                  },
                                  nome: {
                                    icon: (
                                      <svg width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                        <path d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
                                      </svg>
                                    ),
                                    label: "{{nome}}"
                                  },
                                  produto: {
                                    icon: (
                                      <svg width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                        <path d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/>
                                      </svg>
                                    ),
                                    label: "{{produto}}"
                                  },
                                  valor: {
                                    icon: (
                                      <svg width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                        <path d="M12 2v20M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"/>
                                      </svg>
                                    ),
                                    label: "{{valor}}"
                            }
                          };
                          
                          const config = variableConfig[variableName] || {
                            icon: (
                                    <svg width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                <path d="M7 8h10M7 12h10m-7 4h7"/>
                              </svg>
                            ),
                            label: part
                          };
                          
                          return (
                            <span
                                    key={partIndex}
                                    className="inline-flex items-center gap-1 px-2 py-0.5 bg-[#181A2A] border border-[#3B82F6] rounded-full text-white text-xs font-medium"
                            >
                              <span className="text-[#60A5FA]">
                                {config.icon}
                              </span>
                              <span>{config.label}</span>
                            </span>
                          );
                        }
                              // Texto normal - processa asteriscos para negrito
                        if (part) {
                                // Processa texto com asteriscos para negrito
                                const parts = part.split(/(\*[^*]+\*)/g);
                          return (
                                  <span key={partIndex} className="inline">
                                    {parts.map((textPart, textIndex) => {
                                      if (textPart.startsWith('*') && textPart.endsWith('*')) {
                                        return (
                                          <strong key={textIndex} className="font-bold">
                                            {textPart.slice(1, -1)}
                                          </strong>
                                        );
                                      }
                                      return <span key={textIndex}>{textPart}</span>;
                                    })}
                            </span>
                          );
                        }
                        return null;
                            })}
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <span className="text-gray-500">Digite uma mensagem para ver o preview...</span>
                  )}
                </div>
              )}
              {/* Dica */}
              <div className="p-3 bg-[#23244A]/50 border border-[#2B254A] rounded-lg">
                <p className="text-xs text-gray-400 flex items-center gap-2">
                  <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" className="text-yellow-400">
                    <path d="M12 2v1m0 18v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"/>
                  </svg>
                  <span><strong className="text-white">Dica:</strong> Clique nos botões acima para inserir variáveis automaticamente</span>
                </p>
              </div>
            </div>
            {/* Variáveis disponíveis */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-[#A084E8] flex items-center gap-2">
                <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" className="text-[#A084E8]">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                </svg>
                Variáveis disponíveis
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                <div className="px-3 py-2.5 bg-[#7c44f1] border border-[#7c44f1] rounded-lg">
                  <div className="flex items-start gap-2">
                    <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" className="text-white flex-shrink-0 mt-0.5">
                      <path d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
                    </svg>
                    <div className="flex-1 min-w-0">
                      <code className="text-xs text-white font-mono block mb-1">{`{{customer_name}}`}</code>
                      <p className="text-xs text-white/90 leading-relaxed">Nome do cliente</p>
                    </div>
                  </div>
                </div>
                <div className="px-3 py-2.5 bg-[#7c44f1] border border-[#7c44f1] rounded-lg">
                  <div className="flex items-start gap-2">
                    <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" className="text-white flex-shrink-0 mt-0.5">
                      <path d="M12 2v20M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"/>
                    </svg>
                    <div className="flex-1 min-w-0">
                      <code className="text-xs text-white font-mono block mb-1">{`{{amount}}`}</code>
                      <p className="text-xs text-white/90 leading-relaxed">Valor formatado do pagamento</p>
                    </div>
                  </div>
                </div>
                <div className="px-3 py-2.5 bg-[#7c44f1] border border-[#7c44f1] rounded-lg">
                  <div className="flex items-start gap-2">
                    <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" className="text-white flex-shrink-0 mt-0.5">
                      <path d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/>
                    </svg>
                    <div className="flex-1 min-w-0">
                      <code className="text-xs text-white font-mono block mb-1">{`{{product_title}}`}</code>
                      <p className="text-xs text-white/90 leading-relaxed">Nome do produto</p>
                    </div>
                  </div>
                </div>
                <div className="px-3 py-2.5 bg-[#7c44f1] border border-[#7c44f1] rounded-lg">
                  <div className="flex items-start gap-2">
                    <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" className="text-white flex-shrink-0 mt-0.5">
                      <path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71"/>
                      <path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71"/>
                    </svg>
                    <div className="flex-1 min-w-0">
                      <code className="text-xs text-white font-mono block mb-1">{`{{product_url}}`}</code>
                      <p className="text-xs text-white/90 leading-relaxed">Link do produto (mesmo que vai no email. Deixe vazio se não configurado)</p>
                    </div>
                  </div>
                </div>
                <div className="px-3 py-2.5 bg-[#7c44f1] border border-[#7c44f1] rounded-lg">
                  <div className="flex items-start gap-2">
                    <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" className="text-white flex-shrink-0 mt-0.5">
                      <path d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"/>
                    </svg>
                    <div className="flex-1 min-w-0">
                      <code className="text-xs text-white font-mono block mb-1">{`{{checkout_url}}`}</code>
                      <p className="text-xs text-white/90 leading-relaxed">URL da página de checkout onde o cliente comprou</p>
                    </div>
                  </div>
                </div>
                <div className="px-3 py-2.5 bg-[#7c44f1] border border-[#7c44f1] rounded-lg">
                  <div className="flex items-start gap-2">
                    <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" className="text-white flex-shrink-0 mt-0.5">
                      <path d="M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 114 0v1m-4 0a2 2 0 104 0m-5 8a2 2 0 100-4 2 2 0 000 4zm0 0c1.306 0 2.417.835 2.83 2M9 14a3.001 3.001 0 00-2.83 2M15 11h3m-3 4h2"/>
                    </svg>
                    <div className="flex-1 min-w-0">
                      <code className="text-xs text-white font-mono block mb-1">{`{{payment_id}}`}</code>
                      <p className="text-xs text-white/90 leading-relaxed">ID único do pagamento</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* Tipo de Envio */}
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-white">
                Tipo de Envio
              </label>
              <select
                value={tipoEnvioTemplate}
                onChange={(e) => {
                  setTipoEnvioTemplate(e.target.value)
                  // Limpar arquivos quando mudar o tipo
                  if (e.target.value !== "arquivo") setArquivoTemplate(null)
                  if (e.target.value !== "imagem") setImagemTemplate(null)
                }}
                className="w-full px-4 py-2.5 bg-[#23244A] border border-[#2B254A] rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-[#8B5CF6] focus:border-transparent"
              >
                <option value="texto">Apenas Texto</option>
                <option value="arquivo">Texto + Arquivo</option>
                <option value="imagem">Texto + Imagem</option>
              </select>
            </div>

            {/* Upload de Arquivo */}
            {tipoEnvioTemplate === "arquivo" && (
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-white">
                  Upload de Arquivo
              </label>
                <div className="relative">
                  <input
                    type="file"
                    onChange={(e) => {
                      const file = e.target.files?.[0] || null
                      setArquivoTemplate(file)
                    }}
                    accept=".pdf,.doc,.docx,.txt,.xls,.xlsx"
                    className="w-full px-4 py-2.5 bg-[#23244A] border border-[#2B254A] rounded-lg text-white file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-[#7c44f1] file:text-white hover:file:bg-[#6d3dd9] file:cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#8B5CF6] focus:border-transparent"
                  />
            </div>
                {arquivoTemplate && (
                  <p className="text-xs text-gray-400">
                    Arquivo selecionado: {arquivoTemplate.name}
                  </p>
                )}
              </div>
            )}

            {/* Upload de Imagem */}
            {tipoEnvioTemplate === "imagem" && (
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-white">
                  Upload de Imagem
                </label>
                <div className="relative">
                <input
                    type="file"
                    onChange={(e) => {
                      const file = e.target.files?.[0] || null
                      setImagemTemplate(file)
                    }}
                    accept="image/*"
                    className="w-full px-4 py-2.5 bg-[#23244A] border border-[#2B254A] rounded-lg text-white file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-[#7c44f1] file:text-white hover:file:bg-[#6d3dd9] file:cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#8B5CF6] focus:border-transparent"
                  />
                </div>
                {imagemTemplate && (
                  <div className="mt-2">
                    <p className="text-xs text-gray-400 mb-2">
                      Imagem selecionada: {imagemTemplate.name}
                    </p>
                    <div className="relative w-full max-w-xs h-48 bg-[#181A2A] border border-[#2B254A] rounded-lg overflow-hidden">
                      <img
                        src={URL.createObjectURL(imagemTemplate)}
                        alt="Preview"
                        className="w-full h-full object-contain"
                      />
                    </div>
                  </div>
                )}
              </div>
            )}
            {/* Configurações Avançadas */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-white">Configurações Avançadas</h3>
              
              {/* Delay */}
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-white">
                  Delay (minutos)
              </label>
                <input
                  type="number"
                  value={delayTemplate}
                  onChange={(e) => setDelayTemplate(e.target.value)}
                  min="0"
                  className="w-full px-4 py-2.5 bg-[#23244A] border border-[#2B254A] rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-[#8B5CF6] focus:border-transparent"
                />
                <p className="text-xs text-gray-400">Tempo de espera antes de enviar a mensagem (0 = Imediato)</p>
              </div>

              {/* Enviar para Cliente */}
              <div className="flex items-center justify-between p-4 bg-[#23244A] border border-[#2B254A] rounded-lg">
                <div className="flex-1 mr-4">
                  <label className="block text-sm font-semibold text-white mb-1 cursor-pointer" htmlFor="switch-cliente-edit">
                    Enviar para Cliente
                  </label>
                  <p className="text-xs text-gray-400">Enviar mensagem para o cliente que fez o pagamento</p>
                </div>
                <div className="shrink-0">
                  <Switch
                    id="switch-cliente-edit"
                  checked={aClienteTemplate}
                    onCheckedChange={setAClienteTemplate}
                    className="data-[state=checked]:bg-[#7c44f1] data-[state=unchecked]:bg-[#3B3F5C] [&>span]:!bg-white [&>span]:!shadow-md"
                  />
                </div>
              </div>

              {/* Enviar para Admin */}
              <div className="flex items-center justify-between p-4 bg-[#23244A] border border-[#2B254A] rounded-lg">
                <div className="flex-1 mr-4">
                  <label className="block text-sm font-semibold text-white mb-1 cursor-pointer" htmlFor="switch-admin-edit">
                    Enviar para Admin
              </label>
                  <p className="text-xs text-gray-400">Enviar cópia da mensagem para um administrador</p>
                </div>
                <div className="shrink-0">
                  <Switch
                    id="switch-admin-edit"
                    checked={aAdminTemplate}
                    onCheckedChange={setAAdminTemplate}
                    className="data-[state=checked]:bg-[#7c44f1] data-[state=unchecked]:bg-[#3B3F5C] [&>span]:!bg-white [&>span]:!shadow-md"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="flex justify-end gap-3 px-6 pb-6 pt-4 border-t border-[#2B254A]">
            <button
              onClick={() => {
                setOpenEditarTemplateModal(false);
                setTemplateEditando(null);
              }}
              className="px-5 py-2 rounded-xl text-gray-300 hover:text-white bg-[#23244A] border border-[#2B254A] hover:bg-[#2B254A] transition-all font-medium"
            >
              Cancelar
            </button>
            <button
              onClick={() => {
                if (!mensagemTemplate.trim() || !sessaoTemplate) {
                  alert('Por favor, preencha todos os campos obrigatórios');
                  return;
                }
                if (templateEditando) {
                  setTemplates(templates.map(t => 
                    t.id === templateEditando 
                      ? {
                          ...t,
                          categoria: categoriaTemplate,
                          sessaoId: sessaoTemplate,
                          mensagem: mensagemTemplate,
                          apenasTexto: tipoEnvioTemplate === "texto",
                          tipoEnvio: tipoEnvioTemplate,
                          arquivo: arquivoTemplate,
                          imagem: imagemTemplate,
                          aCliente: aClienteTemplate
                        }
                      : t
                  ));
                }
                setOpenEditarTemplateModal(false);
                setTemplateEditando(null);
              }}
              className="px-5 py-2 rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#A084E8] text-white font-semibold hover:from-[#7C4AE8] hover:to-[#9069E8] transition-all shadow-lg flex items-center gap-2"
            >
              <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path d="M5 13l4 4L19 7"/>
              </svg>
              Salvar Alterações
            </button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Modal de configuração de email de suporte */}
      <Dialog open={openEmailModal} onOpenChange={setOpenEmailModal}>
        <DialogContent className="max-w-sm w-full p-6 rounded-2xl bg-white shadow-xl border border-gray-200 flex flex-col gap-6">
          <div>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Configurar Email de Suporte</h2>
            <label className="block text-sm font-medium text-gray-900 mb-1">Email</label>
            <input
              type="email"
              className="w-full rounded-lg border border-gray-200 bg-gray-50 px-4 py-3 text-base text-gray-900 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-600 mb-4"
              placeholder="Digite o email de suporte"
              value={tempEmail}
              onChange={handleSupportEmailChange}
            />
          </div>
          <div className="flex justify-start gap-2 mt-2">
            <button
              type="button"
              className="px-5 py-2 rounded-lg border border-gray-200 bg-white text-gray-900 font-medium hover:bg-gray-100 transition-all"
              onClick={() => setOpenEmailModal(false)}
            >
              Cancelar
            </button>
            <button
              type="button"
              className="px-5 py-2 rounded-lg bg-blue-600 text-white font-semibold shadow hover:bg-blue-700 transition-all"
              onClick={() => { 
                setSupportEmail(tempEmail); 
                localStorage.setItem('appmax_support_email', tempEmail);
                setOpenEmailModal(false) 
              }}
            >
              Salvar
            </button>
          </div>
        </DialogContent>
      </Dialog>
      {/* Modal de configuração de WhatsApp de suporte */}
      <Dialog open={openWhatsappModal} onOpenChange={setOpenWhatsappModal}>
        <DialogContent className="max-w-sm w-full p-6 rounded-2xl bg-white shadow-xl border border-gray-200 flex flex-col gap-6">
          <div>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Configurar WhatsApp de Suporte</h2>
            <label className="block text-sm font-medium text-gray-900 mb-1">Número do WhatsApp</label>
            <input
              type="tel"
              className="w-full rounded-lg border border-gray-200 bg-gray-50 px-4 py-3 text-base text-gray-900 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-600 mb-1"
              placeholder="Ex: 5561999999999"
              value={tempWhatsapp}
              onChange={handleSupportWhatsappChange}
            />
            <span className="text-xs text-gray-500">Digite o número com código do país (Ex: 55 para Brasil)</span>
          </div>
          <div className="flex justify-start gap-2 mt-2">
            <button
              type="button"
              className="px-5 py-2 rounded-lg border border-gray-200 bg-white text-gray-900 font-medium hover:bg-gray-100 transition-all"
              onClick={() => setOpenWhatsappModal(false)}
            >
              Cancelar
            </button>
            <button
              type="button"
              className="px-5 py-2 rounded-lg bg-blue-600 text-white font-semibold shadow hover:bg-blue-700 transition-all"
              onClick={() => { 
                setSupportWhatsapp(tempWhatsapp); 
                localStorage.setItem('appmax_support_whatsapp', tempWhatsapp);
                setOpenWhatsappModal(false) 
              }}
            >
              Salvar
            </button>
          </div>
        </DialogContent>
      </Dialog>
      {/* Adicionar o Dialog de sucesso ao final do componente */}
      <Dialog open={openSuccessModal} onOpenChange={(open) => {
        setOpenSuccessModal(open);
        // Quando fechar o modal e for um novo app criado, redirecionar para "Gerenciar Apps"
        if (!open && novoAppCriado) {
          setSelectedMenu('meusapps');
          setSelectedSub('Gerenciar Apps');
          setEtapaFormulario(1);
          resetNovoApp();
          setNovoAppCriado(false);
        }
      }}>
        <DialogContent className="max-w-sm w-full p-8 rounded-2xl bg-white shadow-2xl border border-gray-200 flex flex-col items-center gap-6 text-center animate-fade-in">
          <DialogTitle>{successMessage}</DialogTitle>
          <div className="flex flex-col items-center gap-3">
            <svg width="48" height="48" fill="none" viewBox="0 0 24 24" className="mx-auto mb-2 text-green-500">
              <circle cx="12" cy="12" r="10" fill="#4fb915" opacity="0.15" />
              <path d="M7 13l3 3 7-7" stroke="#4fb915" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            {/* <h2 className="text-2xl font-bold text-gray-900">{successMessage}</h2> Removido, pois DialogTitle já faz esse papel */}
            <p className="text-gray-500 text-base">Seu app já aparece em Gerenciar Apps.</p>
          </div>
            <button
            type="button"
            className="mt-4 px-6 py-3 rounded-lg bg-green-500 text-white font-bold shadow hover:bg-green-600 transition-all"
            onClick={() => {
              setOpenSuccessModal(false);
              // Se for um novo app criado, redirecionar para "Gerenciar Apps"
              if (novoAppCriado) {
                setSelectedMenu('meusapps');
                setSelectedSub('Gerenciar Apps');
                setEtapaFormulario(1);
                resetNovoApp();
                setNovoAppCriado(false);
              }
            }}
          >
            OK
          </button>
        </DialogContent>
      </Dialog>
      {/* Modal Novo Cliente */}
      {showNovoClienteModal && (
        <div 
          className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4"
          onClick={(e) => {
            // Fechar o modal e limpar campos se clicar no backdrop
            if (e.target === e.currentTarget) {
              setNovoClienteNome('');
              setNovoClienteEmail('');
              setNovoClienteSenha('');
              setNovoClienteTelefone('');
              setNovoClienteAppsSelecionados([]);
              setShowNovoClienteModal(false);
            }
          }}
        >
          <div className="bg-gradient-to-br from-gray-800/90 to-gray-900/90 backdrop-blur-xl border border-gray-600/30 rounded-3xl max-w-lg w-full max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="p-8">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h2 className="text-2xl font-bold bg-gradient-to-r from-white to-purple-200 bg-clip-text text-transparent">Novo Cliente</h2>
                  <p className="text-gray-400 mt-1">Preencha as informações para criar um novo cliente</p>
                </div>
                <button
                  onClick={() => {
                    // Limpar todos os campos ao fechar o modal
                    setNovoClienteNome('');
                    setNovoClienteEmail('');
                    setNovoClienteSenha('');
                    setNovoClienteTelefone('');
                    setNovoClienteAppsSelecionados([]);
                    setShowNovoClienteModal(false);
                  }}
                  className="p-2 text-gray-400 hover:text-white hover:bg-gray-700/50 rounded-xl transition-all duration-200"
                >
                  <svg width="24" height="24" fill="none" viewBox="0 0 24 24"><path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="2"/></svg>
                </button>
              </div>
              <form onSubmit={(e) => {
                e.preventDefault();
                if (!novoClienteNome || !novoClienteEmail || !novoClienteSenha) {
                  alert('Por favor, preencha todos os campos obrigatórios');
                  return;
                }
                const novoCliente = {
                  id: Date.now().toString(),
                  nome: novoClienteNome,
                  email: novoClienteEmail,
                  senha: novoClienteSenha,
                  telefone: novoClienteTelefone || '',
                  appsSelecionados: novoClienteAppsSelecionados,
                  dataCadastro: new Date().toISOString(),
                  ultimoAcesso: null,
                  statusEmail: 'Não enviado'
                };
                setClientes([...clientes, novoCliente]);
                localStorage.setItem('appmax_clientes', JSON.stringify([...clientes, novoCliente]));
                setNovoClienteNome('');
                setNovoClienteEmail('');
                setNovoClienteSenha('');
                setNovoClienteTelefone('');
                setNovoClienteAppsSelecionados([]);
                setShowNovoClienteModal(false);
              }}>
                <div className="space-y-3">
                  <label className="block text-sm font-medium text-purple-300">Produtos</label>
                  {appsCriados.length === 0 ? (
                    <div className="p-4 bg-gray-700/30 border border-gray-500/20 rounded-xl">
                      <p className="text-gray-400 text-sm">Nenhum app criado ainda. Crie um app primeiro para associar aos clientes.</p>
                    </div>
                  ) : (
                    <div className="space-y-3 max-h-60 overflow-y-auto">
                      {appsCriados.map((app) => (
                        <label 
                          key={app.id}
                          className="flex items-center gap-3 p-3 bg-gray-700/30 border border-gray-500/20 rounded-xl hover:bg-gray-700/50 transition-all cursor-pointer group"
                        >
                          <div className="relative">
                            <input 
                              type="checkbox" 
                              className="sr-only"
                              checked={novoClienteAppsSelecionados.includes(app.id)}
                              onChange={(e) => {
                                if (e.target.checked) {
                                  setNovoClienteAppsSelecionados([...novoClienteAppsSelecionados, app.id]);
                                } else {
                                  setNovoClienteAppsSelecionados(novoClienteAppsSelecionados.filter(id => id !== app.id));
                                }
                              }}
                            />
                            <div className={`w-6 h-6 border-2 rounded-lg transition-all flex items-center justify-center ${
                              novoClienteAppsSelecionados.includes(app.id)
                                ? 'bg-purple-600 border-purple-500'
                                : 'bg-gray-600/50 border-gray-500/30 group-hover:bg-gray-500/50'
                            }`}>
                              {novoClienteAppsSelecionados.includes(app.id) && (
                                <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24"><path d="M20 6L9 17l-5-5" stroke="currentColor" strokeWidth="2"/></svg>
                              )}
                            </div>
                          </div>
                          <div className="flex items-center gap-3 flex-1">
                            <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-purple-600 rounded-lg flex items-center justify-center">
                              {app.logoFile ? (
                                <img src={app.logoFile} alt={app.nome} className="w-full h-full rounded-lg object-cover" />
                              ) : (
                                <svg width="16" height="16" fill="none" viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" stroke="currentColor" strokeWidth="2"/></svg>
                              )}
                            </div>
                            <span className="text-white font-medium">{app.nome}</span>
                          </div>
                        </label>
                      ))}
                    </div>
                  )}
                </div>
                
                <div className="flex justify-end gap-4 pt-6">
                  <button
                    type="button"
                    onClick={() => setShowNovoClienteModal(false)}
                    className="px-6 py-3 text-gray-400 hover:text-white hover:bg-gray-700/50 rounded-xl transition-all duration-200 font-medium"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="px-8 py-3 bg-gradient-to-r from-purple-600 to-purple-700 text-white rounded-xl hover:from-purple-500 hover:to-purple-600 transition-all duration-200 font-medium shadow-lg hover:shadow-purple-500/25"
                  >
                    Salvar Cliente
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
      {/* Modal Editar Cliente */}
      {showEditarClienteModal && clienteEditando && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-gradient-to-br from-gray-800/90 to-gray-900/90 backdrop-blur-xl border border-gray-600/30 rounded-3xl max-w-lg w-full max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="p-8">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h2 className="text-2xl font-bold bg-gradient-to-r from-white to-purple-200 bg-clip-text text-transparent">Editar Cliente</h2>
                  <p className="text-gray-400 mt-1">Atualize as informações do cliente</p>
                </div>
                <button
                  onClick={() => {
                    setShowEditarClienteModal(false);
                    setClienteEditando(null);
                  }}
                  className="p-2 text-gray-400 hover:text-white hover:bg-gray-700/50 rounded-xl transition-all duration-200"
                >
                  <svg width="24" height="24" fill="none" viewBox="0 0 24 24"><path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="2"/></svg>
                </button>
              </div>
              
              <form 
                className="space-y-6"
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!clienteEditando.email) {
                    alert('Por favor, preencha pelo menos o email');
                    return;
                  }
                  
                  const novosClientes = clientes.map(c => 
                    c.id === clienteEditando.id
                      ? {
                          ...c,
                          nome: clienteEditando.nome || 'Cliente',
                          email: clienteEditando.email,
                          telefone: clienteEditando.telefone || '',
                          appsIds: clienteEditando.appsIds
                        }
                      : c
                  );
                  
                  setClientes(novosClientes);
                  localStorage.setItem('appmax_clientes', JSON.stringify(novosClientes));
                  
                  setShowEditarClienteModal(false);
                  setClienteEditando(null);
                }}
              >
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-purple-300">Nome</label>
                  <input
                    type="text"
                    value={clienteEditando.nome}
                    onChange={(e) => handleClienteEditandoChange('nome', e.target.value)}
                    placeholder="Digite o nome do cliente"
                    className="w-full px-4 py-3 bg-gray-700/50 border border-gray-500/30 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500/50 transition-all backdrop-blur-sm"
                  />
                </div>
                
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-purple-300">Email *</label>
                  <input
                    type="email"
                    value={clienteEditando.email}
                    onChange={(e) => handleClienteEditandoChange('email', e.target.value)}
                    placeholder="Digite o email do cliente"
                    className="w-full px-4 py-3 bg-gray-700/50 border border-gray-500/30 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500/50 transition-all backdrop-blur-sm"
                    required
                  />
                </div>
                
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-purple-300">Telefone</label>
                  <input
                    type="tel"
                    value={clienteEditando.telefone}
                    onChange={(e) => handleClienteEditandoChange('telefone', e.target.value)}
                    placeholder="(99) 99999-9999"
                    className="w-full px-4 py-3 bg-gray-700/50 border border-gray-500/30 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500/50 transition-all backdrop-blur-sm"
                  />
                </div>
                
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-purple-300">Data de Cadastro</label>
                  <input
                    type="text"
                    value={clienteEditando.dataCadastro}
                    onChange={(e) => handleClienteEditandoChange('dataCadastro', e.target.value)}
                    placeholder="dd/mm/aaaa"
                    className="w-full px-4 py-3 bg-gray-700/50 border border-gray-500/30 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500/50 transition-all backdrop-blur-sm"
                  />
                </div>
                <div className="space-y-3">
                  <label className="block text-sm font-medium text-purple-300">Produtos</label>
                  {appsCriados.length === 0 ? (
                    <div className="p-4 bg-gray-700/30 border border-gray-500/20 rounded-xl">
                      <p className="text-gray-400 text-sm">Nenhum app criado ainda. Crie um app primeiro para associar aos clientes.</p>
                    </div>
                  ) : (
                    <div className="space-y-3 max-h-60 overflow-y-auto">
                      {appsCriados.map((app) => (
                        <label 
                          key={app.id}
                          className="flex items-center gap-3 p-3 bg-gray-700/30 border border-gray-500/20 rounded-xl hover:bg-gray-700/50 transition-all cursor-pointer group"
                        >
                          <div className="relative">
                            <input 
                              type="checkbox" 
                              className="sr-only"
                              checked={clienteEditando.appsIds.includes(app.id)}
                              onChange={(e) => {
                                if (e.target.checked) {
                                  setClienteEditando({
                                    ...clienteEditando,
                                    appsIds: [...clienteEditando.appsIds, app.id]
                                  });
                                } else {
                                  setClienteEditando({
                                    ...clienteEditando,
                                    appsIds: clienteEditando.appsIds.filter(id => id !== app.id)
                                  });
                                }
                              }}
                            />
                            <div className={`w-6 h-6 border-2 rounded-lg transition-all flex items-center justify-center ${
                              clienteEditando.appsIds.includes(app.id)
                                ? 'bg-purple-600 border-purple-500'
                                : 'bg-gray-600/50 border-gray-500/30 group-hover:bg-gray-500/50'
                            }`}>
                              {clienteEditando.appsIds.includes(app.id) && (
                                <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24"><path d="M20 6L9 17l-5-5" stroke="currentColor" strokeWidth="2"/></svg>
                              )}
                            </div>
                          </div>
                          <div className="flex items-center gap-3 flex-1">
                            <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-purple-600 rounded-lg flex items-center justify-center">
                              {app.logoFile ? (
                                <img src={app.logoFile} alt={app.nome} className="w-full h-full rounded-lg object-cover" />
                              ) : (
                                <svg width="16" height="16" fill="none" viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" stroke="currentColor" strokeWidth="2"/></svg>
                              )}
                            </div>
                            <span className="text-white font-medium">{app.nome}</span>
                          </div>
                        </label>
                      ))}
                    </div>
                  )}
                </div>
                
                <div className="flex justify-end gap-4 pt-6">
                  <button
                    type="button"
                    onClick={() => {
                      setShowEditarClienteModal(false);
                      setClienteEditando(null);
                    }}
                    className="px-6 py-3 text-gray-400 hover:text-white hover:bg-gray-700/50 rounded-xl transition-all duration-200 font-medium"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="px-8 py-3 bg-gradient-to-r from-purple-600 to-purple-700 text-white rounded-xl hover:from-purple-500 hover:to-purple-600 transition-all duration-200 font-medium shadow-lg hover:shadow-purple-500/25"
                  >
                    Salvar Alterações
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Modal Importar Clientes */}
      {showImportModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-gradient-to-br from-gray-800/90 to-gray-900/90 backdrop-blur-xl border border-gray-600/30 rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="p-8">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h2 className="text-2xl font-bold bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent">Importar Clientes</h2>
                  <p className="text-gray-400 mt-1">Importe seus clientes através de um arquivo CSV ou Excel</p>
                </div>
                <button
                  onClick={() => setShowImportModal(false)}
                  className="p-2 text-gray-400 hover:text-white hover:bg-gray-700/50 rounded-xl transition-all duration-200"
                >
                  <svg width="24" height="24" fill="none" viewBox="0 0 24 24"><path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="2"/></svg>
                </button>
              </div>
              
              <div className="flex justify-end mb-6">
                <button className="group flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl hover:from-blue-500 hover:to-blue-600 transition-all duration-200 shadow-lg hover:shadow-blue-500/25">
                  <svg width="16" height="16" fill="none" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2"/></svg>
                  <span className="font-medium">Baixar Template</span>
                </button>
              </div>
              
              <p className="text-gray-300 mb-8 leading-relaxed">
                Importe seus clientes através de um arquivo CSV ou Excel. O sistema atualizará os clientes existentes automaticamente com base no email e adicionará novos clientes. Você pode associar produtos aos clientes durante a importação, e eles terão acesso imediato após o processo.
              </p>
              
              <div className="bg-gradient-to-r from-red-500/10 to-red-600/10 border border-red-500/30 rounded-2xl p-6 mb-6">
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 bg-red-500/20 rounded-xl flex items-center justify-center flex-shrink-0">
                    <svg width="20" height="20" fill="none" viewBox="0 0 24 24" className="text-red-400"><path d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" stroke="currentColor" strokeWidth="2"/></svg>
                  </div>
                  <div>
                    <h4 className="font-semibold text-red-300 mb-2">Importante</h4>
                    <p className="text-red-200 text-sm leading-relaxed">
                      Para clientes com login completo (e-mail + senha), a senha padrão será gerada como: primeiro nome + 123. 
                      Exemplo: Se o nome do cliente for "João Silva", a senha será "joao123"
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="bg-gradient-to-r from-yellow-500/10 to-yellow-600/10 border border-yellow-500/30 rounded-2xl p-6 mb-8">
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 bg-yellow-500/20 rounded-xl flex items-center justify-center flex-shrink-0">
                    <svg width="20" height="20" fill="none" viewBox="0 0 24 24" className="text-yellow-400"><path d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" stroke="currentColor" strokeWidth="2"/></svg>
                  </div>
                  <div>
                    <h4 className="font-semibold text-yellow-300 mb-3">Atenção à validação dos dados</h4>
                    <ul className="text-yellow-200 text-sm space-y-2">
                      <li className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-yellow-400 rounded-full"></div>
                        Verifique se os nomes não contêm caracteres especiais inválidos
                      </li>
                      <li className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-yellow-400 rounded-full"></div>
                        Emails devem estar em formato válido (exemplo@dominio.com)
                      </li>
                      <li className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-yellow-400 rounded-full"></div>
                        Telefones devem estar no formato correto (apenas números)
                      </li>
                      <li className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-yellow-400 rounded-full"></div>
                        Confira se todos os campos obrigatórios estão preenchidos
                      </li>
                      <li className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-yellow-400 rounded-full"></div>
                        Baixe e use o template fornecido como referência
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
              
              <div className="space-y-4">
                <h4 className="font-semibold text-purple-300 text-lg">Arquivo de Importação</h4>
                <div className="border-2 border-dashed border-gray-500/30 rounded-2xl p-8 text-center bg-gray-700/20 hover:bg-gray-700/30 transition-all duration-200">
                  <div className="w-16 h-16 bg-gradient-to-r from-blue-500/20 to-blue-600/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <svg width="32" height="32" fill="none" viewBox="0 0 24 24" className="text-blue-400"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" stroke="currentColor" strokeWidth="2"/><path d="M14 2v6h6M16 13H8M16 17H8M10 9H8" stroke="currentColor" strokeWidth="2"/></svg>
                  </div>
                  <div className="text-gray-300 mb-4 font-medium">Nenhum arquivo selecionado</div>
                  <button className="px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl hover:from-blue-500 hover:to-blue-600 transition-all duration-200 font-medium shadow-lg hover:shadow-blue-500/25">
                    Escolher Arquivo
                  </button>
                  <p className="text-gray-400 text-sm mt-4">Formatos aceitos: CSV, Excel (.xlsx, .xls) - Máximo 5MB</p>
                </div>
              </div>
              <div className="flex justify-end gap-4 pt-8">
                <button
                  type="button"
                  onClick={() => setShowImportModal(false)}
                  className="px-6 py-3 text-gray-400 hover:text-white hover:bg-gray-700/50 rounded-xl transition-all duration-200 font-medium"
                >
                  Cancelar
                </button>
                <button
                  type="button"
                  className="px-8 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl hover:from-blue-500 hover:to-blue-600 transition-all duration-200 font-medium shadow-lg hover:shadow-blue-500/25"
                >
                  Importar Clientes
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      {/* Modal Exportar Clientes */}
      {showExportModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-gradient-to-br from-gray-800/90 to-gray-900/90 backdrop-blur-xl border border-gray-600/30 rounded-3xl max-w-2xl w-full shadow-2xl">
            <div className="p-8">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h2 className="text-2xl font-bold bg-gradient-to-r from-white to-green-200 bg-clip-text text-transparent">Exportar Clientes</h2>
                  <p className="text-gray-400 mt-1">Escolha o formato desejado para exportar os dados</p>
                </div>
                <button
                  onClick={() => setShowExportModal(false)}
                  className="p-2 text-gray-400 hover:text-white hover:bg-gray-700/50 rounded-xl transition-all duration-200"
                >
                  <svg width="24" height="24" fill="none" viewBox="0 0 24 24"><path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="2"/></svg>
                </button>
              </div>
              
              <div className="space-y-4">
                <div className="group border border-gray-500/30 rounded-2xl p-6 hover:bg-gray-700/30 transition-all duration-200 cursor-pointer bg-gray-700/20 hover:border-green-500/30">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-gradient-to-r from-green-500/20 to-green-600/20 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                        <svg width="24" height="24" fill="none" viewBox="0 0 24 24" className="text-green-400"><path d="M9 17H7A5 5 0 017 7h2M9 7h6a5 5 0 015 5v6a5 5 0 01-5 5H9a5 5 0 01-5-5v-6a5 5 0 015-5z" stroke="currentColor" strokeWidth="2"/></svg>
                      </div>
                      <div>
                        <div className="font-semibold text-white text-lg">Excel</div>
                        <div className="text-gray-400 text-sm">Planilha completa com todos os dados</div>
                      </div>
                    </div>
                    <svg width="20" height="20" fill="none" viewBox="0 0 24 24" className="text-gray-400 group-hover:text-green-400 transition-colors"><path d="M7 14l5 5 5-5M12 19V5" stroke="currentColor" strokeWidth="2"/></svg>
                  </div>
                </div>
                
                <div className="group border border-gray-500/30 rounded-2xl p-6 hover:bg-gray-700/30 transition-all duration-200 cursor-pointer bg-gray-700/20 hover:border-red-500/30">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-gradient-to-r from-red-500/20 to-red-600/20 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                        <svg width="24" height="24" fill="none" viewBox="0 0 24 24" className="text-red-400"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" stroke="currentColor" strokeWidth="2"/><path d="M14 2v6h6M16 13H8M16 17H8M10 9H8" stroke="currentColor" strokeWidth="2"/></svg>
                      </div>
                      <div>
                        <div className="font-semibold text-white text-lg">PDF</div>
                        <div className="text-gray-400 text-sm">Relatório formatado em PDF</div>
                      </div>
                    </div>
                    <svg width="20" height="20" fill="none" viewBox="0 0 24 24" className="text-gray-400 group-hover:text-red-400 transition-colors"><path d="M7 14l5 5 5-5M12 19V5" stroke="currentColor" strokeWidth="2"/></svg>
                  </div>
                </div>
                
                <div className="group border border-gray-500/30 rounded-2xl p-6 hover:bg-gray-700/30 transition-all duration-200 cursor-pointer bg-gray-700/20 hover:border-blue-500/30">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-gradient-to-r from-blue-500/20 to-blue-600/20 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                        <svg width="24" height="24" fill="none" viewBox="0 0 24 24" className="text-blue-400"><path d="M9 17H7A5 5 0 017 7h2M9 7h6a5 5 0 015 5v6a5 5 0 01-5 5H9a5 5 0 01-5-5v-6a5 5 0 015-5z" stroke="currentColor" strokeWidth="2"/></svg>
                      </div>
                      <div>
                        <div className="font-semibold text-white text-lg">CSV</div>
                        <div className="text-gray-400 text-sm">Arquivo CSV para importação em outros sistemas</div>
                      </div>
                    </div>
                    <svg width="20" height="20" fill="none" viewBox="0 0 24 24" className="text-gray-400 group-hover:text-blue-400 transition-colors"><path d="M7 14l5 5 5-5M12 19V5" stroke="currentColor" strokeWidth="2"/></svg>
                  </div>
                </div>
              </div>
              
              <div className="flex justify-end pt-8">
                <button
                  type="button"
                  onClick={() => setShowExportModal(false)}
                  className="px-6 py-3 text-gray-400 hover:text-white hover:bg-gray-700/50 rounded-xl transition-all duration-200 font-medium"
                >
                  Cancelar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

// Wrapper para renderizar apenas no cliente
export default function DashboardPage() {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) {
    return <div>Carregando...</div>;
  }

  return <DashboardPageContent />;
}