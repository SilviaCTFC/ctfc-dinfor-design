import { motion } from 'motion/react';
import { Cpu, CloudRain, GitBranch, TrendingUp, Layers } from 'lucide-react';

export function Slide2() {
  const features = [
    { icon: CloudRain, text: 'escenaris climàtics', color: 'text-blue-400' },
    { icon: GitBranch, text: 'itineraris de gestió', color: 'text-purple-400' },
    { icon: TrendingUp, text: 'models de creixement i mortalitat', color: 'text-green-400' },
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
            <span className="text-emerald-300 text-sm font-semibold">SLIDE 2</span>
          </div>
          <h1 className="text-6xl font-bold mb-6 bg-gradient-to-r from-emerald-400 to-emerald-600 bg-clip-text text-transparent">
            Què és DinFor?
          </h1>
        </motion.div>

        <div className="space-y-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-gradient-to-br from-emerald-900/30 to-emerald-800/20 backdrop-blur-sm border border-emerald-700/30 rounded-2xl p-8"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="p-4 bg-emerald-600 rounded-2xl">
                <Cpu className="w-8 h-8 text-white" />
              </div>
              <div>
                <p className="text-2xl text-emerald-300 font-semibold">
                  DinFor és el motor de simulació forestal de FORMES.
                </p>
              </div>
            </div>

            <p className="text-xl text-gray-300 mb-6 leading-relaxed">
              Permet projectar l'evolució dels rodals en el temps sota:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.4 + index * 0.15 }}
                  className="bg-black/30 backdrop-blur-sm border border-emerald-700/30 rounded-xl p-6 hover:border-emerald-500/50 transition-all duration-300"
                >
                  <feature.icon className={`w-8 h-8 ${feature.color} mb-3`} />
                  <p className="text-gray-200">{feature.text}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            <div className="bg-gray-800/30 backdrop-blur-sm border border-gray-700/30 rounded-2xl p-6 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1 h-full bg-red-500" />
              <p className="text-xl text-gray-300 line-through opacity-60">
                No és un model puntual.
              </p>
            </div>
            <div className="bg-emerald-900/20 backdrop-blur-sm border border-emerald-700/30 rounded-2xl p-6 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1 h-full bg-emerald-500" />
              <div className="flex items-center gap-3">
                <Layers className="w-6 h-6 text-emerald-400" />
                <p className="text-xl text-emerald-300 font-semibold">
                  És una infraestructura de simulació versionada.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
