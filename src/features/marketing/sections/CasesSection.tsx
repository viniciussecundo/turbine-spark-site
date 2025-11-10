import { Globe, LayoutDashboard, Smartphone, Zap, Check, ArrowRight } from "lucide-react";
import { Button } from "@/shared/components/ui/button";

const projects = [
  {
    title: "Gestão de Tráfego Pago",
    category: "Marketing Digital",
    description: "Planejamento estratégico e análise de dados para ampliar alcance e conversões",
    features: [
      "Definição de público-alvo",
      "Estratégia de marca",
      "Calendário de postagens",
      "Métricas de performance",
    ],
    icon: LayoutDashboard,
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
  },
  {
    title: "Sites e Landing Pages",
    category: "Desenvolvimento Web",
    description: "Sites modernos e otimizados que fortalecem sua marca e convertem visitantes",
    features: [
      "Design responsivo",
      "SEO otimizado",
      "Integração com APIs",
      "Foco em conversão",
    ],
    icon: Globe,
    image: "https://images.unsplash.com/photo-1547658719-da2b51169166?w=800&q=80",
  },
  {
    title: "Ferramentas e Automação",
    category: "Tecnologia",
    description: "Automatize processos e otimize a rotina com tecnologia eficiente",
    features: [
      "Integrações inteligentes",
      "Relatórios automáticos",
      "Workflows ágeis",
      "Agendamento inteligente",
    ],
    icon: Smartphone,
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
  },
  {
    title: "Automações Avançadas",
    category: "Produtividade",
    description: "Robôs e integrações que eliminam trabalho manual e aumentam produtividade",
    features: [
      "Integração com ferramentas",
      "Workflows automáticos",
      "Agendamento inteligente",
      "Relatórios automáticos",
    ],
    icon: Zap,
    image: "https://images.unsplash.com/photo-1518432031352-d6fc5c10da5a?w=800&q=80",
  },
];

const CasesSection = () => {
  return (
    <section id="cases" className="py-20 bg-background relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(93,187,240,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(93,187,240,0.01)_1px,transparent_1px)] bg-[size:60px_60px]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-secondary/5 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Nossos <span className="bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">Projetos</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Soluções completas que desenvolvemos para transformar negócios
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
          {projects.map((project, index) => {
            const Icon = project.icon;
            return (
              <div
                key={index}
                className="relative bg-card/50 backdrop-blur-sm rounded-2xl overflow-hidden border border-primary/20 hover:border-accent/60 transition-all duration-300 hover:scale-105 group animate-fade-in-up"
                style={{ 
                  animationDelay: `${index * 0.1}s`,
                  boxShadow: '0 8px 32px 0 rgba(0, 180, 255, 0.1)'
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                
                <div className="h-48 overflow-hidden relative">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card/90 to-transparent" />
                  <div 
                    className="absolute top-4 right-4 w-12 h-12 rounded-xl flex items-center justify-center"
                    style={{ background: "var(--gradient-primary)" }}
                  >
                    <Icon className="text-white" size={24} />
                  </div>
                </div>

                <div className="p-6 relative z-10">
                  <div className="mb-4">
                    <p className="text-accent text-xs font-semibold uppercase tracking-wider mb-2">{project.category}</p>
                    <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
                    <p className="text-sm text-gray-300">{project.description}</p>
                  </div>

                  <div className="mb-6">
                    <h4 className="text-foreground text-xs font-semibold mb-3 uppercase tracking-wide">Recursos:</h4>
                    <ul className="space-y-2">
                      {project.features.map((feature, idx) => (
                        <li
                          key={idx}
                          className="text-muted-foreground text-xs flex items-start"
                        >
                          <Check
                            className="text-accent mr-2 flex-shrink-0 mt-0.5"
                            size={14}
                          />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Button
                    variant="outline"
                    className="relative z-10 w-full border-2 border-primary/40 text-primary hover:bg-primary hover:text-white transition-all duration-300 hover:shadow-[0_0_20px_rgba(0,180,255,0.4)] group/btn"
                  >
                    <span>Quero esse projeto</span>
                    <ArrowRight className="ml-2 group-hover/btn:translate-x-1 transition-transform" size={16} />
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default CasesSection;
