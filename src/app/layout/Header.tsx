import { useState } from "react";
import { Menu, X } from "lucide-react";

import { Button } from "@/shared/components/ui/button";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { href: "#services", label: "Serviços" },
    { href: "#process", label: "Processo" },
    { href: "#cases", label: "Cases" },
    { href: "#contact", label: "Contato" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-md border-b border-primary/20" style={{ boxShadow: '0 4px 16px rgba(0, 180, 255, 0.1)' }}>
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <a href="#" className="flex items-center space-x-3">
            {/* Logo como imagem estática em /public/Logo.png (arquivo anexado) */}
            <img
              src="/Logo.png"
              alt="Turbine logo"
              className="w-10 h-10 rounded-lg object-cover"
            />
            <div>
              <span className="text-xl font-bold text-foreground">TURBINE</span>
              <span className="text-xl font-bold text-accent ml-1">TECH</span>
            </div>
          </a>

          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-gray-300 hover:text-primary transition-colors duration-300 font-medium"
              >
                {link.label}
              </a>
            ))}
            <Button 
              className="text-white hover:shadow-[0_0_20px_rgba(0,180,255,0.4)] transition-all" 
              style={{ background: "var(--gradient-primary)" }}
            >
              Solicitar Proposta
            </Button>
          </nav>

          <button className="md:hidden text-foreground" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {isMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 flex flex-col space-y-4 animate-fade-in bg-background/95 backdrop-blur-md rounded-lg p-4 border border-primary/20">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-gray-300 hover:text-primary transition-colors duration-300 font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <Button 
              className="w-full text-white hover:shadow-[0_0_20px_rgba(0,180,255,0.4)] transition-all" 
              style={{ background: "var(--gradient-primary)" }}
            >
              Solicitar Proposta
            </Button>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;
