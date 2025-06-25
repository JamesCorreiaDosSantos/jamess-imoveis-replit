export default function About() {
  const features = [
    {
      icon: "fas fa-trophy",
      title: "Experiência",
      description: "Anos de expertise no mercado imobiliário"
    },
    {
      icon: "fas fa-users",
      title: "Atendimento",
      description: "Suporte personalizado e humanizado"
    },
    {
      icon: "fas fa-shield-alt",
      title: "Confiança",
      description: "Transparência em todos os processos"
    },
    {
      icon: "fas fa-handshake",
      title: "Parceria",
      description: "Relacionamento duradouro com clientes"
    }
  ];

  return (
    <section id="sobre" className="bg-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <img 
              src="https://images.unsplash.com/photo-1553877522-43269d4ea984?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
              alt="Reunião profissional em escritório moderno" 
              className="rounded-xl shadow-lg w-full h-auto"
            />
          </div>
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Sobre a James's Acessórias</h2>
            <p className="text-lg text-gray-600 mb-6">
              Somos uma empresa focada em ajudar as pessoas a conseguir obter sua casa própria. 
              Com anos de experiência no mercado imobiliário, oferecemos assessoria personalizada 
              e completa para cada cliente.
            </p>
            <p className="text-lg text-gray-600 mb-6">
              Trabalhamos em parceria com <span className="font-semibold text-primary">Plano & Plano</span> 
              para oferecer as melhores soluções do mercado, garantindo que você encontre o imóvel 
              perfeito para suas necessidades e orçamento.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start">
                  <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center mr-3 mt-1">
                    <i className={`${feature.icon} text-white text-sm`}></i>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">{feature.title}</h4>
                    <p className="text-gray-600 text-sm">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
