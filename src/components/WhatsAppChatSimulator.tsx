import React, { useState } from 'react';

const presetReplies = [
  {
    text: 'Quiero info rápida sobre Slushlovers',
    whatsapp: true,
  },
  {
    text: '¿Cuáles son los precios?',
    whatsapp: false,
  },
  {
    text: '¿Dónde están ubicados?',
    whatsapp: false,
  },
  {
    text: '¿Tienen promociones?',
    whatsapp: false,
  },
];

const whatsappNumber = '1234567890';
const whatsappBaseUrl = `https://wa.me/${whatsappNumber}?text=`;

const WhatsAppChatSimulator: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { from: 'bot', text: 'Hola, ¿en qué puedo ayudarte?' },
  ]);
  const [showReplies, setShowReplies] = useState(true);

  const handleReply = (reply: typeof presetReplies[0]) => {
    setMessages((prev) => [...prev, { from: 'user', text: reply.text }]);
    setShowReplies(false);
    if (reply.whatsapp) {
      setTimeout(() => {
        window.open(
          whatsappBaseUrl + encodeURIComponent(reply.text),
          '_blank',
          'noopener noreferrer'
        );
        setOpen(false);
        setMessages([{ from: 'bot', text: 'Hola, ¿en qué puedo ayudarte?' }]);
        setShowReplies(true);
      }, 700);
    } else {
      setTimeout(() => {
        setMessages((prev) => [
          ...prev,
          { from: 'bot', text: '¡Gracias por tu interés! Puedes preguntarme más o elegir otra opción.' },
        ]);
        setShowReplies(true);
      }, 800);
    }
  };

  return (
    <>
      {/* Floating Button */}
      <button
        className="fixed bottom-6 right-6 z-50 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-2xl transform hover:scale-110 transition-all duration-300 flex items-center justify-center"
        onClick={() => setOpen((o) => !o)}
        aria-label="Abrir chat de WhatsApp"
      >
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893A11.821 11.821 0 0020.886 3.488"/>
        </svg>
      </button>
      {/* Chat Box */}
      {open && (
        <div className="fixed bottom-24 right-6 z-50 w-80 max-w-xs bg-white rounded-xl shadow-2xl border border-green-200 flex flex-col overflow-hidden animate-fade-in">
          {/* Header */}
          <div className="bg-green-600 text-white flex items-center px-4 py-3">
            <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center mr-3">
              <svg className="w-6 h-6 text-green-600" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893A11.821 11.821 0 0020.886 3.488"/>
              </svg>
            </div>
            <span className="font-semibold text-lg">WhatsApp</span>
            <button
              className="ml-auto text-white hover:text-green-200 text-2xl font-bold focus:outline-none"
              onClick={() => setOpen(false)}
              aria-label="Cerrar chat"
            >
              ×
            </button>
          </div>
          {/* Messages */}
          <div className="flex-1 px-4 py-3 bg-green-50 space-y-2 overflow-y-auto" style={{ minHeight: 150, maxHeight: 260 }}>
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex ${msg.from === 'bot' ? 'justify-start' : 'justify-end'}`}
              >
                <div
                  className={`rounded-lg px-3 py-2 text-sm shadow-sm ${
                    msg.from === 'bot'
                      ? 'bg-white text-gray-800 border border-green-100'
                      : 'bg-green-500 text-white'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
          </div>
          {/* Replies */}
          {showReplies && (
            <div className="px-4 py-2 bg-white border-t border-green-100 space-y-2">
              {presetReplies.map((reply, idx) => (
                <button
                  key={idx}
                  className="w-full text-left px-3 py-2 rounded-lg bg-green-100 hover:bg-green-200 text-green-700 font-medium transition-all mb-1"
                  onClick={() => handleReply(reply)}
                >
                  {reply.text}
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </>
  );
};

export default WhatsAppChatSimulator;
