import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { getRandomPrize, canPlayToday } from '../utils/gameUtils';
import { ScratchPrize, GameResult } from '../types';
import { Gift, Calendar, Sparkles } from 'lucide-react';

const ScratchGame: React.FC = () => {
  const [gameResults, setGameResults] = useLocalStorage<GameResult[]>('scratch_game_results', []);
  const [lastPlayDate, setLastPlayDate] = useLocalStorage<string | null>('last_play_date', null);
  const [isScratching, setIsScratching] = React.useState(false);
  const [isRevealed, setIsRevealed] = React.useState(false);
  const [currentPrize, setCurrentPrize] = React.useState<ScratchPrize | null>(null);
  const [scratchedPixels, setScratchedPixels] = React.useState<Set<string>>(new Set());
  const canvasRef = React.useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = React.useState(false);

  const canPlay = canPlayToday(lastPlayDate || undefined);
  const todaysResult = gameResults.find(result => 
    new Date(result.date).toDateString() === new Date().toDateString()
  );

  React.useEffect(() => {
    if (canPlay && !currentPrize) {
      // Generar premio al cargar la página
      const prize = getRandomPrize();
      setCurrentPrize(prize);
      initializeCanvas();
    }
  }, [canPlay, currentPrize]);

  const initializeCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Configurar el canvas
    canvas.width = 320;
    canvas.height = 320;

    // Crear superficie plateada para rascar
    const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    gradient.addColorStop(0, '#C0C0C0');
    gradient.addColorStop(0.5, '#E5E5E5');
    gradient.addColorStop(1, '#A8A8A8');
    
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Añadir textura plateada
    ctx.fillStyle = '#D3D3D3';
    for (let i = 0; i < 100; i++) {
      const x = Math.random() * canvas.width;
      const y = Math.random() * canvas.height;
      ctx.fillRect(x, y, 2, 2);
    }

    // Añadir texto "RASCA AQUÍ"
    ctx.fillStyle = '#666';
    ctx.font = 'bold 24px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('RASCA AQUÍ', canvas.width / 2, canvas.height / 2 - 20);
    ctx.font = '16px Arial';
    ctx.fillText('🎯', canvas.width / 2, canvas.height / 2 + 20);
  };

  const getEventPos = (e: React.MouseEvent | React.TouchEvent) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };

    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;

    if ('touches' in e) {
      return {
        x: (e.touches[0].clientX - rect.left) * scaleX,
        y: (e.touches[0].clientY - rect.top) * scaleY
      };
    } else {
      return {
        x: (e.clientX - rect.left) * scaleX,
        y: (e.clientY - rect.top) * scaleY
      };
    }
  };

  const scratch = (x: number, y: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Configurar el "borrador"
    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(x, y, 20, 0, 2 * Math.PI);
    ctx.fill();

    // Registrar píxeles rascados
    const pixelKey = `${Math.floor(x / 10)}-${Math.floor(y / 10)}`;
    setScratchedPixels(prev => new Set([...prev, pixelKey]));

    // Verificar si se ha rascado suficiente área
    checkScratchProgress();
  };

  const checkScratchProgress = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const pixels = imageData.data;
    let transparentPixels = 0;
    let totalPixels = 0;

    for (let i = 0; i < pixels.length; i += 4) {
      totalPixels++;
      if (pixels[i + 3] === 0) { // Alpha channel
        transparentPixels++;
      }
    }

    const scratchedPercentage = (transparentPixels / totalPixels) * 100;

    if (scratchedPercentage > 30 && !isRevealed) {
      revealPrize();
    }
  };

  const revealPrize = () => {
    setIsRevealed(true);
    const newResult: GameResult = {
      date: new Date().toISOString(),
      prize: currentPrize!
    };
    
    setGameResults(prev => [...prev, newResult]);
    setLastPlayDate(new Date().toISOString());

    // Limpiar completamente el canvas
    setTimeout(() => {
      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.clearRect(0, 0, canvas.width, canvas.height);
        }
      }
    }, 500);
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    if (!canPlay || isRevealed) return;
    setIsDrawing(true);
    setIsScratching(true);
    const pos = getEventPos(e);
    scratch(pos.x, pos.y);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDrawing || !canPlay || isRevealed) return;
    const pos = getEventPos(e);
    scratch(pos.x, pos.y);
  };

  const handleMouseUp = () => {
    setIsDrawing(false);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    e.preventDefault();
    if (!canPlay || isRevealed) return;
    setIsDrawing(true);
    setIsScratching(true);
    const pos = getEventPos(e);
    scratch(pos.x, pos.y);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    e.preventDefault();
    if (!isDrawing || !canPlay || isRevealed) return;
    const pos = getEventPos(e);
    scratch(pos.x, pos.y);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    e.preventDefault();
    setIsDrawing(false);
  };

  const resetGame = () => {
    setIsScratching(false);
    setIsRevealed(false);
    setCurrentPrize(null);
    setScratchedPixels(new Set());
    setIsDrawing(false);
  };

  const resetForDemo = () => {
    setGameResults([]);
    setLastPlayDate(null);
    resetGame();
  };

  const getPrizeIcon = (type: string) => {
    switch (type) {
      case 'topping': return '🍒';
      case 'candy': return '🍭';
      case 'discount': return '🎉';
      default: return '🎁';
    }
  };

  const getPrizeColor = (type: string) => {
    switch (type) {
      case 'topping': return 'from-red-400 to-pink-400';
      case 'candy': return 'from-purple-400 to-blue-400';
      case 'discount': return 'from-yellow-400 to-orange-400';
      default: return 'from-green-400 to-teal-400';
    }
  };

  return (
    <div className="min-h-screen py-20 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-7xl font-black mb-6 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            Rasca y Gana
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            ¡Un juego por día! Rasca tu ticket virtual con el mouse o tu dedo y gana increíbles premios para usar en nuestra tienda.
          </p>
          
          <div className="flex justify-center items-center gap-4 text-purple-600">
            <Calendar size={24} />
            <span className="font-medium">Una oportunidad diaria</span>
          </div>
        </motion.div>

        {/* Game Area */}
        <div className="bg-white rounded-3xl shadow-2xl p-8 mb-8">
          {!canPlay && todaysResult ? (
            // Already played today - show result
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="text-center"
            >
              <div className="mb-8">
                <h2 className="text-3xl font-bold text-gray-800 mb-4">
                  ¡Ya jugaste hoy!
                </h2>
                <p className="text-gray-600 mb-6">
                  Vuelve mañana para otra oportunidad de ganar.
                </p>
              </div>

              <div className={`bg-gradient-to-r ${getPrizeColor(todaysResult.prize.type)} text-white rounded-2xl p-8 mb-6`}>
                <div className="text-6xl mb-4">
                  {getPrizeIcon(todaysResult.prize.type)}
                </div>
                <h3 className="text-2xl font-bold mb-2">
                  Tu premio de hoy:
                </h3>
                <p className="text-xl">
                  {todaysResult.prize.text}
                </p>
              </div>

              <Link to="/contacto">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-8 py-4 rounded-full font-bold text-lg shadow-lg"
                >
                  ¡Mostrar esto en tienda! 📱
                </motion.button>
              </Link>
            </motion.div>
          ) : isRevealed && currentPrize ? (
            // Prize revealed
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="text-center"
            >
              <motion.div
                animate={{ rotate: [0, 5, -5, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="mb-8"
              >
                <Sparkles size={60} className="mx-auto text-yellow-500" />
              </motion.div>

              <h2 className="text-4xl font-black text-gray-800 mb-6">
                ¡Felicidades!
              </h2>

              <div className={`bg-gradient-to-r ${getPrizeColor(currentPrize.type)} text-white rounded-2xl p-8 mb-8`}>
                <div className="text-6xl mb-4">
                  {getPrizeIcon(currentPrize.type)}
                </div>
                <h3 className="text-2xl font-bold mb-2">
                  ¡Ganaste!
                </h3>
                <p className="text-xl">
                  {currentPrize.text}
                </p>
              </div>

              <Link to="/contacto">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-gradient-to-r from-green-500 to-teal-500 text-white px-8 py-4 rounded-full font-bold text-lg shadow-lg mb-4"
                >
                  ¡Reclamar en tienda! 🏪
                </motion.button>
              </Link>

              <p className="text-sm text-gray-500">
                Muestra esta pantalla en nuestra tienda para recibir tu premio
              </p>
            </motion.div>
          ) : (
            // Scratch card
            <div className="text-center">
              <h2 className="text-3xl font-bold text-gray-800 mb-8">
                {isScratching ? '¡Sigue rascando para revelar tu premio!' : '¡Tu ticket de hoy te espera!'}
              </h2>

              {/* Scratch Card */}
              <div className="relative w-80 h-80 mx-auto mb-8">
                <div className="absolute inset-0 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-3xl shadow-2xl flex items-center justify-center">
                  {/* Prize underneath */}
                  {currentPrize && (
                    <div className="text-center text-white">
                      <div className="text-6xl mb-4">
                        {getPrizeIcon(currentPrize.type)}
                      </div>
                      <p className="text-lg font-bold px-4">
                        {currentPrize.text}
                      </p>
                    </div>
                  )}
                </div>

                {/* Scratch Canvas */}
                <canvas
                  ref={canvasRef}
                  className="absolute inset-0 rounded-3xl cursor-pointer touch-none"
                  style={{ 
                    width: '100%', 
                    height: '100%',
                    cursor: canPlay && !isRevealed ? 'grab' : 'default'
                  }}
                  onMouseDown={handleMouseDown}
                  onMouseMove={handleMouseMove}
                  onMouseUp={handleMouseUp}
                  onMouseLeave={handleMouseUp}
                  onTouchStart={handleTouchStart}
                  onTouchMove={handleTouchMove}
                  onTouchEnd={handleTouchEnd}
                />
              </div>

              {/* Instructions */}
              {canPlay && !isScratching && (
                <div className="text-purple-600 font-medium mb-4">
                  💡 Usa tu mouse o dedo para rascar la superficie plateada
                </div>
              )}

              {isScratching && !isRevealed && (
                <div className="text-purple-600 font-medium">
                  ¡Sigue rascando! Necesitas descubrir más área...
                </div>
              )}
            </div>
          )}
        </div>

        {/* Game History */}
        {gameResults.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="bg-white/80 backdrop-blur-sm rounded-2xl p-6"
          >
            <h3 className="text-2xl font-bold text-gray-800 mb-4 text-center">
              Historial de Premios
            </h3>
            <div className="grid gap-4 max-h-60 overflow-y-auto">
              {gameResults.slice(-5).reverse().map((result, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between bg-white rounded-xl p-4 shadow"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">
                      {getPrizeIcon(result.prize.type)}
                    </span>
                    <div>
                      <p className="font-medium text-gray-800">
                        {result.prize.text}
                      </p>
                      <p className="text-sm text-gray-500">
                        {new Date(result.date).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Reset Button (Demo) */}
        <div className="text-center mt-8">
          <button
            onClick={resetForDemo}
            className="text-sm text-gray-400 hover:text-gray-600 underline"
          >
            Reiniciar juego (demo)
          </button>
        </div>
      </div>
    </div>
  );
};

export default ScratchGame;