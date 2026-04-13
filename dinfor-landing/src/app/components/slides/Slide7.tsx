import { motion } from 'motion/react';
import { CheckCircle2, Shield, Zap } from 'lucide-react';

export function Slide7() {
  const features = [
    'Simulació per rodal',
    'Escenaris climàtics',
    'Itineraris predefinits',
    'Resultats gràfics',
    'Connexió amb SE',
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
            <span className="text-emerald-300 text-sm font-semibold">SLIDE 7</span>
          </div>
          <h1 className="text-6xl font-bold mb-6 bg-gradient-to-r from-emerald-400 to-emerald-600 bg-clip-text text-transparent">
            MVP (fase 1)
          </h1>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Features List */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-gradient-to-br from-emerald-900/30 to-emerald-800/20 backdrop-blur-sm border border-emerald-700/30 rounded-2xl p-8"
          >
            <h2 className="text-3xl font-semibold text-emerald-300 mb-6">Inclou:</h2>
            
            <div className="space-y-4">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
                  className="flex items-center gap-4 bg-black/20 p-4 rounded-xl border border-emerald-700/20 hover:border-emerald-500/50 transition-all duration-300"
                >
                  <CheckCircle2 className="w-6 h-6 text-emerald-400 flex-shrink-0" />
                  <span className="text-xl text-gray-200">{feature}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Objective */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col gap-6"
          >
            <div className="bg-gradient-to-br from-blue-900/30 to-blue-800/20 backdrop-blur-sm border border-blue-700/30 rounded-2xl p-8">
              <h2 className="text-3xl font-semibold text-blue-300 mb-4">Objectiu:</h2>
              <p className="text-2xl text-gray-200 leading-relaxed">
                Motor estable, funcional i utilitzable.
              </p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="grid grid-cols-2 gap-4"
            >
              <div className="bg-gradient-to-br from-emerald-600 to-emerald-800 backdrop-blur-sm rounded-xl p-6 border border-white/10">
                <div className="flex flex-col items-center text-center">
                  <Shield className="w-10 h-10 text-white mb-3" />
                  <p className="text-lg font-semibold text-white">Risc controlat</p>
                </div>
              </div>
              <div className="bg-gradient-to-br from-cyan-600 to-cyan-800 backdrop-blur-sm rounded-xl p-6 border border-white/10">
                <div className="flex flex-col items-center text-center">
                  <Zap className="w-10 h-10 text-white mb-3" />
                  <p className="text-lg font-semibold text-white">Creixement modular</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Bottom Highlight */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 1.0 }}
          className="relative"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-emerald-600/20 to-blue-600/20 blur-3xl" />
          <div className="relative bg-gradient-to-r from-emerald-900/40 to-blue-900/40 backdrop-blur-sm border border-emerald-700/30 rounded-2xl p-8 text-center">
            <p className="text-2xl font-semibold text-gray-200">
              Primera versió <span className="text-emerald-300">funcional</span> amb les característiques <span className="text-blue-300">essencials</span>
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
