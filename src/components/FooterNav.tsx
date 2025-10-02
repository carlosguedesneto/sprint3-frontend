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

export function FooterNav({ className = "" }) {
  return (
    <footer
      className={
        className ||
        "z-10 flex flex-col md:flex-row justify-center md:gap-16 items-center h-auto md:h-20 rounded-t-2xl text-[#1976d2] text-lg shadow-inner fixed bottom-0 left-0 w-full border-t border-[#bbdefb]"
      }
      style={{
        background: "linear-gradient(120deg, #e3f0fb 0%, #fff1f2 50%, #ffd6d6 100%)",
        backdropFilter: "blur(8px)",
        padding: "1rem 0",
      }}
    >
      <div className="flex gap-8">
        <SmartLink to="/contato" className="hover:underline underline-offset-4 font-semibold text-[#1976d2]">Contato</SmartLink>
        <SmartLink to="/integrantes" className="hover:underline underline-offset-4 font-semibold text-[#1976d2]">Integrantes</SmartLink>
        <SmartLink to="/redes-sociais" className="hover:underline underline-offset-4 font-semibold text-[#1976d2]">Redes Sociais</SmartLink>
      </div>
    </footer>
  );
}
