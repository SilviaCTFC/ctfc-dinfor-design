import { motion } from 'motion/react';
import { GitCompare, Leaf, CloudRain, Lightbulb, Eye, Camera } from 'lucide-react';

export function Slide3() {
  const capabilities = [
    { 
      icon: GitCompare, 
      title: 'Comparar alternatives de gestió', 
      subtitle: 'a 20–50 anys',
      color: 'from-blue-600 to-blue-800'
    },
    { 
      icon: Leaf, 
      title: 'Estimar impacte', 
      subtitle: 'en carboni i biomassa',
      color: 'from-green-600 to-green-800'
    },
    { 
      icon: CloudRain, 
      title: 'Simular efectes', 
      subtitle: 'del canvi climàtic',
      color: 'from-cyan-600 to-cyan-800'
    },
    { 
      icon: Lightbulb, 
      title: 'Generar alternatives', 
      subtitle: 'per optimització',
      color: 'from-amber-600 to-amber-800'
    },
    { 
      icon: Eye, 
      title: 'Visualitzar l\'evolució futura', 
      subtitle: 'del paisatge',
      color: 'from-purple-600 to-purple-800'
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
            <span className="text-emerald-300 text-sm font-semibold">SLIDE 3</span>
          </div>
          <h1 className="text-6xl font-bold mb-6 bg-gradient-to-r from-emerald-400 to-emerald-600 bg-clip-text text-transparent">
            Què ens permet fer?
          </h1>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-2xl text-gray-300 mb-8"
        >
          Amb DinFor podem:
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {capabilities.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ 
                duration: 0.5, 
                delay: 0.3 + index * 0.1,
                type: 'spring',
                stiffness: 100
              }}
              whileHover={{ scale: 1.05, y: -5 }}
              className={`bg-gradient-to-br ${item.color} backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-white/30 transition-all duration-300 shadow-xl hover:shadow-2xl`}
            >
              <div className="flex flex-col items-start h-full">
                <div className="p-3 bg-white/10 rounded-xl mb-4 backdrop-blur-sm">
                  <item.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-2 leading-tight">
                  {item.title}
                </h3>
                <p className="text-white/80 text-sm">
                  {item.subtitle}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.9 }}
          className="relative"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-emerald-600/20 to-cyan-600/20 blur-3xl" />
          <div className="relative bg-gradient-to-r from-emerald-900/40 to-cyan-900/40 backdrop-blur-sm border border-emerald-700/30 rounded-2xl p-8 text-center">
            <div className="flex items-center justify-center gap-4 mb-3">
              <Camera className="w-8 h-8 text-red-400" />
              <span className="text-3xl text-gray-300">→</span>
              <Eye className="w-8 h-8 text-emerald-400" />
            </div>
            <p className="text-3xl font-bold bg-gradient-to-r from-emerald-300 to-cyan-300 bg-clip-text text-transparent">
              Passar de fotografia a prospectiva.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
