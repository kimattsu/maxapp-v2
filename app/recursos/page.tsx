export default function RecursosPage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-[#10122D] text-white px-4">
      <h1 className="text-4xl font-bold mb-4">Recursos</h1>
      <p className="text-lg text-gray-300 max-w-2xl mb-6 text-center">
        O MaxApp oferece uma plataforma completa para transformar seu infoproduto em um aplicativo moderno e profissional. 
        Personalize cores, logo, domínio, publique conteúdos ilimitados, envie notificações push, crie comunidades exclusivas, 
        utilize feed de novidades, e muito mais. Tudo isso em um webapp PWA, acessível em qualquer dispositivo.
      </p>
      <ul className="list-disc text-left text-gray-200 max-w-xl space-y-2">
        <li>Personalização total de identidade visual</li>
        <li>Notificações Push ilimitadas</li>
        <li>Comunidade e feed interativos</li>
        <li>Conteúdos e produtos ilimitados</li>
        <li>Compatível com todos os dispositivos (PWA)</li>
        <li>Fácil integração com plataformas de vendas</li>
        <li>Suporte dedicado e consultoria</li>
      </ul>
    </main>
  );
} 