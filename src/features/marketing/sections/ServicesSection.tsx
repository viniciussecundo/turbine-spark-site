import { Globe, LayoutDashboard, Smartphone, Zap, Check } from "lucide-react";

import { Button } from "@/shared/components/ui/button";

const services = [
  {
    icon: LayoutDashboard,
    title: "Sistemas de Gestão",
    problem: "Processos manuais e dados espalhados",
    description: "Plataforma centralizada que automatiza operações e organiza informações em tempo real",
    features: [
      "Dashboard executivo",
      "Relatórios automáticos",
      "Controle de estoque",
      "Gestão financeira",
    ],
  },
  {
    icon: Smartphone,
    title: "Aplicativos Móveis",
    problem: "Falta de mobilidade e acesso remoto",
    description: "Apps nativos que conectam sua equipe e clientes de qualquer lugar",
    features: [
      "iOS e Android",
      "Offline-first",
      "Notificações push",
      "Sincronização em tempo real",
    ],
  },
  {
    icon: Globe,
    title: "Plataformas Web",
    problem: "Presença digital limitada",
    description: "Sites e portais modernos que convertem visitantes em clientes",
    features: [
      "Design responsivo",
      "SEO otimizado",
      "Integração com APIs",
      "Analytics avançado",
    ],
  },
  {
    icon: Zap,
    title: "Automações",
    problem: "Tarefas repetitivas consumindo tempo",
    description: "Robôs e integrações que eliminam trabalho manual e aumentam produtividade",
    features: [
      "Integração com ferramentas",
      "Workflows automáticos",
      "Agendamento inteligente",
      "Relatórios automáticos",
    ],
  },
];

const ServicesSection = () => {
  return (
    <section id="services" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Soluções que <span className="text-accent">transformam</span> negócios
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Desenvolvemos software sob medida para resolver problemas reais e gerar resultados mensuráveis
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="bg-card rounded-2xl p-8 border border-secondary/30 hover:border-secondary/60 transition-all duration-300 hover:scale-105 hover:shadow-[var(--shadow-card)] group"
              >
                <div className="mb-6">
                  <div
                    className="w-14 h-14 rounded-xl flex items-center justify-center mb-4"
                    style={{ background: "var(--gradient-card)" }}
                  >
                    <Icon className="text-white" size={28} />
                  </div>
                  <h3 className="text-2xl font-bold mb-2 text-foreground">{service.title}</h3>
                  <p className="text-destructive text-sm mb-3">Problema: {service.problem}</p>
                  <p className="text-muted-foreground">{service.description}</p>
                </div>

                <div className="mb-6">
                  <h4 className="text-foreground font-semibold mb-3">Principais recursos:</h4>
                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="text-muted-foreground text-sm flex items-start">
                        <Check className="text-accent mr-2 flex-shrink-0 mt-0.5" size={16} />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Button
                  variant="outline"
                  className="w-full border-2 border-accent text-accent hover:bg-accent hover:text-background"
                >
                  Quero esse projeto
                </Button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
