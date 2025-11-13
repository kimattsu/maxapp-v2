import React from "react";

const plataformas = [
  {
    nome: "Kiwify",
    logo: "/logos/kiwify.png",
    descricao: "Plataforma completa para infoprodutores venderem online.",
    link: "https://kiwify.com.br/",
  },
  {
    nome: "Hotmart",
    logo: "/logos/hotmart.png",
    descricao: "A maior plataforma de produtos digitais da América Latina.",
    link: "https://hotmart.com/",
  },
  {
    nome: "Eduzz",
    logo: "/logos/eduzz.png",
    descricao: "Venda, distribua e gerencie produtos digitais facilmente.",
    link: "https://eduzz.com/",
  },
  {
    nome: "PerfectPay",
    logo: "/logos/perfectpay.png",
    descricao: "Soluções de pagamento para negócios digitais.",
    link: "https://perfectpay.com.br/",
  },
  {
    nome: "Cartpanda",
    logo: "/logos/cartpanda.png",
    descricao: "Checkout otimizado para aumentar suas conversões.",
    link: "https://cartpanda.com/",
  },
  {
    nome: "Lastlink",
    logo: "/logos/lastlink.png",
    descricao: "Monetize comunidades e conteúdos exclusivos.",
    link: "https://lastlink.com/",
  },
  {
    nome: "Kirvano",
    logo: "/logos/kirvano.png",
    descricao: "Gestão de assinaturas e pagamentos recorrentes.",
    link: "https://kirvano.com/",
  },
  {
    nome: "Cakto",
    logo: "/logos/cakto.png",
    descricao: "Automação de vendas e gestão de afiliados.",
    link: "https://cakto.com/",
  },
];

export default function IntegracoesPage() {
  return (
    <main className="min-h-screen bg-[#10122D] py-16 px-4 sm:px-6 lg:px-8 text-white">
      <div className="max-w-4xl mx-auto text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">Integrações</h1>
        <p className="text-lg text-gray-300 mb-4">
          Conecte seu app com as principais plataformas do mercado e potencialize seu negócio digital.
        </p>
        <p className="text-base text-gray-400">
          Escolha abaixo a plataforma que deseja integrar e siga as instruções para conectar sua conta.
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
        {plataformas.map((plataforma) => (
          <div
            key={plataforma.nome}
            className="bg-[#181A2A] rounded-xl p-6 flex flex-col items-center shadow-lg hover:scale-105 hover:shadow-purple-700/30 transition-all duration-300 border border-[#2B254A] group"
          >
            <img
              src={plataforma.logo}
              alt={plataforma.nome}
              className="h-16 w-auto mb-4 object-contain rounded-lg shadow"
              style={{ background: "#23244A", padding: 8 }}
            />
            <h3 className="text-xl font-bold mb-2 group-hover:text-[#8B5CF6] transition-colors">{plataforma.nome}</h3>
            <p className="text-gray-400 text-sm mb-4 text-center min-h-[48px]">{plataforma.descricao}</p>
            <a
              href={plataforma.link}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2 rounded-md font-bold text-white bg-[#8B5CF6] hover:bg-[#A084E8] transition-all duration-300 shadow hover:shadow-purple-500/30 hover:brightness-110 text-center"
            >
              Integrar
            </a>
          </div>
        ))}
      </div>
      <div className="max-w-2xl mx-auto mt-12 text-center text-gray-400 text-sm">
        <p>
          Precisa de ajuda para integrar? Consulte nossa <a href="/ajuda" className="text-[#8B5CF6] underline hover:text-[#A084E8]">Central de Ajuda</a> ou fale com nosso suporte.
        </p>
      </div>
    </main>
  );
} 