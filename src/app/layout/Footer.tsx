import { Instagram, Linkedin, Mail, Github } from "lucide-react";

const Footer = () => {
  return (
    <footer className="relative bg-background border-t border-primary/20 py-12 overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[200px] bg-primary/5 rounded-full blur-3xl" />
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: "var(--gradient-primary)" }}>
                <span className="text-white font-bold">T</span>
              </div>
              <div>
                <span className="font-bold text-white">TURBINE</span>
                <span className="font-bold text-accent ml-1">TECH</span>
              </div>
            </div>
            <p className="text-gray-400 text-sm">
              Transformando ideias em soluções digitais que geram resultado.
            </p>
          </div>

          <div>
            <h4 className="font-bold text-white mb-4">Serviços</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#services" className="text-gray-400 hover:text-primary transition-colors">
                  Sistemas de Gestão
                </a>
              </li>
              <li>
                <a href="#services" className="text-gray-400 hover:text-primary transition-colors">
                  Aplicativos Móveis
                </a>
              </li>
              <li>
                <a href="#services" className="text-gray-400 hover:text-primary transition-colors">
                  Plataformas Web
                </a>
              </li>
              <li>
                <a href="#services" className="text-gray-400 hover:text-primary transition-colors">
                  Automações
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white mb-4">Empresa</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#process" className="text-gray-400 hover:text-primary transition-colors">
                  Processo
                </a>
              </li>
              <li>
                <a href="#cases" className="text-gray-400 hover:text-primary transition-colors">
                  Cases
                </a>
              </li>
              <li>
                <a href="#contact" className="text-gray-400 hover:text-primary transition-colors">
                  Contato
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white mb-4">Redes Sociais</h4>
            <div className="flex space-x-4">
              <a
                href="#"
                className="w-10 h-10 rounded-lg bg-card/50 border border-primary/20 hover:border-primary flex items-center justify-center text-gray-400 hover:text-primary transition-all hover:shadow-[0_0_15px_rgba(0,180,255,0.3)]"
              >
                <Instagram size={20} />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-lg bg-card/50 border border-primary/20 hover:border-primary flex items-center justify-center text-gray-400 hover:text-primary transition-all hover:shadow-[0_0_15px_rgba(0,180,255,0.3)]"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-lg bg-card/50 border border-primary/20 hover:border-primary flex items-center justify-center text-gray-400 hover:text-primary transition-all hover:shadow-[0_0_15px_rgba(0,180,255,0.3)]"
              >
                <Github size={20} />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-lg bg-card/50 border border-primary/20 hover:border-primary flex items-center justify-center text-gray-400 hover:text-primary transition-all hover:shadow-[0_0_15px_rgba(0,180,255,0.3)]"
              >
                <Mail size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-primary/20 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
          <p>© 2025 Turbine Tech. Todos os direitos reservados.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-primary transition-colors">
              Privacidade
            </a>
            <a href="#" className="hover:text-primary transition-colors">
              Termos de Uso
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
