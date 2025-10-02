import { useLocation, useNavigate } from "react-router-dom";

import React from "react";
import type { ReactNode } from "react";
interface SmartLinkProps {
  to: string;
  children: ReactNode;
  className?: string;
}
function SmartLink({ to, children, className }: SmartLinkProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (location.pathname === to) {
      e.preventDefault();
      return;
    }
    navigate(to);
  };
  return (
    <a href={to} className={className} onClick={handleClick}>
      {children}
    </a>
  );
}

const links = [
  { to: "/", label: "Início" },
  { to: "/sobre", label: "Sobre" },
  { to: "/faq", label: "Perguntas" },
  { to: "/integrantes", label: "Integrantes" },
  { to: "/contato", label: "Contato" },
  { to: "/redes-sociais", label: "Redes Sociais" },
];

export function HeaderNav({ className = "", linkClass = "" }) {
  return (
    <nav className={className + " flex gap-6 sm:gap-8"}>
      {links.map((l) => (
        <SmartLink key={l.to} to={l.to} className={linkClass || "font-semibold text-xl text-[#1976d2] hover:text-[#d32f2f] transition bg-clip-text"}>
          {l.label}
        </SmartLink>
      ))}
    </nav>
  );
}

export function SidebarNav({ className = "", linkClass = "" }) {
  return (
    <ul className={className + " flex flex-col items-start gap-6 p-8"}>
      <li>
        <img
          src="src/assets/imagens/logo.png"
          className="logo h-14 w-auto mb-4"
          alt="Logo do Site"
          style={{ minWidth: 56, minHeight: 56, maxHeight: 56 }}
        />
      </li>
      {links.map((l) => (
        <li key={l.to}>
          <SmartLink to={l.to} className={linkClass || "text-[#1976d2] font-semibold hover:text-[#d32f2f] text-lg"}>{l.label}</SmartLink>
        </li>
      ))}
    </ul>
  );
}
