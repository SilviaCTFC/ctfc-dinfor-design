import { motion } from 'motion/react';
import { Award, Building2, Globe2, Zap, TrendingUp } from 'lucide-react';

export function Slide5() {
  const values = [
    { 
      icon: Building2, 
      title: 'Plataforma de suport a decisió',
      description: 'Eina pràctica per a la gestió forestal',
      color: 'from-blue-600 to-blue-800'
    },
    { 
      icon: Award, 
      title: 'Infraestructura científica reproduïble',
      description: 'Metodologia validada i transparent',
      color: 'from-purple-600 to-purple-800'
    },
    { 
      icon: Globe2, 
      title: 'Base per projectes europeus',
      description: 'Preparats per a col·laboracions internacionals',
      color: 'from-cyan-600 to-cyan-800'
    },
    { 
      icon: Zap, 
      title: 'Motor de digitalització forestal',
      description: 'Impulsant la transformació digital',
      color: 'from-amber-600 to-amber-800'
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
            <span className="text-emerald-300 text-sm font-semibold">SLIDE 5</span>
          </div>
          <h1 className="text-6xl font-bold mb-6 bg-gradient-to-r from-emerald-400 to-emerald-600 bg-clip-text text-transparent">
            Valor estratègic per CTFC
          </h1>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-2xl text-gray-300 mb-12"
        >
          DinFor permet que FORMES sigui:
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {values.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30, rotateY: -15 }}
              animate={{ opacity: 1, y: 0, rotateY: 0 }}
              transition={{ 
                duration: 0.6, 
                delay: 0.3 + index * 0.15,
                type: 'spring',
                stiffness: 100
              }}
              whileHover={{ scale: 1.03, rotateY: 2 }}
              className={`bg-gradient-to-br ${item.color} backdrop-blur-sm rounded-2xl p-8 border border-white/10 hover:border-white/30 transition-all duration-300 shadow-xl hover:shadow-2xl`}
              style={{ transformStyle: 'preserve-3d' }}
            >
              <div className="flex items-start gap-4 mb-4">
                <div className="p-3 bg-white/10 rounded-xl backdrop-blur-sm">
                  <item.icon className="w-8 h-8 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-white mb-2 leading-tight">
                    {item.title}
                  </h3>
                  <p className="text-white/80 text-base leading-relaxed">
                    {item.description}
                  </p>
                </div>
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
          <div className="absolute inset-0 bg-gradient-to-r from-emerald-600/30 to-amber-600/30 blur-3xl" />
          <div className="relative bg-gradient-to-r from-emerald-900/40 to-amber-900/40 backdrop-blur-sm border border-emerald-700/30 rounded-2xl p-10 text-center">
            <div className="flex items-center justify-center gap-3 mb-4">
              <TrendingUp className="w-10 h-10 text-emerald-400" />
            </div>
            <p className="text-3xl font-bold bg-gradient-to-r from-emerald-300 to-amber-300 bg-clip-text text-transparent">
              Ens posiciona com a referent en simulació prospectiva.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
