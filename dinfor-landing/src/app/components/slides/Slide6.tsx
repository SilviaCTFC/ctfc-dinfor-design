import { motion } from 'motion/react';
import { Database, GitBranch, Cloud, FileText, User, Calendar, Shield, CheckCircle2 } from 'lucide-react';

export function Slide6() {
  const metadata = [
    { icon: GitBranch, text: 'versió del motor', color: 'text-blue-400' },
    { icon: Database, text: 'versió dels models', color: 'text-purple-400' },
    { icon: Cloud, text: 'escenari climàtic', color: 'text-cyan-400' },
    { icon: FileText, text: 'dataset utilitzat', color: 'text-green-400' },
    { icon: User, text: 'usuari i data', color: 'text-amber-400' },
  ];

  const guarantees = [
    { icon: CheckCircle2, text: 'reproduïbilitat', color: 'from-emerald-600 to-emerald-800' },
    { icon: CheckCircle2, text: 'comparabilitat', color: 'from-blue-600 to-blue-800' },
    { icon: CheckCircle2, text: 'auditoria científica', color: 'from-purple-600 to-purple-800' },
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
            <span className="text-emerald-300 text-sm font-semibold">SLIDE 6</span>
          </div>
          <h1 className="text-6xl font-bold mb-6 bg-gradient-to-r from-emerald-400 to-emerald-600 bg-clip-text text-transparent">
            Control científic i traçabilitat
          </h1>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Metadata Section */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-gradient-to-br from-slate-900/40 to-slate-800/20 backdrop-blur-sm border border-slate-700/30 rounded-2xl p-8"
          >
            <div className="flex items-center gap-3 mb-6">
              <Shield className="w-8 h-8 text-emerald-400" />
              <h2 className="text-2xl font-semibold text-emerald-300">
                Cada simulació guarda:
              </h2>
            </div>
            
            <div className="space-y-4">
              {metadata.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
                  className="flex items-center gap-4 bg-black/20 p-4 rounded-xl border border-white/5 hover:border-emerald-500/30 transition-all duration-300"
                >
                  <div className="p-2 bg-black/30 rounded-lg">
                    <item.icon className={`w-5 h-5 ${item.color}`} />
                  </div>
                  <span className="text-lg text-gray-300">{item.text}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Guarantees Section */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col justify-center"
          >
            <div className="mb-6">
              <h2 className="text-2xl font-semibold text-emerald-300 mb-2">
                Garantim:
              </h2>
            </div>
            
            <div className="space-y-4">
              {guarantees.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ 
                    duration: 0.5, 
                    delay: 0.6 + index * 0.15,
                    type: 'spring',
                    stiffness: 150
                  }}
                  whileHover={{ scale: 1.05 }}
                  className={`bg-gradient-to-r ${item.color} backdrop-blur-sm rounded-xl p-6 border border-white/10 hover:border-white/30 transition-all duration-300 shadow-lg hover:shadow-xl`}
                >
                  <div className="flex items-center gap-4">
                    <item.icon className="w-8 h-8 text-white" />
                    <span className="text-2xl font-semibold text-white">{item.text}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Bottom Highlight */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.2 }}
          className="relative"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-emerald-600/20 to-cyan-600/20 blur-3xl" />
          <div className="relative bg-gradient-to-r from-emerald-900/40 to-cyan-900/40 backdrop-blur-sm border border-emerald-700/30 rounded-2xl p-8 text-center">
            <div className="flex items-center justify-center gap-4">
              <Database className="w-8 h-8 text-emerald-400" />
              <p className="text-2xl font-semibold text-gray-200">
                Cada simulació és <span className="text-emerald-300">verificable</span> i <span className="text-cyan-300">auditable</span>
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
