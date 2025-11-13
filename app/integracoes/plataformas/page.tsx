"use client";
import Image from "next/image";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { useState } from "react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";

const PLATFORMS = [
  { name: "Hotmart", logo: "/logos/hotmart.png" },
  { name: "Eduzz", logo: "/logos/eduzz.png" },
  { name: "Kiwify", logo: "/logos/kiwify.png" },
  { name: "PerfectPay", logo: "/logos/perfectpay.png" },
  { name: "Cartpanda", logo: "/logos/cartpanda.png" },
  { name: "Cakto", logo: "/logos/cakto.png" },
  { name: "Kirvano", logo: "/logos/kirvano.png" },
  { name: "Lastlink", logo: "/logos/lastlink.png" },
];

export default function PlataformasIntegracao() {
  const [openHotmart, setOpenHotmart] = useState(false);
  return (
    <div className="max-w-5xl mx-auto py-10 px-4">
      <h1 className="text-3xl font-bold mb-2">Integração de Plataformas</h1>
      <p className="text-muted-foreground mb-8">
        Conecte sua conta às principais plataformas do mercado para potencializar seu negócio.
      </p>
      <Separator className="mb-8" />
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {PLATFORMS.map((platform) => (
          <Card key={platform.name} className="flex flex-col items-center p-6 shadow-md hover:shadow-xl transition-shadow">
            <div className="w-16 h-16 mb-4 relative">
              <Image
                src={platform.logo}
                alt={platform.name}
                fill
                style={{ objectFit: "contain" }}
                sizes="64px"
                className="rounded"
                priority
              />
            </div>
            <h2 className="text-lg font-semibold mb-2 text-center">{platform.name}</h2>
            {platform.name === "Hotmart" ? (
              <Button className="w-full mt-auto" variant="default" onClick={() => setOpenHotmart(true)}>
                Integrar
              </Button>
            ) : (
              <Button className="w-full mt-auto" variant="default" disabled>
                Integrar
              </Button>
            )}
          </Card>
        ))}
      </div>
      {/* Modal Hotmart */}
      <Dialog open={openHotmart} onOpenChange={setOpenHotmart}>
        <DialogContent className="max-w-lg w-full">
          <DialogTitle>Integrar Hotmart</DialogTitle>
          <div className="space-y-4 text-sm text-gray-700">
            <div className="bg-gray-100 rounded-lg p-4 mb-2 text-gray-900 text-base">
              <b>Você está criando a comunicação entre a Hotmart e a MaxApp...</b>
              <ol className="list-decimal pl-5 mt-2 space-y-1 text-sm">
                <li>No menu lateral, abra a seção "Ferramentas" e clique em "Ver todas".</li>
                <li>Na barra de pesquisa, busque por "Webhook" e clique em "Webhook (API e Notificações)".</li>
                <li>Clique em "Cadastrar Webhook".</li>
                <li>Em nome da configuração, escreva "MaxApp"</li>
                <li>Em produtos selecione todos.</li>
                <li>Em URL para envio de dados insira a seguinte URL:</li>
              </ol>
              <div className="flex items-center gap-2 mt-2">
                <input
                  type="text"
                  className="w-full rounded border px-2 py-1 text-gray-700 bg-gray-50 text-xs font-mono"
                  value="https://api.appmax.app.com/api/webhook/hotmart"
                  readOnly
                />
                <button
                  type="button"
                  className="text-xs px-2 py-1 bg-gray-200 rounded hover:bg-gray-300 border border-gray-300"
                  onClick={() => navigator.clipboard.writeText("https://api.appmax.app.com/api/webhook/hotmart")}
                >
                  Copiar
                </button>
              </div>
              <ol start={7} className="list-decimal pl-5 mt-2 space-y-1 text-sm">
                <li>Selecione a versão 2.0.0.</li>
                <li>Em eventos, selecione "Todos" e desmarque apenas: "Aguardando pagamento", "Abandono de carrinho", "Compra cancelada" e "Compra completa".</li>
                <li>Aceite os termos e clique em "Salvar".</li>
                <li>Se você preencher corretamente, você verá uma mensagem de sucesso.</li>
                <li>Agora clique na aba "Autenticação".</li>
                <li>Copie o token de autenticação (Hottok) e cole no campo abaixo:</li>
              </ol>
              <div className="mt-2">
                <label className="block text-sm font-semibold mb-1">Hottok</label>
                <input
                  type="text"
                  className="w-full rounded border px-2 py-2 text-gray-700 bg-white"
                  placeholder="Cole seu Hottok aqui..."
                />
              </div>
            </div>
            <div className="flex justify-end">
              <Button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded" onClick={() => setOpenHotmart(false)}>
                Salvar
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
} 