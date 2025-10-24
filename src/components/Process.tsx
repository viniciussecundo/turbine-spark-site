import { MessageSquare, FileSearch, Code, Rocket } from "lucide-react";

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

const Process = () => {
  return (
    <section id="process" className="py-20 bg-card">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Como <span className="text-accent">trabalhamos</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Processo transparente e colaborativo do início ao fim
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div
                key={index}
                className="relative group"
              >
                <div className="bg-background rounded-2xl p-8 border border-border hover:border-accent/50 transition-all duration-300 h-full">
                  <div className="absolute -top-4 -left-4 w-12 h-12 rounded-full bg-gradient-to-br from-secondary to-primary flex items-center justify-center text-white font-bold text-lg">
                    {step.number}
                  </div>
                  
                  <div className="mb-6 mt-4">
                    <Icon className="text-accent mb-4" size={40} />
                    <h3 className="text-2xl font-bold mb-3 text-foreground">{step.title}</h3>
                    <p className="text-muted-foreground">{step.description}</p>
                  </div>
                </div>

                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-gradient-to-r from-accent to-transparent" />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Process;
