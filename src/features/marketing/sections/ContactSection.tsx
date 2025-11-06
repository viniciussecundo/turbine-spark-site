import { useState } from "react";
import { Mail, MapPin, Phone, Send } from "lucide-react";

import { Button } from "@/shared/components/ui/button";
import { Input } from "@/shared/components/ui/input";
import { Textarea } from "@/shared/components/ui/textarea";
import { useToast } from "@/shared/hooks/use-toast";

const ContactSection = () => {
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
    <section id="contact" className="py-20 relative overflow-hidden" style={{ background: "var(--gradient-card)" }}>
      {/* Background effects */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(93,187,240,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(93,187,240,0.02)_1px,transparent_1px)] bg-[size:60px_60px]" />
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-primary/10 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Vamos <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">conversar</span>?
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Conte-nos sobre seu projeto e descubra como podemos ajudar
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          <div className="animate-fade-in">
            <h3 className="text-2xl font-bold mb-6 text-white">Entre em contato</h3>

            <div className="space-y-6 mb-8">
              <div className="flex items-start space-x-4 group">
                <div className="w-12 h-12 rounded-lg flex items-center justify-center relative" style={{ background: "var(--gradient-primary)" }}>
                  <Mail className="text-white relative z-10" size={24} />
                  <div className="absolute inset-0 rounded-lg bg-primary/50 blur-md opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <div>
                  <p className="font-semibold text-white">Email</p>
                  <p className="text-gray-300">contato@turbinetech.com.br</p>
                </div>
              </div>

              <div className="flex items-start space-x-4 group">
                <div className="w-12 h-12 rounded-lg flex items-center justify-center relative" style={{ background: "var(--gradient-primary)" }}>
                  <Phone className="text-white relative z-10" size={24} />
                  <div className="absolute inset-0 rounded-lg bg-primary/50 blur-md opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <div>
                  <p className="font-semibold text-white">Telefone</p>
                  <p className="text-gray-300">(11) 98765-4321</p>
                </div>
              </div>

              <div className="flex items-start space-x-4 group">
                <div className="w-12 h-12 rounded-lg flex items-center justify-center relative" style={{ background: "var(--gradient-primary)" }}>
                  <MapPin className="text-white relative z-10" size={24} />
                  <div className="absolute inset-0 rounded-lg bg-primary/50 blur-md opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <div>
                  <p className="font-semibold text-white">Localização</p>
                  <p className="text-gray-300">São Paulo, SP - Brasil</p>
                </div>
              </div>
            </div>

            <div className="bg-background/60 backdrop-blur-md rounded-2xl p-8 border border-primary/30">
              <h4 className="text-xl font-bold mb-4 text-white">Por que escolher a Turbine Tech?</h4>
              <ul className="space-y-3 text-gray-300">
                <li className="flex items-start">
                  <span className="text-accent mr-2 font-bold">✓</span>
                  Mais de 50 projetos entregues com sucesso
                </li>
                <li className="flex items-start">
                  <span className="text-accent mr-2 font-bold">✓</span>
                  Equipe especializada e dedicada
                </li>
                <li className="flex items-start">
                  <span className="text-accent mr-2 font-bold">✓</span>
                  Suporte e manutenção contínua
                </li>
                <li className="flex items-start">
                  <span className="text-accent mr-2 font-bold">✓</span>
                  Preços justos e transparentes
                </li>
              </ul>
            </div>
          </div>

          <div className="bg-background/60 backdrop-blur-md rounded-2xl p-8 border border-primary/30 animate-fade-in" style={{ animationDelay: '0.2s' }}>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium mb-2 text-white">
                  Nome completo *
                </label>
                <Input
                  required
                  placeholder="Seu nome"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="bg-background/50 border-primary/30 text-white placeholder:text-gray-500 focus:border-primary"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2 text-white">
                  Email *
                </label>
                <Input
                  required
                  type="email"
                  placeholder="seu@email.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="bg-background/50 border-primary/30 text-white placeholder:text-gray-500 focus:border-primary"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2 text-white">
                  Telefone *
                </label>
                <Input
                  required
                  type="tel"
                  placeholder="(11) 98765-4321"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="bg-background/50 border-primary/30 text-white placeholder:text-gray-500 focus:border-primary"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2 text-white">
                  Empresa
                </label>
                <Input
                  placeholder="Nome da sua empresa"
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  className="bg-background/50 border-primary/30 text-white placeholder:text-gray-500 focus:border-primary"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2 text-white">
                  Mensagem *
                </label>
                <Textarea
                  required
                  placeholder="Conte-nos sobre seu projeto..."
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="bg-background/50 border-primary/30 text-white placeholder:text-gray-500 focus:border-primary resize-none"
                />
              </div>

              <Button 
                type="submit" 
                className="w-full text-white transition-all duration-300 hover:shadow-[0_0_20px_rgba(0,180,255,0.5)]" 
                size="lg"
                style={{ background: "var(--gradient-primary)" }}
              >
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

export default ContactSection;
