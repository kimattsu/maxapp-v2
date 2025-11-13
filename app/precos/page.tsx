import { Button } from "@/components/ui/button";
import React from "react";

export default function PrecosPage() {
  return (
    <main className="min-h-screen bg-[#13142A] py-16 px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-8">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-2">
          Escolha seu <span className="text-gradient">Plano</span>
        </h2>
        <p className="text-lg text-gray-300 mb-8">Escolha o plano ideal para seu negócio crescer com o MaxApp.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
        {/* Starter */}
        <div className="bg-[#181A2A] hover:bg-gradient-to-br hover:from-[#1E1B4B] hover:to-[#312E81] border border-[#2B254A] rounded-lg p-8 flex flex-col items-center shadow-lg shadow-black/10 transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-purple-900/20">
          <h3 className="text-xl font-bold text-white mb-2">Starter</h3>
          <div className="text-3xl font-bold text-white mb-1">R$ 49,90<span className="text-base font-normal">/mês</span></div>
          <p className="text-gray-400 mb-6">Perfeito para começar</p>
          <ul className="text-gray-300 text-sm space-y-2 mb-8 text-left w-full max-w-xs mx-auto">
            <li>✔ 1 aplicativo</li>
            <li>✔ 400 novos usuários por mês</li>
            <li>✔ Produtos ilimitados</li>
            <li>✔ Conteúdos ilimitados</li>
            <li>✔ Posts no feed ilimitados</li>
            <li>✔ Notificações Push ilimitadas</li>
            <li>✔ Posts na comunidade ilimitados</li>
            <li>✔ Suporte WhatsApp</li>
          </ul>
          <button className="w-full py-3 rounded-md font-bold text-white bg-[#8B5CF6] hover:bg-[#A084E8] transition-all duration-300 shadow hover:shadow-purple-500/30 hover:brightness-110">Começar Grátis</button>
        </div>
        {/* Pro (Mais Popular) */}
        <div className="bg-[#181A2A] hover:bg-gradient-to-br hover:from-[#1E1B4B] hover:to-[#312E81] border-2 border-[#8B5CF6] rounded-lg p-8 flex flex-col items-center relative z-10 shadow-lg shadow-purple-900/20 transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-purple-700/30">
          <span className="absolute -top-5 left-1/2 -translate-x-1/2 bg-[#3B2ED0] text-white text-xs font-bold px-4 py-1 rounded-full shadow flex items-center gap-2 animate-pulse">
            <span role="img" aria-label="fogo">🔥</span> Mais Popular
          </span>
          <h3 className="text-xl font-bold text-white mb-2">Pro</h3>
          <div className="text-3xl font-bold text-white mb-1">R$ 97<span className="text-base font-normal">/mês</span></div>
          <p className="text-gray-400 mb-6">Para criadores sérios</p>
          <ul className="text-gray-300 text-sm space-y-2 mb-8 text-left w-full max-w-xs mx-auto">
            <li>✔ 3 aplicativos</li>
            <li>✔ 1000 novos usuários por mês</li>
            <li>✔ Produtos ilimitados</li>
            <li>✔ Conteúdos ilimitados</li>
            <li>✔ Posts no feed ilimitados</li>
            <li>✔ Notificações Push ilimitadas</li>
            <li>✔ Posts na comunidade ilimitados</li>
            <li>✔ Suporte WhatsApp</li>
          </ul>
          <button className="w-full py-3 rounded-md font-bold text-white bg-[#8B5CF6] hover:bg-[#A084E8] transition-all duration-300 shadow hover:shadow-purple-500/30 hover:brightness-110">Começar Agora</button>
        </div>
        {/* Enterprise */}
        <div className="bg-[#181A2A] hover:bg-gradient-to-br hover:from-[#1E1B4B] hover:to-[#312E81] border border-[#2B254A] rounded-lg p-8 flex flex-col items-center shadow-lg shadow-black/10 transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-purple-900/20">
          <h3 className="text-xl font-bold text-white mb-2">Enterprise</h3>
          <div className="text-3xl font-bold text-white mb-1">R$ 797<span className="text-base font-normal">/mês</span></div>
          <p className="text-gray-400 mb-6">Para grandes negócios</p>
          <ul className="text-gray-300 text-sm space-y-2 mb-8 text-left w-full max-w-xs mx-auto">
            <li>✔ 12 aplicativos</li>
            <li>✔ 8000 novos usuários por mês</li>
            <li>✔ Produtos ilimitados</li>
            <li>✔ Conteúdos ilimitados</li>
            <li>✔ Posts no feed ilimitados</li>
            <li>✔ Notificações Push ilimitadas</li>
            <li>✔ Posts na comunidade ilimitados</li>
            <li>✔ Suporte WhatsApp</li>
            <li>✔ Consultoria personalizada</li>
          </ul>
          <button className="w-full py-3 rounded-md font-bold text-white bg-[#8B5CF6] hover:bg-[#A084E8] transition-all duration-300 shadow hover:shadow-purple-500/30 hover:brightness-110">Falar com Vendas</button>
        </div>
      </div>
    </main>
  );
} 