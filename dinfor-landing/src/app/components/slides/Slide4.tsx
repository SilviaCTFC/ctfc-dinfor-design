import { motion } from 'motion/react';
import { Database, Cpu, Wrench, TrendingUp, Box } from 'lucide-react';

export function Slide4() {
  const flow = [
    { icon: Database, text: 'Estat actual del bosc', color: 'bg-blue-600' },
    { icon: Cpu, text: 'DinFor', color: 'bg-emerald-600', highlight: true },
    { icon: Wrench, text: 'Serveis ecosistèmics', color: 'bg-purple-600' },
    { icon: TrendingUp, text: 'Optimització', color: 'bg-amber-600' },
    { icon: Box, text: 'Planificació i 3D', color: 'bg-cyan-600' },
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
            <span className="text-emerald-300 text-sm font-semibold">SLIDE 4</span>
          </div>
          <h1 className="text-6xl font-bold mb-6 bg-gradient-to-r from-emerald-400 to-emerald-600 bg-clip-text text-transparent">
            On encaixa dins FORMES?
          </h1>
        </motion.div>

        {/* Flow Diagram */}
        <div className="mb-16">
          <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-0">
            {flow.map((item, index) => (
              <div key={index} className="flex items-center">
                <motion.div
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ 
                    duration: 0.5, 
                    delay: index * 0.2,
                    type: 'spring',
                    stiffness: 200
                  }}
                  whileHover={{ scale: item.highlight ? 1.15 : 1.05 }}
                  className={`relative ${
                    item.highlight 
                      ? 'ring-4 ring-emerald-400/50 shadow-2xl shadow-emerald-600/50' 
                      : ''
                  }`}
                  style={{ borderRadius: '1.5rem' }}
                >
                  <div 
                    className={`${item.color} ${
                      item.highlight ? 'p-8' : 'p-6'
                    } rounded-3xl border-2 border-white/20 backdrop-blur-sm transition-all duration-300`}
                  >
                    <div className="flex flex-col items-center gap-3 text-center">
                      <item.icon className={`${item.highlight ? 'w-12 h-12' : 'w-8 h-8'} text-white`} />
                      <p className={`${
                        item.highlight ? 'text-xl font-bold' : 'text-sm font-semibold'
                      } text-white max-w-[160px]`}>
                        {item.text}
                      </p>
                    </div>
                  </div>
                  {item.highlight && (
                    <motion.div
                      animate={{ 
                        scale: [1, 1.2, 1],
                        opacity: [0.5, 0, 0.5]
                      }}
                      transition={{ 
                        duration: 2,
                        repeat: Infinity,
                        ease: 'easeInOut'
                      }}
                      className="absolute inset-0 bg-emerald-400 rounded-3xl -z-10"
                    />
                  )}
                </motion.div>
                
                {index < flow.length - 1 && (
                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.5, delay: index * 0.2 + 0.3 }}
                    className="hidden md:block mx-4"
                  >
                    <svg width="40" height="20" viewBox="0 0 40 20" className="text-emerald-500">
                      <path
                        d="M0 10 L30 10 L25 5 M30 10 L25 15"
                        stroke="currentColor"
                        strokeWidth="2"
                        fill="none"
                      />
                    </svg>
                  </motion.div>
                )}
                
                {index < flow.length - 1 && (
                  <motion.div
                    initial={{ scaleY: 0 }}
                    animate={{ scaleY: 1 }}
                    transition={{ duration: 0.5, delay: index * 0.2 + 0.3 }}
                    className="md:hidden my-2"
                  >
                    <svg width="20" height="40" viewBox="0 0 20 40" className="text-emerald-500">
                      <path
                        d="M10 0 L10 30 L5 25 M10 30 L15 25"
                        stroke="currentColor"
                        strokeWidth="2"
                        fill="none"
                      />
                    </svg>
                  </motion.div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Summary Boxes */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 1.2 }}
            className="bg-red-900/20 backdrop-blur-sm border border-red-700/30 rounded-2xl p-8"
          >
            <p className="text-2xl text-red-300 font-semibold mb-2">
              Sense DinFor,
            </p>
            <p className="text-xl text-gray-300">
              FORMES és descriptiu.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 1.4 }}
            className="bg-emerald-900/20 backdrop-blur-sm border border-emerald-700/30 rounded-2xl p-8"
          >
            <p className="text-2xl text-emerald-300 font-semibold mb-2">
              Amb DinFor,
            </p>
            <p className="text-xl text-gray-300">
              FORMES és prospectiu.
            </p>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.6 }}
          className="mt-8 text-center"
        >
          <div className="inline-block bg-gradient-to-r from-emerald-900/30 to-emerald-800/20 backdrop-blur-sm border border-emerald-700/30 rounded-2xl px-8 py-4">
            <p className="text-2xl text-emerald-300 font-semibold">
              DinFor és el node central.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
