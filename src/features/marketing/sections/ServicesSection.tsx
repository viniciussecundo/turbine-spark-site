import { Globe, LayoutDashboard, Smartphone, Zap, Check } from "lucide-react";

import { Button } from "@/shared/components/ui/button";

const services = [
  {
    icon: LayoutDashboard,
    title: "Gestão de Tráfego Pago",
    problem: "Falta de direcionamento e público definido",
    description:
      "Planejamento e análise baseados em dados para posicionar sua marca e ampliar o alcance digital.",
    features: [
      "Definição de público-alvo",
      "Estratégia de marca",
      "Calendário de postagens",
      "Métricas de performance",
    ],
  },
  {
    icon: Globe,
    title: "Criação de Sites e Landing Pages",
    problem: "Presença digital fraca e baixa conversão",
    description:
      "Sites modernos e otimizados que fortalecem sua marca e transformam visitas em clientes.",
    features: [
      "Design responsivo",
      "SEO otimizado",
      "Integração com APIs",
      "Foco em conversão",
    ],
  },
  {
    icon: Smartphone,
    title: "Ferramentas e Automação",
    problem: "Tarefas repetitivas e tempo desperdiçado",
    description:
      "Automatize processos e otimize a rotina do seu negócio com tecnologia simples e eficiente.",
    features: [
      "Integrações inteligentes",
      "Relatórios automáticos",
      "Workflows ágeis",
      "Agendamento inteligente",
    ],
  },
  {
    icon: Zap,
    title: "Automações",
    problem: "Tarefas repetitivas consumindo tempo",
    description:
      "Robôs e integrações que eliminam trabalho manual e aumentam produtividade",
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
    <section
      id="services"
      className="py-20 bg-background relative overflow-hidden"
    >
      {/* Subtle background effects */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(93,187,240,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(93,187,240,0.01)_1px,transparent_1px)] bg-[size:60px_60px]" />
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-secondary/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Soluções que{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              transformam
            </span>{" "}
            negócios
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Desenvolvemos software sob medida para resolver problemas reais e
            gerar resultados mensuráveis
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="relative bg-card/50 backdrop-blur-sm rounded-2xl p-8 border border-primary/20 hover:border-primary/60 transition-all duration-300 hover:scale-105 group animate-fade-in-up"
                style={{
                  animationDelay: `${index * 0.1}s`,
                  boxShadow: "0 8px 32px 0 rgba(0, 180, 255, 0.1)",
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="mb-6 relative z-10">
                  <div
                    className="w-14 h-14 rounded-xl flex items-center justify-center mb-4 relative"
                    style={{ background: "var(--gradient-primary)" }}
                  >
                    <Icon className="text-white" size={28} />
                    <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-primary to-accent opacity-0 group-hover:opacity-100 blur-md transition-opacity" />
                  </div>
                  <h3 className="text-2xl font-bold mb-2 text-white">
                    {service.title}
                  </h3>
                  <p className="text-destructive/80 text-sm mb-3 font-medium">
                    ⚠ {service.problem}
                  </p>
                  <p className="text-gray-300">{service.description}</p>
                </div>

                <div className="mb-6">
                  <h4 className="text-foreground font-semibold mb-3">
                    Principais recursos:
                  </h4>
                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <li
                        key={idx}
                        className="text-muted-foreground text-sm flex items-start"
                      >
                        <Check
                          className="text-accent mr-2 flex-shrink-0 mt-0.5"
                          size={16}
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Button
                  variant="outline"
                  className="relative z-10 w-full border-2 border-primary/40 text-primary hover:bg-primary hover:text-white transition-all duration-300 hover:shadow-[0_0_20px_rgba(0,180,255,0.4)]"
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
