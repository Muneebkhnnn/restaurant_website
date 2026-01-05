import { MessageCircle, Phone } from "lucide-react";

const WhatsAppButton = () => {
  const whatsappNumber = "1234567890"; // Replace with actual number
  const phoneNumber = "+11234567890"; // Replace with actual number

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
      {/* Call Button - Mobile Only */}
      <a
        href={`tel:${phoneNumber}`}
        className="md:hidden w-14 h-14 bg-foreground text-cream rounded-full shadow-lg flex items-center justify-center hover:scale-110 transition-transform"
        aria-label="Call us"
      >
        <Phone size={24} />
      </a>

      {/* WhatsApp Button */}
      <a
        href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
          "Hi! I'd like to place an order or make a reservation."
        )}`}
        target="_blank"
        rel="noopener noreferrer"
        className="w-14 h-14 bg-green-500 text-white rounded-full shadow-lg flex items-center justify-center hover:scale-110 hover:bg-green-600 transition-all"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle size={24} />
      </a>
    </div>
  );
};

export default WhatsAppButton;
