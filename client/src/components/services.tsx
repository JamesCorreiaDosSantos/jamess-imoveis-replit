import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function Services() {
  const handleWhatsAppClick = (service: string) => {
    const messages = {
      compra: "Olá! Tenho interesse em comprar um imóvel e gostaria de mais informações",
      aluguel: "Olá! Estou procurando um imóvel para alugar e gostaria de mais informações"
    };
    const message = messages[service as keyof typeof messages];
    const whatsappUrl = `https://wa.me/5511955592454?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank");
  };

  return (
    <section id="servicos" className="bg-gray-50 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Nossos Serviços</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Oferecemos assessoria completa para todas as suas necessidades imobiliárias
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Compra de Imóveis */}
          <Card className="overflow-hidden hover:shadow-xl transition-shadow">
            <img 
              src="https://images.unsplash.com/photo-1582407947304-fd86f028f716?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400" 
              alt="Família feliz recebendo chaves de casa nova" 
              className="w-full h-48 object-cover"
            />
            <CardContent className="p-8">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center mr-4">
                  <i className="fas fa-key text-white text-xl"></i>
                </div>
                <h3 className="text-2xl font-bold text-gray-900">Compra de Imóveis</h3>
              </div>
              <p className="text-gray-600 mb-6">
                Assessoria completa para a compra do seu imóvel. Desde a pesquisa até a escritura, cuidamos de todos os detalhes para você.
              </p>
              <ul className="space-y-2 mb-6">
                {[
                  "Pesquisa de imóveis",
                  "Negociação de preços",
                  "Análise de documentação",
                  "Acompanhamento até a escritura"
                ].map((item, index) => (
                  <li key={index} className="flex items-center text-gray-600">
                    <i className="fas fa-check text-accent mr-2"></i>
                    {item}
                  </li>
                ))}
              </ul>
              <Button
                onClick={() => handleWhatsAppClick("compra")}
                className="w-full bg-primary hover:bg-primary/90 text-white"
              >
                <i className="fab fa-whatsapp mr-2"></i>
                Quero Comprar
              </Button>
            </CardContent>
          </Card>

          {/* Aluguel de Imóveis */}
          <Card className="overflow-hidden hover:shadow-xl transition-shadow">
            <img 
              src="https://images.unsplash.com/photo-1560184897-ae75f418493e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400" 
              alt="Consultor mostrando apartamento moderno para casal jovem" 
              className="w-full h-48 object-cover"
            />
            <CardContent className="p-8">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-secondary rounded-lg flex items-center justify-center mr-4">
                  <i className="fas fa-handshake text-white text-xl"></i>
                </div>
                <h3 className="text-2xl font-bold text-gray-900">Aluguel de Imóveis</h3>
              </div>
              <p className="text-gray-600 mb-6">
                Encontre o imóvel perfeito para alugar. Facilitamos todo o processo para você se mudar rapidamente.
              </p>
              <ul className="space-y-2 mb-6">
                {[
                  "Busca personalizada",
                  "Visitas acompanhadas",
                  "Análise de contratos",
                  "Suporte completo"
                ].map((item, index) => (
                  <li key={index} className="flex items-center text-gray-600">
                    <i className="fas fa-check text-accent mr-2"></i>
                    {item}
                  </li>
                ))}
              </ul>
              <Button
                onClick={() => handleWhatsAppClick("aluguel")}
                className="w-full bg-secondary hover:bg-secondary/90 text-white"
              >
                <i className="fab fa-whatsapp mr-2"></i>
                Quero Alugar
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
