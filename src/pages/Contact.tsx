import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Clock, Phone, Instagram, Facebook, MessageCircle } from 'lucide-react';

const Contact: React.FC = () => {
  const [userLocation, setUserLocation] = React.useState<{ lat: number; lng: number } | null>(null);
  const [showLocationPopup, setShowLocationPopup] = React.useState(false);

  // Coordenadas del local (ejemplo: Ciudad de México)
  const storeLocation = { lat: 19.4326, lng: -99.1332 };

  React.useEffect(() => {
    // Solicitar geolocalización
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const userLat = position.coords.latitude;
          const userLng = position.coords.longitude;
          setUserLocation({ lat: userLat, lng: userLng });
          
          // Calcular distancia (fórmula haversine simplificada)
          const distance = calculateDistance(userLat, userLng, storeLocation.lat, storeLocation.lng);
          
          // Si está a menos de 5km, mostrar popup
          if (distance < 5) {
            setTimeout(() => {
              setShowLocationPopup(true);
            }, 2000);
          }
        },
        (error) => {
          console.log('Error getting location:', error);
        }
      );
    }
  }, []);

  const calculateDistance = (lat1: number, lng1: number, lat2: number, lng2: number) => {
    const R = 6371; // Radio de la Tierra en km
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLng = (lng2 - lng1) * Math.PI / 180;
    const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
              Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
              Math.sin(dLng/2) * Math.sin(dLng/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    return R * c;
  };

  const openMaps = () => {
    const url = `https://www.google.com/maps/search/?api=1&query=${storeLocation.lat},${storeLocation.lng}`;
    window.open(url, '_blank');
  };

  const openWhatsApp = () => {
    const message = encodeURIComponent('¡Hola! Quiero info rápida sobre Slushlovers 🍧');
    const url = `https://wa.me/1234567890?text=${message}`;
    window.open(url, '_blank');
  };

  return (
    <div className="min-h-screen py-20 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-7xl font-black mb-6 bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
            ¡Encuéntranos!
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Estamos listos para recibirte con los mejores slushes, toppings increíbles y mucha diversión. ¡Ven y vive la experiencia completa!
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-8"
          >
            {/* Location */}
            <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl">
              <div className="flex items-start gap-4 mb-6">
                <div className="bg-gradient-to-r from-red-400 to-pink-400 p-3 rounded-full">
                  <MapPin className="text-white" size={24} />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">
                    Ubicación
                  </h3>
                  <p className="text-gray-600 text-lg leading-relaxed">
                    Av. Reforma 123, Colonia Centro<br />
                    Ciudad de México, CDMX 06000<br />
                    México
                  </p>
                </div>
              </div>
              
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={openMaps}
                className="w-full bg-gradient-to-r from-red-500 to-pink-500 text-white py-3 rounded-full font-bold text-lg shadow-lg"
              >
                Ver en Google Maps 📍
              </motion.button>
            </div>

            {/* Hours */}
            <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl">
              <div className="flex items-start gap-4 mb-6">
                <div className="bg-gradient-to-r from-blue-400 to-purple-400 p-3 rounded-full">
                  <Clock className="text-white" size={24} />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-4">
                    Horarios
                  </h3>
                  <div className="space-y-2 text-gray-600">
                    <div className="flex justify-between">
                      <span>Lunes - Jueves:</span>
                      <span className="font-medium">11:00 AM - 9:00 PM</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Viernes - Sábado:</span>
                      <span className="font-medium">11:00 AM - 10:00 PM</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Domingo:</span>
                      <span className="font-medium">12:00 PM - 8:00 PM</span>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="bg-green-100 border border-green-200 rounded-2xl p-4">
                <p className="text-green-800 font-medium text-center">
                  🟢 ¡Abierto ahora! Te esperamos
                </p>
              </div>
            </div>

            {/* Contact Methods */}
            <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl">
              <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">
                ¡Contáctanos!
              </h3>
              
              <div className="grid gap-4">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={openWhatsApp}
                  className="flex items-center gap-3 bg-green-500 hover:bg-green-600 text-white p-4 rounded-2xl font-medium text-lg transition-colors"
                >
                  <MessageCircle size={24} />
                  WhatsApp: ¡Info rápida!
                </motion.button>
                
                <motion.a
                  href="tel:+525555555555"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex items-center gap-3 bg-blue-500 hover:bg-blue-600 text-white p-4 rounded-2xl font-medium text-lg transition-colors"
                >
                  <Phone size={24} />
                  Teléfono: (55) 5555-5555
                </motion.a>
                
                <div className="flex gap-4">
                  <motion.a
                    href="https://instagram.com/slushlovers"
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-pink-500 to-purple-500 text-white p-4 rounded-2xl font-medium"
                  >
                    <Instagram size={20} />
                    Instagram
                  </motion.a>
                  
                  <motion.a
                    href="https://facebook.com/slushlovers"
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex-1 flex items-center justify-center gap-2 bg-blue-600 text-white p-4 rounded-2xl font-medium"
                  >
                    <Facebook size={20} />
                    Facebook
                  </motion.a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="bg-white rounded-3xl shadow-xl overflow-hidden"
          >
            <div className="h-96 lg:h-full min-h-[500px] relative">
              <iframe
                src={`https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3762.765835845892!2d-99.13553908539756!3d19.432607986893158!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x85d1f92f5c0ed6d1%3A0x123456789abcdef!2sAv.%20Paseo%20de%20la%20Reforma%20123%2C%20Ju%C3%A1rez%2C%20Cuauht%C3%A9moc%2C%2006600%20Ciudad%20de%20M%C3%A9xico%2C%20CDMX!5e0!3m2!1sen!2smx!4v1642678901234!5m2!1sen!2smx`}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Ubicación de Slushlovers"
              ></iframe>
              
              {/* Map Overlay */}
              <div className="absolute top-4 left-4 right-4 bg-white/95 backdrop-blur-sm rounded-2xl p-4 shadow-lg">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full flex items-center justify-center">
                    <span className="text-white text-xl">🍧</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-800">Slushlovers</h4>
                    <p className="text-sm text-gray-600">¡Tu destino de sabor!</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Special Features */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mt-16 grid md:grid-cols-3 gap-8"
        >
          {[
            {
              icon: '🚗',
              title: 'Estacionamiento Gratis',
              description: 'Amplio estacionamiento disponible para todos nuestros clientes'
            },
            {
              icon: '♿',
              title: 'Acceso Universal',
              description: 'Instalaciones completamente accesibles para personas con discapacidad'
            },
            {
              icon: '🎮',
              title: 'Zona de Juegos Retro',
              description: 'Disfruta de nuestros juegos arcade mientras esperas tu orden'
            }
          ].map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className="text-center bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg"
            >
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Location Popup */}
      {showLocationPopup && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
          onClick={() => setShowLocationPopup(false)}
        >
          <motion.div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl p-8 max-w-md mx-auto text-center shadow-2xl"
          >
            <div className="text-6xl mb-4">📍</div>
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              ¡Estás cerca!
            </h2>
            <p className="text-gray-600 mb-6 text-lg">
              Te encuentras cerca de nuestro local. ¡Ven y reclama un topping gratis mostrando esta pantalla!
            </p>
            
            <div className="flex gap-4">
              <button
                onClick={() => setShowLocationPopup(false)}
                className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-full font-medium"
              >
                Cerrar
              </button>
              <button
                onClick={() => {
                  setShowLocationPopup(false);
                  openMaps();
                }}
                className="flex-1 bg-gradient-to-r from-pink-500 to-purple-500 text-white py-3 rounded-full font-bold"
              >
                ¡Ir ahora!
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
};

export default Contact;