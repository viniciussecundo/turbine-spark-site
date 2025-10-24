import { ArrowDown, Check } from "lucide-react";
import { Button } from "@/components/ui/button";

const Hero = () => {
  return (
    <section
      className="min-h-screen flex items-center justify-center relative overflow-hidden"
      style={{ background: "var(--gradient-hero)" }}
    >
      <div className="absolute inset-0 opacity-10 bg-[url('https://images.unsplash.com/photo-1504639725590-34d0984388bd?w=1920')] bg-cover bg-center" />
      
      <div className="container mx-auto px-6 relative z-10 text-center pt-20">
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight animate-fade-in-up">
          Software que organiza
          <span className="block text-accent mt-2">operações e gera resultado</span>
        </h1>
        
        <p className="text-xl md:text-2xl text-gray-200 mb-8 max-w-3xl mx-auto animate-fade-in">
          Soluções sob medida para PMEs e prestadores de serviço que querem crescer com tecnologia
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12 animate-scale-in">
          <Button size="lg" className="bg-primary hover:bg-secondary text-white min-w-[200px] text-lg">
            Solicitar Proposta
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-2 border-accent text-accent hover:bg-accent hover:text-background min-w-[200px] text-lg"
          >
            Ver Cases
          </Button>
        </div>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-gray-300 animate-fade-in">
          <div className="flex items-center space-x-2">
            <Check className="text-accent" size={20} />
            <span>Entrega em 30 dias</span>
          </div>
          <div className="flex items-center space-x-2">
            <Check className="text-accent" size={20} />
            <span>Suporte incluso</span>
          </div>
          <div className="flex items-center space-x-2">
            <Check className="text-accent" size={20} />
            <span>Garantia de qualidade</span>
          </div>
        </div>
      </div>
      
      <a
        href="#services"
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white/70 hover:text-white animate-bounce-slow"
      >
        <ArrowDown size={32} />
      </a>
    </section>
  );
};

export default Hero;
