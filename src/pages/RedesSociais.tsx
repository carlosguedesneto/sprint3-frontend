import { HeaderNav } from "../components/NavLinks";
import { FooterNav } from "../components/FooterNav";

const redes = [
  {
    nome: "Instagram",
    url: "https://www.instagram.com/hospitalhcfmusp",
    icon: "src/assets/imagens/instagram-icon.png",
    user: "@hospitalhcfmusp",
    cor: "from-pink-400 to-yellow-300",
  },
  {
    nome: "Facebook",
    url: "https://www.facebook.com/hospitaldasclinicasdafmusp",
    icon: "src/assets/imagens/facebook-icon.png",
    user: <span className="block text-lg font-bold text-center">HC FMUSP<br/><span className="text-base font-normal">/hospitaldasclinicasdafmusp</span></span>,
    cor: "from-blue-500 to-blue-300",
  },
  {
    nome: "LinkedIn",
    url: "https://br.linkedin.com/company/hcfmusp",
    icon: "src/assets/imagens/linkedin-icon.png",
    user: "HC FMUSP no LinkedIn",
    cor: "from-blue-700 to-cyan-400",
  },
];

export default function RedesSociais() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center relative font-sans">
      {/* Fundo animado */}
  <div className="fixed inset-0 -z-10 animate-gradient bg-gradient-to-br from-[var(--color-bg)] via-[var(--color-surface)] to-[#ffd6d6]" />
      <header className="w-full fixed top-0 left-0 z-40">
        <div
          className="max-w-6xl mx-auto flex items-center justify-between px-4 sm:px-8 py-3 sm:py-4 rounded-b-2xl shadow-lg border-b"
          style={{
            minHeight: 64,
            backdropFilter: "blur(8px)",
            background: `linear-gradient(120deg, var(--color-bg) 0%, var(--color-surface) 50%, #ffd6d6 100%)`,
            borderColor: "var(--color-border)"
          }}
        >
          <div className="flex items-center gap-3 sm:gap-4">
            <img
              src="src/assets/imagens/logo.png"
              alt="Logo do Site"
              className="h-12 sm:h-14 w-auto drop-shadow-lg"
              style={{ minWidth: 48, minHeight: 48, maxHeight: 56 }}
            />
            <span className="text-2xl sm:text-3xl font-black tracking-tight bg-gradient-to-r from-[#1976d2] to-[#d32f2f] bg-clip-text text-transparent select-none hidden sm:inline">
              Portal HC
            </span>
          </div>
          <HeaderNav />
        </div>
      </header>
      {/* Conteúdo principal */}
      <main className="flex flex-col items-center pt-32 pb-16 w-full">
        <h1 className="text-5xl font-black mb-10 bg-gradient-to-r from-[#1976d2] to-[#d32f2f] bg-clip-text text-transparent drop-shadow text-center">
          Conecte-se com o HC!
        </h1>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 w-full max-w-4xl">
          {redes.map((rede, idx) => (
            <div
              key={rede.nome}
              className={`group relative rounded-3xl shadow-2xl p-8 bg-[var(--color-surface)]/90 border hover:scale-105 transition-transform hover:shadow-pink-200 ${idx === 1 ? 'md:col-start-2 md:col-end-3' : ''}`}
              style={{borderColor: "var(--color-border)"}}
            >
              <div className={`absolute -top-8 right-8 w-20 h-20 rounded-full blur-2xl opacity-40 bg-gradient-to-br ${rede.cor}`} />
              <img
                src={rede.icon}
                alt={rede.nome}
                className="w-16 h-16 mx-auto mb-4 drop-shadow-lg group-hover:scale-110 transition-transform"
              />
              <div className="text-2xl font-bold text-[var(--color-primary-dark)] mb-2">{rede.nome}</div>
              <a
                href={rede.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-block mt-2 px-6 py-2 rounded-full bg-gradient-to-r ${rede.cor} text-white font-semibold shadow hover:scale-105 transition text-center w-full`}
              >
                {rede.user}
              </a>
            </div>
          ))}
        </div>
      </main>
      {/* Footer */}
          <FooterNav />
      {/* Animação do fundo */}
      <style>
        {`
          @keyframes gradientMove {
            0% {background-position: 0% 50%;}
            50% {background-position: 100% 50%;}
            100% {background-position: 0% 50%;}
          }
          .animate-gradient {
            background-size: 200% 200%;
            animation: gradientMove 8s ease-in-out infinite;
          }
        `}
      </style>
    </div>
  );
}