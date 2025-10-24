import { useState } from "react";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    toast({
      title: "Mensagem enviada!",
      description: "Entraremos em contato em até 24 horas.",
    });
    
    setFormData({ name: "", email: "", phone: "", company: "", message: "" });
  };

  return (
    <section id="contact" className="py-20 bg-card">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Vamos <span className="text-accent">conversar</span>?
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Conte-nos sobre seu projeto e descubra como podemos ajudar
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          <div>
            <h3 className="text-2xl font-bold mb-6 text-foreground">Entre em contato</h3>
            
            <div className="space-y-6 mb-8">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 rounded-lg flex items-center justify-center" style={{ background: "var(--gradient-card)" }}>
                  <Mail className="text-white" size={24} />
                </div>
                <div>
                  <p className="font-semibold text-foreground">Email</p>
                  <p className="text-muted-foreground">contato@turbinetech.com.br</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 rounded-lg flex items-center justify-center" style={{ background: "var(--gradient-card)" }}>
                  <Phone className="text-white" size={24} />
                </div>
                <div>
                  <p className="font-semibold text-foreground">Telefone</p>
                  <p className="text-muted-foreground">(11) 98765-4321</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 rounded-lg flex items-center justify-center" style={{ background: "var(--gradient-card)" }}>
                  <MapPin className="text-white" size={24} />
                </div>
                <div>
                  <p className="font-semibold text-foreground">Localização</p>
                  <p className="text-muted-foreground">São Paulo, SP - Brasil</p>
                </div>
              </div>
            </div>

            <div className="bg-background rounded-2xl p-8 border border-border">
              <h4 className="text-xl font-bold mb-4 text-foreground">Por que escolher a Turbine Tech?</h4>
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex items-start">
                  <span className="text-accent mr-2">✓</span>
                  Mais de 50 projetos entregues com sucesso
                </li>
                <li className="flex items-start">
                  <span className="text-accent mr-2">✓</span>
                  Equipe especializada e dedicada
                </li>
                <li className="flex items-start">
                  <span className="text-accent mr-2">✓</span>
                  Suporte e manutenção contínua
                </li>
                <li className="flex items-start">
                  <span className="text-accent mr-2">✓</span>
                  Preços justos e transparentes
                </li>
              </ul>
            </div>
          </div>

          <div className="bg-background rounded-2xl p-8 border border-border">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium mb-2 text-foreground">
                  Nome completo *
                </label>
                <Input
                  required
                  placeholder="Seu nome"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="bg-card border-border"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2 text-foreground">
                  Email *
                </label>
                <Input
                  required
                  type="email"
                  placeholder="seu@email.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="bg-card border-border"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2 text-foreground">
                  Telefone *
                </label>
                <Input
                  required
                  type="tel"
                  placeholder="(11) 98765-4321"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="bg-card border-border"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2 text-foreground">
                  Empresa
                </label>
                <Input
                  placeholder="Nome da sua empresa"
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  className="bg-card border-border"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2 text-foreground">
                  Mensagem *
                </label>
                <Textarea
                  required
                  placeholder="Conte-nos sobre seu projeto..."
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="bg-card border-border resize-none"
                />
              </div>

              <Button type="submit" className="w-full bg-primary hover:bg-secondary" size="lg">
                <Send className="mr-2" size={20} />
                Enviar mensagem
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
