export default function WhatsAppFloat() {
  const handleClick = () => {
    const message = "Olá! Gostaria de saber mais sobre os serviços da James's Acessórias";
    const whatsappUrl = `https://wa.me/5511999999999?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank");
  };

  return (
    <button
      onClick={handleClick}
      className="fixed bottom-6 right-6 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-lg hover:shadow-xl transition-all z-50 animate-pulse"
      aria-label="Contate-nos via WhatsApp"
    >
      <i className="fab fa-whatsapp text-2xl"></i>
    </button>
  );
}
