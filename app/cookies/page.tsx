export default function CookiesPage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-[#10122D] text-white px-4">
      <h1 className="text-4xl font-bold mb-4">Cookies</h1>
      <p className="text-lg text-gray-300 max-w-2xl mb-6 text-center">
        Utilizamos cookies para melhorar sua experiência, analisar o uso da plataforma e personalizar conteúdos.
      </p>
      <ul className="list-disc text-left text-gray-200 max-w-xl space-y-2">
        <li>Cookies essenciais para funcionamento do site</li>
        <li>Cookies de análise e desempenho</li>
        <li>Você pode gerenciar suas preferências a qualquer momento</li>
      </ul>
    </main>
  );
} 