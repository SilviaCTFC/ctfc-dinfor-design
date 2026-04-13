import { motion } from 'motion/react';
import { Rocket, Wand2, Box, Globe } from 'lucide-react';

export function Slide8() {
  const phases = [
    { 
      number: '1',
      icon: Rocket, 
      title: 'Motor + Wizard',
      description: 'Base funcional i interfície intuïtiva',
      color: 'from-emerald-600 to-emerald-800',
      borderColor: 'border-emerald-500',
    },
    { 
      number: '2',
      icon: Wand2, 
      title: 'Mode expert + versions avançades',
      description: 'Funcionalitats professionals i configuració avançada',
      color: 'from-blue-600 to-blue-800',
      borderColor: 'border-blue-500',
    },
    { 
      number: '3',
      icon: Box, 
      title: 'Integració 3D',
      description: 'Visualització tridimensional del paisatge',
      color: 'from-purple-600 to-purple-800',
      borderColor: 'border-purple-500',
    },
    { 
      number: '4',
      icon: Globe, 
      title: 'Digital Twin Forestal',
      description: 'Rèplica digital completa i dinàmica',
      color: 'from-amber-600 to-amber-800',
      borderColor: 'border-amber-500',
    },
  ];

  return (
    <div className="h-full flex items-center justify-center p-12">
      <div className="max-w-6xl w-full">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <div className="inline-flex items-center gap-2 bg-emerald-600/20 px-4 py-2 rounded-full mb-6 border border-emerald-600/30">
            <div className="w-3 h-3 bg-emerald-400 rounded-full animate-pulse" />
            <span className="text-emerald-300 text-sm font-semibold">SLIDE 8</span>
          </div>
          <h1 className="text-6xl font-bold mb-6 bg-gradient-to-r from-emerald-400 to-emerald-600 bg-clip-text text-transparent">
            Roadmap
          </h1>
        </motion.div>

        {/* Phases */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {phases.map((phase, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ 
                duration: 0.6, 
                delay: 0.2 + index * 0.15,
                type: 'spring',
                stiffness: 100
              }}
              whileHover={{ scale: 1.03, y: -5 }}
              className="relative group"
            >
              {/* Phase Number Badge */}
              <div className={`absolute -top-4 -left-4 w-12 h-12 bg-gradient-to-br ${phase.color} rounded-full flex items-center justify-center border-4 border-black z-10 shadow-xl`}>
                <span className="text-white font-bold text-xl">{phase.number}</span>
              </div>

              {/* Card */}
              <div className={`bg-gradient-to-br ${phase.color} backdrop-blur-sm rounded-2xl p-8 pt-10 border-2 ${phase.borderColor}/30 group-hover:${phase.borderColor} transition-all duration-300 shadow-xl hover:shadow-2xl h-full`}>
                <div className="flex items-start gap-4 mb-4">
                  <div className="p-3 bg-white/10 rounded-xl backdrop-blur-sm">
                    <phase.icon className="w-8 h-8 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-white mb-2 leading-tight">
                      Fase {phase.number} → {phase.title}
                    </h3>
                    <p className="text-white/90 text-base leading-relaxed">
                      {phase.description}
                    </p>
                  </div>
                </div>
              </div>

              {/* Arrow connector (except for last item) */}
              {index < phases.length - 1 && index % 2 === 0 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5, delay: 0.4 + index * 0.15 }}
                  className="hidden md:block absolute -right-3 top-1/2 transform -translate-y-1/2 z-0"
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" className="text-emerald-500">
                    <path
                      d="M5 12 L15 12 L10 7 M15 12 L10 17"
                      stroke="currentColor"
                      strokeWidth="2"
                      fill="none"
                    />
                  </svg>
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Bottom Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.9 }}
          className="relative"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-emerald-600/30 to-amber-600/30 blur-3xl" />
          <div className="relative bg-gradient-to-r from-emerald-900/40 to-amber-900/40 backdrop-blur-sm border border-emerald-700/30 rounded-2xl p-8 text-center">
            <p className="text-3xl font-bold bg-gradient-to-r from-emerald-300 to-amber-300 bg-clip-text text-transparent">
              Construcció progressiva, escalable i sostenible.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
