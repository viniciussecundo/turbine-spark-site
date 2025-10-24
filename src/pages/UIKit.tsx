import Header from "@/components/Header";
import Footer from "@/components/Footer";

const UIKit = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-[hsl(var(--primary-dark))] to-[hsl(var(--primary))]">
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">UI Kit</h1>
          <p className="text-xl text-gray-200 mb-8 max-w-2xl mx-auto">
            Biblioteca completa de elementos visuais e componentes de interface da Turbine Tech.
          </p>
        </div>
      </section>

      {/* Colors Section */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-6">
          <div className="bg-card rounded-2xl p-6 border border-border hover:border-accent/50 transition-all duration-300 mb-8">
            <h3 className="text-xl font-bold text-foreground mb-2">Cores</h3>
            <p className="text-muted-foreground text-sm mb-4">Paleta principal do projeto</p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div>
                <div className="h-24 bg-primary rounded-lg mb-2"></div>
                <p className="text-sm text-foreground font-medium">Primary</p>
                <p className="text-xs text-muted-foreground">#2688f2</p>
              </div>
              <div>
                <div className="h-24 bg-secondary rounded-lg mb-2"></div>
                <p className="text-sm text-foreground font-medium">Secondary</p>
                <p className="text-xs text-muted-foreground">#374eee</p>
              </div>
              <div>
                <div className="h-24 bg-accent rounded-lg mb-2"></div>
                <p className="text-sm text-foreground font-medium">Accent</p>
                <p className="text-xs text-muted-foreground">#5dbbf0</p>
              </div>
              <div>
                <div className="h-24 bg-destructive rounded-lg mb-2"></div>
                <p className="text-sm text-foreground font-medium">Destructive</p>
                <p className="text-xs text-muted-foreground">#ef4444</p>
              </div>
            </div>
          </div>

          {/* Typography */}
          <div className="bg-card rounded-2xl p-6 border border-border hover:border-accent/50 transition-all duration-300 mb-8">
            <h3 className="text-xl font-bold text-foreground mb-2">Tipografia</h3>
            <p className="text-muted-foreground text-sm mb-4">Hierarquia de textos</p>
            <div className="space-y-4">
              <div>
                <h1 className="text-5xl font-bold text-foreground mb-2">Heading 1</h1>
                <p className="text-sm text-muted-foreground">text-5xl font-bold</p>
              </div>
              <div>
                <h2 className="text-4xl font-bold text-foreground mb-2">Heading 2</h2>
                <p className="text-sm text-muted-foreground">text-4xl font-bold</p>
              </div>
              <div>
                <h3 className="text-3xl font-bold text-foreground mb-2">Heading 3</h3>
                <p className="text-sm text-muted-foreground">text-3xl font-bold</p>
              </div>
              <div>
                <p className="text-lg text-foreground mb-2">Body Large - Lorem ipsum dolor sit amet</p>
                <p className="text-sm text-muted-foreground">text-lg</p>
              </div>
              <div>
                <p className="text-base text-foreground mb-2">Body Regular - Lorem ipsum dolor sit amet</p>
                <p className="text-sm text-muted-foreground">text-base</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-2">Body Small - Lorem ipsum dolor sit amet</p>
                <p className="text-xs text-muted-foreground">text-sm</p>
              </div>
            </div>
          </div>

          {/* Buttons */}
          <div className="bg-card rounded-2xl p-6 border border-border hover:border-accent/50 transition-all duration-300 mb-8">
            <h3 className="text-xl font-bold text-foreground mb-2">Botões</h3>
            <p className="text-muted-foreground text-sm mb-4">Variações de botões disponíveis</p>
            <div className="flex flex-wrap gap-4">
              <button className="bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-3 rounded-lg font-medium transition-all">
                Primary Button
              </button>
              <button className="bg-secondary hover:bg-secondary/80 text-secondary-foreground px-6 py-3 rounded-lg font-medium transition-all">
                Secondary Button
              </button>
              <button className="border-2 border-accent text-accent hover:bg-accent hover:text-background px-6 py-3 rounded-lg font-medium transition-all">
                Outline Button
              </button>
              <button className="bg-destructive hover:bg-destructive/90 text-destructive-foreground px-6 py-3 rounded-lg font-medium transition-all">
                Destructive Button
              </button>
              <button className="text-muted-foreground hover:text-accent px-6 py-3 rounded-lg font-medium transition-all">
                Ghost Button
              </button>
            </div>
          </div>

          {/* Spacing */}
          <div className="bg-card rounded-2xl p-6 border border-border hover:border-accent/50 transition-all duration-300">
            <h3 className="text-xl font-bold text-foreground mb-2">Espaçamento</h3>
            <p className="text-muted-foreground text-sm mb-4">Sistema de espaçamento padrão</p>
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-2 h-2 bg-primary"></div>
                <span className="text-sm text-foreground">0.5rem (8px)</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-4 h-4 bg-primary"></div>
                <span className="text-sm text-foreground">1rem (16px)</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-6 h-6 bg-primary"></div>
                <span className="text-sm text-foreground">1.5rem (24px)</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-8 h-8 bg-primary"></div>
                <span className="text-sm text-foreground">2rem (32px)</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary"></div>
                <span className="text-sm text-foreground">3rem (48px)</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default UIKit;
