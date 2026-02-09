import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Home, AlertTriangle, Search } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#020617] flex items-center justify-center p-6 overflow-hidden relative">
      
      {/* Effet de lumière diffuse en arrière-plan */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/10 blur-[150px] rounded-full pointer-events-none" />

      <div className="relative z-10 text-center max-w-md">
        {/* Illustration Iconographique */}
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="relative inline-block mb-8"
        >
          <div className="absolute inset-0 bg-blue-500 blur-2xl opacity-20 animate-pulse" />
          <div className="relative bg-white/5 border border-white/10 p-8 rounded-[2.5rem] backdrop-blur-xl">
            <Search className="w-20 h-20 text-blue-400 opacity-20 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
            <h1 className="text-8xl font-black tracking-tighter bg-gradient-to-b from-white to-slate-500 bg-clip-text text-transparent italic">
              404
            </h1>
          </div>
          
          <motion.div 
            animate={{ y: [0, -10, 0] }} 
            transition={{ repeat: Infinity, duration: 3 }}
            className="absolute -top-4 -right-4 bg-red-500/20 border border-red-500/50 p-2 rounded-xl backdrop-blur-md"
          >
            <AlertTriangle className="w-6 h-6 text-red-500" />
          </motion.div>
        </motion.div>

        {/* Texte */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h2 className="text-2xl font-bold text-white mb-3">Diagnostic : Page Introuvable</h2>
          <p className="text-slate-400 mb-10 leading-relaxed">
            Même notre IA n'a pas pu détecter cette page. Il semble qu'elle ait été déplacée ou qu'elle n'ait jamais existé.
          </p>
        </motion.div>

        {/* Bouton de retour */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Link
            to="/"
            className="inline-flex items-center gap-3 bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 px-8 rounded-2xl shadow-[0_0_30px_rgba(37,99,235,0.2)] transition-all transform hover:scale-105 active:scale-95"
          >
            <Home className="w-5 h-5" />
            Retourner à l'accueil
          </Link>
        </motion.div>
      </div>

      {/* Décoration subtile sur les côtés */}
      <div className="absolute bottom-10 left-10 text-[100px] font-bold text-white/[0.02] select-none uppercase">Error</div>
      <div className="absolute top-10 right-10 text-[100px] font-bold text-white/[0.02] select-none uppercase">Lost</div>
    </div>
  );
}