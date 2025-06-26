import { Button } from "@/components/ui/button";

export default function Hero() {
  const handleWhatsAppClick = () => {
    const message = "Olá! Gostaria de saber mais sobre os serviços da James's Acessórias";
    const whatsappUrl = `https://wa.me/5511955592454?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank");
  };

  const scrollToServices = () => {
    const element = document.getElementById("servicos");
    const navHeight = 64;
    if (element) {
      const top = element.offsetTop - navHeight;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <section id="inicio" className="pt-16 gradient-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="text-white">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
              James's <span className="text-accent">Imóveis</span>
            </h1>
            <h2 className="text-2xl md:text-3xl font-semibold mb-4 text-yellow-300">
              Ache Sua Casa Aqui
            </h2>
            <p className="text-xl mb-8 text-blue-100">
              Especialistas em assessoria imobiliária para compra e aluguel. Ache sua casa aqui com atendimento personalizado e especializado.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                onClick={handleWhatsAppClick}
                className="inline-flex items-center justify-center px-8 py-3 bg-accent text-white font-semibold rounded-lg hover:bg-accent/90 transition-colors"
              >
                <i className="fab fa-whatsapp mr-2"></i>
                Fale Conosco
              </Button>
              <Button
                onClick={scrollToServices}
                variant="outline"
                className="inline-flex items-center justify-center px-8 py-3 bg-white text-primary font-semibold rounded-lg hover:bg-gray-50 transition-colors border-white"
              >
                Nossos Serviços
              </Button>
            </div>
          </div>
          <div className="lg:order-2">
            <img 
              src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
              alt="Escritório moderno de consultoria imobiliária" 
              className="rounded-xl shadow-2xl w-full h-auto"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
