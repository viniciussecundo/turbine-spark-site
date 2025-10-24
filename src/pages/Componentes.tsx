import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Settings, User, LayoutDashboard } from "lucide-react";

const Componentes = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-[hsl(var(--primary-dark))] to-[hsl(var(--primary))]">
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">Componentes</h1>
          <p className="text-xl text-gray-200 mb-8 max-w-2xl mx-auto">
            Biblioteca de elementos visuais reutilizáveis da Turbine Tech.
          </p>
        </div>
      </section>

      {/* Components Section */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-6 grid gap-8">
          
          {/* Alert Component */}
          <div className="bg-card rounded-2xl p-6 border border-border hover:border-accent/50 transition-all duration-300">
            <h3 className="text-xl font-bold text-foreground mb-2">Alert</h3>
            <p className="text-muted-foreground text-sm mb-4">Notificações de alerta para feedbacks rápidos.</p>
            <div className="space-y-3">
              <div className="p-4 bg-green-500/20 border border-green-500/40 rounded-lg text-green-300">
                Sucesso! Ação concluída com êxito.
              </div>
              <div className="p-4 bg-yellow-500/20 border border-yellow-500/40 rounded-lg text-yellow-300">
                Aviso! Verifique as informações.
              </div>
              <div className="p-4 bg-red-500/20 border border-red-500/40 rounded-lg text-red-300">
                Erro! Algo deu errado.
              </div>
            </div>
          </div>

          {/* Interactive Cards */}
          <div className="bg-card rounded-2xl p-6 border border-border hover:border-accent/50 transition-all duration-300">
            <h3 className="text-xl font-bold text-foreground mb-2">Cards Interativos</h3>
            <p className="text-muted-foreground text-sm mb-4">Blocos com animação de hover e ação rápida.</p>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="p-6 bg-background rounded-xl border border-border hover:border-primary hover:scale-[1.03] transition-all cursor-pointer">
                <LayoutDashboard className="text-primary text-3xl mb-4" size={32} />
                <h4 className="font-semibold text-lg mb-2 text-foreground">Dashboard</h4>
                <p className="text-muted-foreground text-sm">Resumo visual de métricas e KPIs.</p>
              </div>
              <div className="p-6 bg-background rounded-xl border border-border hover:border-primary hover:scale-[1.03] transition-all cursor-pointer">
                <Settings className="text-primary text-3xl mb-4" size={32} />
                <h4 className="font-semibold text-lg mb-2 text-foreground">Configurações</h4>
                <p className="text-muted-foreground text-sm">Painel de ajustes do sistema.</p>
              </div>
              <div className="p-6 bg-background rounded-xl border border-border hover:border-primary hover:scale-[1.03] transition-all cursor-pointer">
                <User className="text-primary text-3xl mb-4" size={32} />
                <h4 className="font-semibold text-lg mb-2 text-foreground">Perfil</h4>
                <p className="text-muted-foreground text-sm">Gerencie dados e preferências do usuário.</p>
              </div>
            </div>
          </div>

          {/* Form Elements */}
          <div className="bg-card rounded-2xl p-6 border border-border hover:border-accent/50 transition-all duration-300">
            <h3 className="text-xl font-bold text-foreground mb-2">Formulários</h3>
            <p className="text-muted-foreground text-sm mb-4">Elementos de entrada de dados.</p>
            <div className="space-y-4 max-w-md">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Input Text</label>
                <input 
                  type="text" 
                  placeholder="Digite seu nome"
                  className="w-full px-4 py-2 bg-background border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Textarea</label>
                <textarea 
                  placeholder="Digite sua mensagem"
                  rows={4}
                  className="w-full px-4 py-2 bg-background border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all resize-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Select</label>
                <select className="w-full px-4 py-2 bg-background border border-border rounded-lg text-foreground focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all">
                  <option>Selecione uma opção</option>
                  <option>Opção 1</option>
                  <option>Opção 2</option>
                  <option>Opção 3</option>
                </select>
              </div>
            </div>
          </div>

          {/* Badges */}
          <div className="bg-card rounded-2xl p-6 border border-border hover:border-accent/50 transition-all duration-300">
            <h3 className="text-xl font-bold text-foreground mb-2">Badges</h3>
            <p className="text-muted-foreground text-sm mb-4">Tags e rótulos para categorização.</p>
            <div className="flex flex-wrap gap-3">
              <span className="px-3 py-1 bg-primary/20 text-primary rounded-full text-sm font-medium">Primary</span>
              <span className="px-3 py-1 bg-secondary/20 text-secondary rounded-full text-sm font-medium">Secondary</span>
              <span className="px-3 py-1 bg-accent/20 text-accent rounded-full text-sm font-medium">Accent</span>
              <span className="px-3 py-1 bg-green-500/20 text-green-400 rounded-full text-sm font-medium">Success</span>
              <span className="px-3 py-1 bg-yellow-500/20 text-yellow-400 rounded-full text-sm font-medium">Warning</span>
              <span className="px-3 py-1 bg-red-500/20 text-red-400 rounded-full text-sm font-medium">Error</span>
            </div>
          </div>

          {/* Loading States */}
          <div className="bg-card rounded-2xl p-6 border border-border hover:border-accent/50 transition-all duration-300">
            <h3 className="text-xl font-bold text-foreground mb-2">Loading States</h3>
            <p className="text-muted-foreground text-sm mb-4">Indicadores de carregamento.</p>
            <div className="flex flex-wrap gap-6 items-center">
              <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
              <div className="flex gap-2">
                <div className="w-3 h-3 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                <div className="w-3 h-3 bg-primary rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                <div className="w-3 h-3 bg-primary rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
              </div>
              <div className="w-48 h-2 bg-border rounded-full overflow-hidden">
                <div className="h-full bg-primary rounded-full animate-pulse" style={{ width: '60%' }}></div>
              </div>
            </div>
          </div>

        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Componentes;
