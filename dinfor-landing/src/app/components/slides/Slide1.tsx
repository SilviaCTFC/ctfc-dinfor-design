import { motion } from 'motion/react';
import { TrendingUp, Cloud, Settings, Calendar } from 'lucide-react';

export function Slide1() {
  const items = [
    { icon: Cloud, text: 'canvi climàtic', delay: 0.2 },
    { icon: Settings, text: 'diferents polítiques de gestió', delay: 0.4 },
    { icon: Calendar, text: 'escenaris a llarg termini', delay: 0.6 },
  ];

  return (
    <div className="h-full flex items-center justify-center p-12">
      <div className="max-w-5xl w-full">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <div className="inline-flex items-center gap-2 bg-emerald-600/20 px-4 py-2 rounded-full mb-6 border border-emerald-600/30">
            <div className="w-3 h-3 bg-emerald-400 rounded-full animate-pulse" />
            <span className="text-emerald-300 text-sm font-semibold">SLIDE 1</span>
          </div>
          <h1 className="text-6xl font-bold mb-6 bg-gradient-to-r from-emerald-400 to-emerald-600 bg-clip-text text-transparent">
            FORMES necessita passar del present al futur
          </h1>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-emerald-900/20 backdrop-blur-sm border border-emerald-700/30 rounded-2xl p-8"
          >
            <div className="flex items-start gap-4 mb-4">
              <div className="p-3 bg-emerald-600/30 rounded-xl">
                <TrendingUp className="w-6 h-6 text-emerald-400" />
              </div>
              <h2 className="text-2xl font-semibold text-emerald-300">Avui</h2>
            </div>
            <p className="text-lg text-gray-300 leading-relaxed">
              podem descriure l'estat actual del bosc.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="bg-red-900/20 backdrop-blur-sm border border-red-700/30 rounded-2xl p-8"
          >
            <h2 className="text-2xl font-semibold text-red-300 mb-4">Però no podem projectar-lo amb rigor sota:</h2>
            <div className="space-y-4">
              {items.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: item.delay }}
                  className="flex items-center gap-3 text-gray-300"
                >
                  <item.icon className="w-5 h-5 text-red-400" />
                  <span className="text-lg">{item.text}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-8 text-center"
        >
          <div className="inline-block bg-amber-900/20 backdrop-blur-sm border border-amber-700/30 rounded-2xl px-8 py-4">
            <p className="text-2xl text-amber-300 font-semibold">
              Aquesta és la peça que falta.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
