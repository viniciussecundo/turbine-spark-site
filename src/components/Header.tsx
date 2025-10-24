import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { href: "#services", label: "Serviços" },
    { href: "#process", label: "Processo" },
    { href: "#cases", label: "Cases" },
    { href: "#contact", label: "Contato" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <a href="#" className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-secondary to-primary rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">T</span>
            </div>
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
                className="text-muted-foreground hover:text-accent transition-colors duration-300"
              >
                {link.label}
              </a>
            ))}
            <a href="/uikit" className="text-muted-foreground hover:text-accent transition-colors duration-300">
              UI Kit
            </a>
            <a href="/componentes" className="text-muted-foreground hover:text-accent transition-colors duration-300">
              Componentes
            </a>
            <Button className="bg-primary hover:bg-secondary">
              Solicitar Proposta
            </Button>
          </nav>

          <button
            className="md:hidden text-foreground"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {isMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 flex flex-col space-y-4 animate-fade-in">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-muted-foreground hover:text-accent transition-colors duration-300"
                onClick={() => setIsMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a href="/uikit" className="text-muted-foreground hover:text-accent transition-colors duration-300" onClick={() => setIsMenuOpen(false)}>
              UI Kit
            </a>
            <a href="/componentes" className="text-muted-foreground hover:text-accent transition-colors duration-300" onClick={() => setIsMenuOpen(false)}>
              Componentes
            </a>
            <Button className="bg-primary hover:bg-secondary w-full">
              Solicitar Proposta
            </Button>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;
