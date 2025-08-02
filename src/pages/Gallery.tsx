import React from 'react';
import { motion } from 'framer-motion';
import { Share2, Heart, Instagram } from 'lucide-react';

const Gallery: React.FC = () => {
  const galleryImages = [
    {
      id: 1,
      url: 'https://images.pexels.com/photos/1352278/pexels-photo-1352278.jpeg?auto=compress&cs=tinysrgb&w=600',
      title: 'Slush Unicornio Mágico',
      category: 'slushes'
    },
    {
      id: 2,
      url: 'https://images.pexels.com/photos/1337825/pexels-photo-1337825.jpeg?auto=compress&cs=tinysrgb&w=600',
      title: 'Barra de Toppings',
      category: 'toppings'
    },
    {
      id: 3,
      url: 'https://images.pexels.com/photos/1283219/pexels-photo-1283219.jpeg?auto=compress&cs=tinysrgb&w=600',
      title: 'Slush Galaxia Azul',
      category: 'slushes'
    },
    {
      id: 4,
      url: 'https://images.pexels.com/photos/298887/pexels-photo-298887.jpeg?auto=compress&cs=tinysrgb&w=600',
      title: 'Dulcería Retro',
      category: 'dulces'
    },
    {
      id: 5,
      url: 'https://images.pexels.com/photos/1854652/pexels-photo-1854652.jpeg?auto=compress&cs=tinysrgb&w=600',
      title: 'Mezcla Tropical',
      category: 'slushes'
    },
    {
      id: 6,
      url: 'https://images.pexels.com/photos/3992206/pexels-photo-3992206.jpeg?auto=compress&cs=tinysrgb&w=600',
      title: 'Zona Arcade',
      category: 'local'
    },
    {
      id: 7,
      url: 'https://images.pexels.com/photos/1395964/pexels-photo-1395964.jpeg?auto=compress&cs=tinysrgb&w=600',
      title: 'Gomitas de Colores',
      category: 'dulces'
    },
    {
      id: 8,
      url: 'https://images.pexels.com/photos/1126728/pexels-photo-1126728.jpeg?auto=compress&cs=tinysrgb&w=600',
      title: 'Combinaciones Únicas',
      category: 'toppings'
    },
    {
      id: 9,
      url: 'https://images.pexels.com/photos/1070850/pexels-photo-1070850.jpeg?auto=compress&cs=tinysrgb&w=600',
      title: 'Interior del Local',
      category: 'local'
    },
    {
      id: 10,
      url: 'https://images.pexels.com/photos/2067569/pexels-photo-2067569.jpeg?auto=compress&cs=tinysrgb&w=600',
      title: 'Slush Arcoíris',
      category: 'slushes'
    },
    {
      id: 11,
      url: 'https://images.pexels.com/photos/1586947/pexels-photo-1586947.jpeg?auto=compress&cs=tinysrgb&w=600',
      title: 'Tubos de Dulces',
      category: 'dulces'
    },
    {
      id: 12,
      url: 'https://images.pexels.com/photos/1099680/pexels-photo-1099680.jpeg?auto=compress&cs=tinysrgb&w=600',
      title: 'Experiencia Completa',
      category: 'local'
    }
  ];

  const [selectedCategory, setSelectedCategory] = React.useState<string>('todos');
  const [likedImages, setLikedImages] = React.useState<Set<number>>(new Set());

  const categories = [
    { id: 'todos', name: 'Todos', icon: '🎨' },
    { id: 'slushes', name: 'Slushes', icon: '🍧' },
    { id: 'toppings', name: 'Toppings', icon: '🍒' },
    { id: 'dulces', name: 'Dulces', icon: '🍭' },
    { id: 'local', name: 'Local', icon: '🏪' }
  ];

  const filteredImages = selectedCategory === 'todos' 
    ? galleryImages 
    : galleryImages.filter(img => img.category === selectedCategory);

  const handleLike = (imageId: number) => {
    setLikedImages(prev => {
      const newLiked = new Set(prev);
      if (newLiked.has(imageId)) {
        newLiked.delete(imageId);
      } else {
        newLiked.add(imageId);
      }
      return newLiked;
    });
  };

  const handleShare = (image: any) => {
    if (navigator.share) {
      navigator.share({
        title: image.title,
        text: `¡Mira esta delicia de Slushlovers! ${image.title}`,
        url: window.location.href
      });
    } else {
      // Fallback para navegadores que no soportan Web Share API
      const text = `¡Mira esta delicia de Slushlovers! ${image.title} ${window.location.href}`;
      navigator.clipboard.writeText(text);
      alert('¡Enlace copiado al portapapeles!');
    }
  };

  return (
    <div className="min-h-screen py-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-7xl font-black mb-6 bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
            Galería Antojable
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Explora nuestro colorido mundo de sabores, texturas y diversión. ¡Cada imagen es una invitación a vivir la experiencia Slushlovers!
          </p>
          
          <motion.a
            href="https://instagram.com/slushlovers"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-2 bg-gradient-to-r from-pink-500 to-purple-500 text-white px-6 py-3 rounded-full font-medium shadow-lg"
          >
            <Instagram size={20} />
            Síguenos en Instagram
          </motion.a>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`flex items-center gap-2 px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                selectedCategory === category.id
                  ? 'bg-gradient-to-r from-pink-500 to-purple-500 text-white shadow-lg scale-105'
                  : 'bg-white/80 backdrop-blur-sm text-gray-700 hover:bg-pink-100 hover:text-pink-600 shadow'
              }`}
            >
              <span className="text-lg">{category.icon}</span>
              {category.name}
            </button>
          ))}
        </motion.div>

        {/* Gallery Grid */}
        <motion.div 
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          layout
        >
          {filteredImages.map((image, index) => (
            <motion.div
              key={image.id}
              layout
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300"
            >
              {/* Image */}
              <div className="relative aspect-square overflow-hidden">
                <img 
                  src={image.url} 
                  alt={image.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-white font-bold text-lg mb-2">
                      {image.title}
                    </h3>
                    
                    {/* Action Buttons */}
                    <div className="flex items-center justify-between">
                      <button
                        onClick={() => handleLike(image.id)}
                        className={`flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium transition-all duration-300 ${
                          likedImages.has(image.id)
                            ? 'bg-red-500 text-white'
                            : 'bg-white/20 text-white hover:bg-white/30'
                        }`}
                      >
                        <Heart 
                          size={16} 
                          fill={likedImages.has(image.id) ? 'currentColor' : 'none'}
                        />
                        {likedImages.has(image.id) ? 'Te gusta' : 'Me gusta'}
                      </button>
                      
                      <button
                        onClick={() => handleShare(image)}
                        className="flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium bg-white/20 text-white hover:bg-white/30 transition-all duration-300"
                      >
                        <Share2 size={16} />
                        Compartir
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Category Badge */}
              <div className="absolute top-3 left-3">
                <span className="bg-white/90 backdrop-blur-sm text-gray-700 px-2 py-1 rounded-full text-xs font-medium">
                  {categories.find(cat => cat.id === image.category)?.name}
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* No results */}
        {filteredImages.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <div className="text-6xl mb-4">😔</div>
            <h3 className="text-2xl font-bold text-gray-800 mb-2">
              No encontramos imágenes
            </h3>
            <p className="text-gray-600">
              Prueba seleccionando otra categoría
            </p>
          </motion.div>
        )}

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mt-20 bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 text-white rounded-3xl p-10"
        >
          <h2 className="text-4xl font-black mb-4">
            ¡Vive la experiencia real!
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Las fotos están geniales, pero el sabor es aún mejor. ¡Ven y créalo tú mismo!
          </p>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-white text-purple-600 px-8 py-4 rounded-full font-bold text-lg shadow-lg"
          >
            ¡Quiero ir ahora! 🏃‍♀️
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
};

export default Gallery;