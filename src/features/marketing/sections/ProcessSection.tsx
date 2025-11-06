import { Code, FileSearch, MessageSquare, Rocket } from "lucide-react";

const steps = [
  {
    icon: MessageSquare,
    number: "01",
    title: "Descoberta",
    description: "Entendemos seu negócio, desafios e objetivos em reuniões estratégicas",
  },
  {
    icon: FileSearch,
    number: "02",
    title: "Planejamento",
    description: "Criamos protótipos e definimos arquitetura técnica da solução",
  },
  {
    icon: Code,
    number: "03",
    title: "Desenvolvimento",
    description: "Codificamos com metodologia ágil e entregas incrementais",
  },
  {
    icon: Rocket,
    number: "04",
    title: "Lançamento",
    description: "Deploy, treinamento da equipe e suporte contínuo garantido",
  },
];

const ProcessSection = () => {
  return (
    <section id="process" className="py-20 relative overflow-hidden" style={{ background: "var(--gradient-card)" }}>
      {/* Background effects */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(93,187,240,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(93,187,240,0.02)_1px,transparent_1px)] bg-[size:60px_60px]" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Como <span className="bg-gradient-to-r from-accent to-secondary bg-clip-text text-transparent">trabalhamos</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Processo transparente e colaborativo do início ao fim
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div key={index} className="relative group animate-fade-in-up" style={{ animationDelay: `${index * 0.15}s` }}>
                <div className="relative bg-background/60 backdrop-blur-md rounded-2xl p-8 border border-primary/30 hover:border-primary/60 transition-all duration-300 h-full">
                  <div className="absolute -top-4 -left-4 w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg" style={{ background: "var(--gradient-primary)", boxShadow: "var(--shadow-glow)" }}>
                    {step.number}
                  </div>

                  <div className="mb-6 mt-4">
                    <Icon className="text-accent mb-4 group-hover:scale-110 transition-transform" size={40} />
                    <h3 className="text-2xl font-bold mb-3 text-white">{step.title}</h3>
                    <p className="text-gray-300">{step.description}</p>
                  </div>
                  
                  {/* Hover glow effect */}
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/10 to-secondary/10 opacity-0 group-hover:opacity-100 transition-opacity -z-10" />
                </div>

                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-gradient-to-r from-primary via-accent to-transparent animate-pulse" />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
