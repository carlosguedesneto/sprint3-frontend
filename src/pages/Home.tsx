import { useState } from "react";
import { Link } from "react-router-dom";
import { HeaderNav, SidebarNav } from "../components/NavLinks";
import { FooterNav } from "../components/FooterNav";

type Step = {
  title: string;
  images?: { src: string; alt: string; caption: string }[];
  description: string;
};

type HomeProps = {
  steps: Step[];
};

export default function Início({ steps }: HomeProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Cards de funcionalidades
  const features = [
    {
      icon: "💡",
      title: "Guia Interativo",
      desc: "Passo a passo visual para usar o portal."
    },
    {
      icon: "📅",
      title: "Agende Consultas",
      desc: "Agendamento fácil e rápido."
    },
    {
      icon: "📝",
      title: "Resultados e Receitas",
      desc: "Acompanhe exames e receitas."
    },
    {
      icon: "🎥",
      title: "Teleconsulta",
      desc: "Participe de consultas online."
    }
  ];

  // Integrantes destaque
  const integrantes = [
    { nome: "Carlos", img: "src/assets/imagens/carlos.jpg" },
    { nome: "Mathaus", img: "src/assets/imagens/mathaus.jpg" },
    { nome: "Vinicius", img: "src/assets/imagens/vinicius.jpg" }
  ];

  return (
    <div className="relative min-h-screen font-sans">
      {/* Fundo animado */}
      <div className="fixed inset-0 -z-10 animate-gradient" style={{ background: "linear-gradient(120deg, #e3f0fb 0%, #fff1f2 50%, #ffd6d6 100%)" }} />
      {/* Header */}
      <header className="w-full fixed top-0 left-0 z-40">
        <div className="max-w-6xl mx-auto flex items-center justify-between px-4 sm:px-8 py-3 sm:py-4 rounded-b-2xl shadow-lg border-b border-[#bbdefb]/60" style={{ minHeight: 64, backdropFilter: "blur(8px)", background: "linear-gradient(120deg, #e3f0fb 0%, #fff1f2 50%, #ffd6d6 100%)" }}>
          <div className="flex items-center gap-3 sm:gap-4">
            <img src="src/assets/imagens/logo.png" alt="Logo do Site" className="h-12 sm:h-14 w-auto drop-shadow-lg" style={{ minWidth: 48, minHeight: 48, maxHeight: 56 }} />
            <span className="text-2xl sm:text-3xl font-black tracking-tight bg-gradient-to-r from-[#1976d2] to-[#d32f2f] bg-clip-text text-transparent select-none hidden sm:inline">Portal HC</span>
          </div>
          <HeaderNav />
          <button aria-label="Abrir menu" className="md:hidden bg-gradient-to-r from-[#1976d2] to-[#d32f2f] text-white rounded-full p-2 text-2xl shadow absolute right-4 top-1/2 -translate-y-1/2" onClick={() => setSidebarOpen(true)}>&#9776;</button>
        </div>
      </header>
      {/* Sidebar para mobile */}
      {sidebarOpen && (
        <nav id="sidebar" className="fixed top-0 left-0 h-full w-64 shadow-2xl z-[100] md:hidden transition-all border-r border-[#bbdefb]/60" style={{ background: "linear-gradient(120deg, #e3f0fb 0%, #fff1f2 50%, #ffd6d6 100%)" }}>
          <SidebarNav />
          <button aria-label="Fechar menu" className="absolute top-4 right-4 text-3xl" onClick={() => setSidebarOpen(false)}>&times;</button>
        </nav>
      )}
      {/* Hero Section */}
      <main className="max-w-5xl mx-auto pt-32 pb-32 px-2 sm:px-6">
        <section className="text-center mb-20">
          <div className="relative flex flex-col items-center justify-center">
            <h1 className="text-6xl md:text-7xl font-black mb-6 bg-gradient-to-r from-[#1976d2] to-[#d32f2f] bg-clip-text text-transparent drop-shadow animate-fadein">Bem-vindo ao Portal HC</h1>
            <p className="text-xl md:text-2xl text-[#1976d2] font-semibold mb-6 animate-fadein">Sua saúde conectada, fácil e segura.</p>
            <Link to="/faq" className="inline-block px-8 py-3 rounded-full bg-gradient-to-r from-[#1976d2] to-[#d32f2f] text-white font-bold shadow-lg hover:scale-105 transition animate-fadein">Como funciona?</Link>
          </div>
        </section>
        {/* Cards de funcionalidades */}
        <section className="mb-20">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
            {features.map((f, i) => (
              <div key={i} className="bg-white rounded-2xl shadow-xl p-8 flex flex-col items-center gap-3 hover:scale-105 transition animate-fadein">
                <span className="text-5xl mb-2">{f.icon}</span>
                <h2 className="text-xl font-bold text-[#d32f2f]">{f.title}</h2>
                <p className="text-[#1976d2] text-center">{f.desc}</p>
              </div>
            ))}
          </div>
        </section>
        {/* Integrantes destaque */}
        <section className="mb-20">
          <h2 className="text-3xl font-black mb-8 bg-gradient-to-r from-[#1976d2] to-[#d32f2f] bg-clip-text text-transparent">Equipe do Portal</h2>
          <div className="flex flex-wrap justify-center gap-10">
            {integrantes.map((int, i) => (
              <div key={i} className="flex flex-col items-center animate-fadein">
                <img src={int.img} alt={int.nome} className="rounded-full shadow-lg w-32 h-32 object-cover border-4 border-[#1976d2] mb-3" />
                <span className="text-lg font-bold text-[#1976d2]">{int.nome}</span>
              </div>
            ))}
          </div>
        </section>
        {/* Tutorial visual (mantido, mas com animação) */}
        <section id="tutorial-portal-paciente" className="text-center">
          <h2 className="text-4xl md:text-5xl font-black mb-10 bg-gradient-to-r from-[#1976d2] to-[#d32f2f] bg-clip-text text-transparent drop-shadow animate-fadein">Guia Visual do Portal</h2>
          <ol className="tutorial-list flex flex-col gap-10 items-center">
            {steps.map((step, idx) => (
              <li key={idx} className="relative group w-full rounded-3xl shadow-xl bg-white/90 border border-[#bbdefb]/60 hover:scale-[1.02] transition-transform animate-fadein">
                <div className="w-full px-10 py-6 text-2xl font-extrabold text-[#1976d2] flex items-center gap-4 focus:outline-none transition bg-gradient-to-r from-[#e3f0fb] to-[#ffd6d6] rounded-t-3xl">
                  <span className="flex-1 text-left">{step.title}</span>
                </div>
                <div className="tutorial-content py-8 px-8">
                  <div className="flex flex-col md:flex-row gap-10 items-center md:items-start">
                    {step.images && (
                      <div className="flex flex-row md:flex-col gap-4 md:w-1/3 w-full justify-center md:justify-start md:items-start">
                        {step.images.map((img, i) => (
                          <div key={i} className="flex flex-col items-center md:items-start">
                            <img src={img.src} alt={img.alt} className="rounded-xl shadow-lg h-36 w-auto object-contain bg-[var(--color-bg)] p-2 border" style={{ minWidth: 80, maxWidth: 220, borderColor: "var(--color-border)" }} />
                            <span className="text-xs text-[var(--color-primary-dark)] text-center md:text-left mt-1">{img.caption}</span>
                          </div>
                        ))}
                      </div>
                    )}
                    <div className="md:w-2/3 w-full flex items-center justify-center md:justify-start">
                      <p className="text-[var(--color-error)] text-lg md:text-xl text-center md:text-left leading-relaxed font-medium" dangerouslySetInnerHTML={{ __html: step.description }} />
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ol>
          <div className="mt-16 flex flex-col items-center gap-2">
            <p className="text-[var(--color-primary-dark)] text-xl font-bold">Precisa de ajuda?</p>
            <Link to="/faq" className="inline-block mt-1 px-6 py-2 rounded-full bg-gradient-to-r from-[var(--color-primary-dark)] to-[var(--color-error)] text-white font-semibold shadow hover:scale-105 transition">Acesse o FAQ</Link>
          </div>
        </section>
      </main>
      <FooterNav />
    </div>
  );
}