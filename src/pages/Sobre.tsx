import { useState } from "react";
import { HeaderNav, SidebarNav } from "../components/NavLinks";
import { FooterNav } from "../components/FooterNav";

export default function Sobre() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="relative min-h-screen font-sans">
      {/* Fundo degradê absoluto */}
      <div
        className="fixed inset-0 -z-10"
        style={{
          background: `linear-gradient(120deg, var(--color-bg) 0%, var(--color-surface) 50%, #ffd6d6 100%)`,
          minHeight: "100vh",
          width: "100vw",
        }}
      />
      {/* Header */}
      <header className="w-full fixed top-0 left-0 z-40">
        <div
          className="max-w-6xl mx-auto flex items-center justify-between px-4 sm:px-8 py-3 sm:py-4 rounded-b-2xl shadow-lg border-b"
          style={{
            minHeight: 64,
            backdropFilter: "blur(8px)",
            background: `linear-gradient(120deg, var(--color-bg) 0%, var(--color-surface) 50%, #ffd6d6 100%)`,
            borderColor: "var(--color-border)",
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
          {/* Mobile menu button */}
          <button
            aria-label="Abrir menu"
            className="md:hidden bg-gradient-to-r from-[var(--color-primary-dark)] to-[var(--color-error)] text-white rounded-full p-2 text-2xl shadow absolute right-4 top-1/2 -translate-y-1/2"
            onClick={() => setSidebarOpen(true)}
          >
            &#9776;
          </button>
        </div>
      </header>
      {/* Sidebar para mobile */}
      {sidebarOpen && (
        <nav
          id="sidebar"
          className="fixed top-0 left-0 h-full w-64 shadow-2xl z-[100] md:hidden transition-all border-r"
          style={{
            background: `linear-gradient(120deg, var(--color-bg) 0%, var(--color-surface) 50%, #ffd6d6 100%)`,
            borderColor: "var(--color-border)",
          }}
        >
          <SidebarNav />
          <button
            aria-label="Fechar menu"
            className="absolute top-4 right-4 text-3xl"
            onClick={() => setSidebarOpen(false)}
          >
            &times;
          </button>
        </nav>
      )}
      {/* Main */}
      <main className="max-w-3xl mx-auto pt-32 pb-32 px-2 sm:px-6">
        <section className="text-center">
          <h1 className="text-5xl md:text-6xl font-black mb-14 bg-gradient-to-r from-[#1976d2] to-[#d32f2f] bg-clip-text text-transparent drop-shadow">
            Sobre o Portal HC
          </h1>
          <div className="bg-[var(--color-surface)]/90 rounded-2xl shadow border p-8 text-[var(--color-primary-dark)] text-lg text-left leading-relaxed font-medium" style={{borderColor: "var(--color-border)"}}>
            <p>
              O Portal HC é uma plataforma dedicada a facilitar o acesso à teleconsulta, promovendo saúde e bem-estar de forma inovadora e segura. Nosso objetivo é conectar pacientes e profissionais de saúde, tornando o atendimento mais ágil, prático e acessível para todos.
            </p>
            <p className="mt-6">
              Desenvolvido por estudantes apaixonados por tecnologia e saúde, o Portal HC oferece recursos modernos, interface intuitiva e suporte humanizado. Acreditamos que a tecnologia pode transformar vidas e aproximar pessoas, tornando o cuidado com a saúde mais eficiente e acolhedor.
            </p>
            <p className="mt-6">
              Se você deseja saber mais sobre nossa equipe, funcionalidades ou tem sugestões, fique à vontade para entrar em contato ou explorar as demais páginas do site.
            </p>
          </div>
        </section>
      </main>
      {/* Footer */}
      <FooterNav />
    </div>
  );
}
