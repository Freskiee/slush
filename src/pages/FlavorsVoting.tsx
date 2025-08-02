import React from 'react';
import { motion } from 'framer-motion';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { Flavor } from '../types';
import { Trophy, Users, Sparkles } from 'lucide-react';

const INITIAL_FLAVORS: Flavor[] = [
  {
    id: '1',
    name: 'Unicornio Mágico',
    description: 'Mezcla de algodón de azúcar, vainilla y chispitas de colores',
    color: 'from-pink-400 to-purple-400',
    votes: 0,
    image: 'https://images.pexels.com/photos/1352278/pexels-photo-1352278.jpeg?auto=compress&cs=tinysrgb&w=400'
  },
  {
    id: '2',
    name: 'Tropical Explosión',
    description: 'Mango, piña y coco con toppings de frutas tropicales',
    color: 'from-yellow-400 to-orange-400',
    votes: 0,
    image: 'https://images.pexels.com/photos/1337825/pexels-photo-1337825.jpeg?auto=compress&cs=tinysrgb&w=400'
  },
  {
    id: '3',
    name: 'Galaxia Azul',
    description: 'Mora azul y frambuesa con gel espacial y estrellas comestibles',
    color: 'from-blue-400 to-purple-400',
    votes: 0,
    image: 'https://images.pexels.com/photos/1283219/pexels-photo-1283219.jpeg?auto=compress&cs=tinysrgb&w=400'
  }
];

const FlavorsVoting: React.FC = () => {
  const [flavors, setFlavors] = useLocalStorage<Flavor[]>('flavors_voting', INITIAL_FLAVORS);
  const [hasVoted, setHasVoted] = useLocalStorage<boolean>('has_voted_this_month', false);
  const [selectedFlavor, setSelectedFlavor] = React.useState<string | null>(null);

  const totalVotes = flavors.reduce((sum, flavor) => sum + flavor.votes, 0);
  const winningFlavor = flavors.reduce((winner, current) => 
    current.votes > winner.votes ? current : winner
  );

  const handleVote = (flavorId: string) => {
    if (hasVoted) return;

    setSelectedFlavor(flavorId);
    
    setTimeout(() => {
      setFlavors(current => 
        current.map(flavor => 
          flavor.id === flavorId 
            ? { ...flavor, votes: flavor.votes + 1 }
            : flavor
        )
      );
      setHasVoted(true);
    }, 1000);
  };

  const getVotePercentage = (votes: number) => {
    if (totalVotes === 0) return 0;
    return Math.round((votes / totalVotes) * 100);
  };

  const resetVoting = () => {
    setFlavors(INITIAL_FLAVORS);
    setHasVoted(false);
    setSelectedFlavor(null);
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
            Sabores del Mes
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            ¡Vota por tu sabor favorito! El ganador será nuestro especial del mes con topping sorpresa incluido.
          </p>
          
          {/* Stats */}
          <div className="flex flex-wrap justify-center gap-6 mb-8">
            <div className="bg-white/80 backdrop-blur-sm rounded-full px-6 py-3 shadow-lg">
              <div className="flex items-center gap-2">
                <Users className="text-purple-500" size={20} />
                <span className="font-bold text-gray-700">{totalVotes} votos</span>
              </div>
            </div>
            {totalVotes > 0 && (
              <div className="bg-gradient-to-r from-yellow-400 to-orange-400 text-white rounded-full px-6 py-3 shadow-lg">
                <div className="flex items-center gap-2">
                  <Trophy size={20} />
                  <span className="font-bold">Líder: {winningFlavor.name}</span>
                </div>
              </div>
            )}
          </div>
        </motion.div>

        {/* Voting Cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {flavors.map((flavor, index) => {
            const percentage = getVotePercentage(flavor.votes);
            const isSelected = selectedFlavor === flavor.id;
            const isWinner = totalVotes > 0 && flavor.id === winningFlavor.id;
            
            return (
              <motion.div
                key={flavor.id}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                className={`relative group bg-white rounded-3xl shadow-xl overflow-hidden transform transition-all duration-500 ${
                  hasVoted && !isSelected ? 'opacity-75' : 'hover:-translate-y-2 hover:shadow-2xl'
                } ${isWinner ? 'ring-4 ring-yellow-400' : ''}`}
              >
                {isWinner && totalVotes > 0 && (
                  <div className="absolute top-4 right-4 z-10 bg-yellow-400 text-yellow-900 px-3 py-1 rounded-full text-sm font-bold flex items-center gap-1">
                    <Trophy size={16} />
                    Ganador
                  </div>
                )}

                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={flavor.image} 
                    alt={flavor.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-t ${flavor.color} opacity-70`}></div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">
                    {flavor.name}
                  </h3>
                  <p className="text-gray-600 mb-4 leading-relaxed">
                    {flavor.description}
                  </p>

                  {/* Vote Progress */}
                  {totalVotes > 0 && (
                    <div className="mb-4">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-medium text-gray-600">
                          {flavor.votes} votos
                        </span>
                        <span className="text-sm font-bold text-purple-600">
                          {percentage}%
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-3">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${percentage}%` }}
                          transition={{ duration: 1, delay: 0.5 }}
                          className={`h-3 rounded-full bg-gradient-to-r ${flavor.color}`}
                        ></motion.div>
                      </div>
                    </div>
                  )}

                  {/* Vote Button */}
                  <button
                    onClick={() => handleVote(flavor.id)}
                    disabled={hasVoted}
                    className={`w-full py-3 rounded-full font-bold text-lg transition-all duration-300 ${
                      hasVoted
                        ? isSelected
                          ? 'bg-green-500 text-white'
                          : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                        : `bg-gradient-to-r ${flavor.color} text-white hover:shadow-lg transform hover:scale-105`
                    }`}
                  >
                    {hasVoted
                      ? isSelected
                        ? '¡Votado! ✓'
                        : 'No seleccionado'
                      : '¡Votar por este!'
                    }
                  </button>
                </div>

                {/* Loading Animation */}
                {isSelected && !hasVoted && (
                  <div className="absolute inset-0 bg-white/90 flex items-center justify-center">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity }}
                      className="text-4xl"
                    >
                      🍧
                    </motion.div>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Winner Announcement */}
        {hasVoted && totalVotes > 0 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="text-center bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 text-white rounded-3xl p-10 shadow-2xl"
          >
            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="mb-6"
            >
              <Sparkles size={60} className="mx-auto" />
            </motion.div>
            
            <h2 className="text-4xl font-black mb-4">
              ¡{winningFlavor.name} va ganando!
            </h2>
            <p className="text-xl mb-8 opacity-90">
              Ven a probarlo y recibe un topping sorpresa completamente gratis
            </p>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white text-orange-600 px-8 py-4 rounded-full font-bold text-lg shadow-lg"
            >
              ¡Quiero mi topping gratis! 🍒
            </motion.button>
          </motion.div>
        )}

        {/* Reset Button (Dev) */}
        <div className="text-center mt-8">
          <button
            onClick={resetVoting}
            className="text-sm text-gray-400 hover:text-gray-600 underline"
          >
            Reiniciar votación (demo)
          </button>
        </div>
      </div>
    </div>
  );
};

export default FlavorsVoting;