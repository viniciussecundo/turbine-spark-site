import { Clock, TrendingUp, Users } from "lucide-react";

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

const CasesSection = () => {
  return (
    <section id="cases" className="py-20 bg-background relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(93,187,240,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(93,187,240,0.01)_1px,transparent_1px)] bg-[size:60px_60px]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-secondary/5 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Cases de <span className="bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">sucesso</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Empresas que transformaram seus negócios com nossas soluções
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {cases.map((caseItem, index) => (
            <div
              key={index}
              className="relative bg-card/50 backdrop-blur-sm rounded-2xl overflow-hidden border border-primary/20 hover:border-accent/60 transition-all duration-300 hover:scale-105 group animate-fade-in-up"
              style={{ 
                animationDelay: `${index * 0.15}s`,
                boxShadow: '0 8px 32px 0 rgba(0, 180, 255, 0.1)'
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="h-48 overflow-hidden relative">
                <img
                  src={caseItem.image}
                  alt={caseItem.company}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card/80 to-transparent" />
              </div>

              <div className="p-6 relative z-10">
                <div className="mb-4">
                  <h3 className="text-2xl font-bold text-white mb-1">{caseItem.company}</h3>
                  <p className="text-accent text-sm font-medium">{caseItem.industry}</p>
                </div>

                <div className="mb-4">
                  <p className="text-sm text-destructive/80 mb-2">
                    <strong className="font-semibold">Desafio:</strong> {caseItem.challenge}
                  </p>
                  <p className="text-sm text-gray-300">
                    <strong className="text-white font-semibold">Solução:</strong> {caseItem.solution}
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-4 pt-4 border-t border-primary/20">
                  {caseItem.results.map((result, idx) => {
                    const Icon = result.icon;
                    return (
                      <div key={idx} className="text-center group/stat">
                        <Icon className="text-accent mx-auto mb-1 group-hover/stat:scale-110 transition-transform" size={20} />
                        <p className="text-lg font-bold text-white">{result.value}</p>
                        <p className="text-xs text-gray-400">{result.label}</p>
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

export default CasesSection;
