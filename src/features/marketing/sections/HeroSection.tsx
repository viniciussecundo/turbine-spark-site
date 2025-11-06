import { ArrowDown, Check, BarChart3, TrendingUp, Zap } from "lucide-react";

import { Button } from "@/shared/components/ui/button";

const HeroSection = () => {
  return (
    <section
      className="min-h-screen flex items-center justify-center relative overflow-hidden"
      style={{ background: "var(--gradient-hero)" }}
    >
      {/* Grid Pattern Background - More Subtle */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(93,187,240,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(93,187,240,0.015)_1px,transparent_1px)] bg-[size:60px_60px]" />
      
      {/* Noise Texture */}
      <div className="absolute inset-0 opacity-[0.02] bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIj48ZmlsdGVyIGlkPSJhIj48ZmVUdXJidWxlbmNlIGJhc2VGcmVxdWVuY3k9Ii43NSIgc3RpdGNoVGlsZXM9InN0aXRjaCIgdHlwZT0iZnJhY3RhbE5vaXNlIi8+PC9maWx0ZXI+PHJlY3Qgd2lkdGg9IjMwMCIgaGVpZ2h0PSIzMDAiIGZpbHRlcj0idXJsKCNhKSIgb3BhY2l0eT0iMC4wNSIvPjwvc3ZnPg==')]" />
      
      {/* Radial Blur Effects - Darker Glow */}
      <div className="absolute top-20 left-20 w-[500px] h-[500px] bg-primary/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-20 right-20 w-[500px] h-[500px] bg-accent/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />

      <div className="container mx-auto px-6 relative z-10 text-center pt-20">
        {/* Glass Card for Title */}
        <div className="inline-block mb-6 p-8 rounded-3xl bg-white/5 backdrop-blur-sm border border-white/10 shadow-[0_8px_32px_0_rgba(93,187,240,0.2)]">
          <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight animate-fade-in-up">
            Software que organiza
            <span className="block text-accent mt-2">operações e gera resultado</span>
          </h1>
        </div>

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

        {/* Floating Dashboard Preview Card */}
        <div className="mt-16 max-w-4xl mx-auto animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-r from-primary to-accent rounded-2xl blur-xl opacity-20 group-hover:opacity-40 transition-opacity" />
            <div className="relative bg-card/40 backdrop-blur-md border border-accent/30 rounded-2xl p-6 shadow-2xl" style={{ boxShadow: 'var(--shadow-neon)' }}>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-white font-semibold">Dashboard Preview</h3>
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500" />
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                </div>
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div className="bg-background/50 rounded-lg p-4 border border-white/5">
                  <BarChart3 className="text-primary mb-2" size={24} />
                  <p className="text-gray-400 text-sm">Vendas</p>
                  <p className="text-white font-bold text-xl">+127%</p>
                </div>
                <div className="bg-background/50 rounded-lg p-4 border border-white/5">
                  <TrendingUp className="text-accent mb-2" size={24} />
                  <p className="text-gray-400 text-sm">Crescimento</p>
                  <p className="text-white font-bold text-xl">+89%</p>
                </div>
                <div className="bg-background/50 rounded-lg p-4 border border-white/5">
                  <Zap className="text-secondary mb-2" size={24} />
                  <p className="text-gray-400 text-sm">Performance</p>
                  <p className="text-white font-bold text-xl">98%</p>
                </div>
              </div>
            </div>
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

export default HeroSection;
