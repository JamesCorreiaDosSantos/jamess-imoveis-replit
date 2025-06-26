export default function Footer() {
  const handleWhatsAppClick = () => {
    const whatsappUrl = "https://wa.me/5511955592454";
    window.open(whatsappUrl, "_blank");
  };

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    const navHeight = 64;
    if (element) {
      const top = element.offsetTop - navHeight;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center mb-4">
              <img 
                src="/src/assets/house-icon.svg" 
                alt="James's Imóveis" 
                className="w-12 h-12 mr-3"
              />
              <div>
                <span className="text-xl font-bold">James's Imóveis</span>
                <p className="text-sm text-gray-400">Ache sua casa aqui</p>
              </div>
            </div>
            <p className="text-gray-400 mb-4">
              Especialistas em assessoria imobiliária para compra e aluguel.
            </p>
            <div className="flex space-x-4">
              <button 
                onClick={handleWhatsAppClick}
                className="text-gray-400 hover:text-white transition-colors"
              >
                <i className="fab fa-whatsapp text-xl"></i>
              </button>
              <a 
                href="https://www.facebook.com/profile.php?id=61577594859853" 
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors"
              >
                <i className="fab fa-facebook-f text-xl"></i>
              </a>
              <a 
                href="https://instagram.com/jamesacessorias" 
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors"
              >
                <i className="fab fa-instagram text-xl"></i>
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Serviços</h4>
            <ul className="space-y-2 text-gray-400">
              <li>
                <button 
                  onClick={() => scrollToSection("servicos")}
                  className="hover:text-white transition-colors"
                >
                  Compra de Imóveis
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection("servicos")}
                  className="hover:text-white transition-colors"
                >
                  Aluguel de Imóveis
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection("sobre")}
                  className="hover:text-white transition-colors"
                >
                  Consultoria
                </button>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Contato</h4>
            <div className="space-y-2 text-gray-400">
              <p><i className="fab fa-whatsapp mr-2"></i>(11) 95559-2454</p>
              <p><i className="fas fa-envelope mr-2"></i>jamessacessorias@gmail.com</p>
              <p><i className="fas fa-map-marker-alt mr-2"></i>São Paulo, SP</p>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2024 James's Acessórias. Todos os direitos reservados.</p>
          <p className="mt-2">Em parceria com Plano & Plano</p>
        </div>
      </div>
    </footer>
  );
}
