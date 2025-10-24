import { TrendingUp, Users, Clock } from "lucide-react";

const cases = [
  {
    company: "LogiMaster Transportes",
    industry: "Logística",
    challenge: "Gestão manual de rotas causava atrasos e custos elevados",
    solution: "Sistema web de otimização de rotas com rastreamento em tempo real",
    results: [
      { icon: TrendingUp, value: "32%", label: "Redução de custos" },
      { icon: Clock, value: "45%", label: "Menos tempo em rotas" },
      { icon: Users, value: "98%", label: "Satisfação do cliente" },
    ],
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800",
  },
  {
    company: "MedCare Clínica",
    industry: "Saúde",
    challenge: "Agendamentos por telefone geravam conflitos e perda de pacientes",
    solution: "Plataforma de agendamento online com lembretes automáticos",
    results: [
      { icon: TrendingUp, value: "67%", label: "Mais agendamentos" },
      { icon: Clock, value: "80%", label: "Menos faltas" },
      { icon: Users, value: "15k", label: "Pacientes ativos" },
    ],
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800",
  },
  {
    company: "FreshFood Delivery",
    industry: "Alimentação",
    challenge: "Controle de pedidos e entregas descentralizado",
    solution: "App mobile integrado com sistema de gestão completo",
    results: [
      { icon: TrendingUp, value: "120%", label: "Crescimento de vendas" },
      { icon: Clock, value: "25min", label: "Tempo médio entrega" },
      { icon: Users, value: "4.8★", label: "Avaliação app" },
    ],
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800",
  },
];

const Cases = () => {
  return (
    <section id="cases" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Cases de <span className="text-accent">sucesso</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Empresas que transformaram seus negócios com nossas soluções
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {cases.map((caseItem, index) => (
            <div
              key={index}
              className="bg-card rounded-2xl overflow-hidden border border-border hover:border-accent/50 transition-all duration-300 hover:scale-105 hover:shadow-[var(--shadow-card)] group"
            >
              <div className="h-48 overflow-hidden">
                <img
                  src={caseItem.image}
                  alt={caseItem.company}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              
              <div className="p-6">
                <div className="mb-4">
                  <h3 className="text-2xl font-bold text-foreground mb-1">{caseItem.company}</h3>
                  <p className="text-accent text-sm">{caseItem.industry}</p>
                </div>
                
                <div className="mb-4">
                  <p className="text-sm text-destructive mb-2">
                    <strong>Desafio:</strong> {caseItem.challenge}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    <strong className="text-foreground">Solução:</strong> {caseItem.solution}
                  </p>
                </div>
                
                <div className="grid grid-cols-3 gap-4 pt-4 border-t border-border">
                  {caseItem.results.map((result, idx) => {
                    const Icon = result.icon;
                    return (
                      <div key={idx} className="text-center">
                        <Icon className="text-accent mx-auto mb-1" size={20} />
                        <p className="text-lg font-bold text-foreground">{result.value}</p>
                        <p className="text-xs text-muted-foreground">{result.label}</p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Cases;
