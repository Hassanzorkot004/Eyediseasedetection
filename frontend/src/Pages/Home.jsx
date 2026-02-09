// import { Link } from "react-router-dom";
// import { motion } from "framer-motion"; // npm install framer-motion
// import { ScanSearch, Zap, ShieldCheck, ArrowRight } from "lucide-react"; // npm install lucide-react

// export default function Home() {
//   return (
//     <div className="min-h-screen bg-[#020617] text-slate-200 overflow-hidden relative">
      
//       {/* Éléments de design en arrière-plan (Blobs lumineux) */}
//       <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-blue-600/10 blur-[120px] rounded-full" />
//       <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-indigo-600/10 blur-[120px] rounded-full" />

//       <div className="relative z-10 max-w-6xl mx-auto px-6 py-20 flex flex-col items-center justify-center min-h-screen">
        
//         {/* Badge d'actualité */}
//         <motion.div 
//           initial={{ opacity: 0, y: -20 }}
//           animate={{ opacity: 1, y: 0 }}
//           className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-medium mb-8"
//         >
//           <span className="relative flex h-2 w-2">
//             <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
//             <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
//           </span>
//           IA Médicale de pointe v2.0
//         </motion.div>

//         {/* Titre Principal */}
//         <motion.h1 
//           initial={{ opacity: 0, scale: 0.95 }}
//           animate={{ opacity: 1, scale: 1 }}
//           transition={{ duration: 0.5 }}
//           className="text-5xl md:text-7xl font-extrabold text-center mb-6 tracking-tight"
//         >
//           Détectez les pathologies <br />
//           <span className="bg-gradient-to-r from-blue-400 via-indigo-400 to-cyan-400 bg-clip-text text-transparent">
//             oculaires en un clic.
//           </span>
//         </motion.h1>

//         <motion.p 
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           transition={{ delay: 0.2 }}
//           className="text-lg md:text-xl text-slate-400 text-center max-w-2xl mb-10 leading-relaxed"
//         >
//           Utilisez la puissance du Deep Learning pour analyser vos scans rétiniens. 
//           Un diagnostic instantané, précis et sécurisé au service de votre santé.
//         </motion.p>

//         {/* Boutons d'action */}
//         <motion.div 
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ delay: 0.3 }}
//           className="flex flex-col sm:flex-row gap-4 mb-20"
//         >
//           <Link
//             to="/predict"
//             className="group flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 px-8 rounded-2xl shadow-[0_0_20px_rgba(37,99,235,0.3)] transition-all transform hover:scale-105"
//           >
//             Démarrer l'analyse
//             <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
//           </Link>
//           <button className="px-8 py-4 rounded-2xl border border-slate-700 font-bold hover:bg-slate-800 transition-colors">
//             En savoir plus
//           </button>
//         </motion.div>

//         {/* Grille de Features */}
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full mt-10">
//           <FeatureCard 
//             icon={<Zap className="text-yellow-400" />}
//             title="Instantané"
//             desc="Résultats obtenus en moins de 2 secondes grâce à nos serveurs optimisés."
//           />
//           <FeatureCard 
//             icon={<ScanSearch className="text-blue-400" />}
//             title="Précision 98%"
//             desc="Entraîné sur des milliers d'images cliniques pour une fiabilité maximale."
//           />
//           <FeatureCard 
//             icon={<ShieldCheck className="text-emerald-400" />}
//             title="Confidentialité"
//             desc="Vos données sont cryptées et ne sont jamais stockées sans votre accord."
//           />
//         </div>

//       </div>
//     </div>
//   );
// }

// // Composant pour les cartes de caractéristiques
// function FeatureCard({ icon, title, desc }) {
//   return (
//     <motion.div 
//       whileHover={{ y: -5 }}
//       className="p-6 bg-white/5 border border-white/10 rounded-3xl backdrop-blur-sm"
//     >
//       <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center mb-4 border border-white/10">
//         {icon}
//       </div>
//       <h3 className="text-xl font-bold mb-2 text-white">{title}</h3>
//       <p className="text-slate-400 text-sm leading-relaxed">{desc}</p>
//     </motion.div>
//   );
// }



import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Eye, Activity, Shield } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        
        {/* Subtle retinal pattern background */}
        <div className="absolute inset-0 opacity-[0.03]">
          <div className="absolute top-20 right-20 w-96 h-96 rounded-full border-[40px] border-blue-900"></div>
          <div className="absolute top-40 right-40 w-64 h-64 rounded-full border-[30px] border-blue-900"></div>
          <div className="absolute bottom-20 left-20 w-80 h-80 rounded-full border-[35px] border-teal-900"></div>
        </div>

        <div className="container mx-auto px-6 py-24 lg:py-32 relative z-10">
          <div className="max-w-5xl mx-auto">
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center"
            >
              {/* Medical badge */}
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 border border-blue-200 rounded-full mb-8">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <span className="text-sm font-medium text-blue-900">Diagnostic Assisté par IA</span>
              </div>

              <h1 className="text-5xl md:text-6xl lg:text-7xl font-light text-slate-900 mb-6 leading-tight">
                Détection Précoce des
                <span className="block font-semibold text-blue-600 mt-2">Pathologies Rétiniennes</span>
              </h1>

              <p className="text-lg md:text-xl text-slate-600 mb-12 max-w-3xl mx-auto leading-relaxed">
                Analyse intelligente d'images du fond d'œil pour l'identification 
                rapide et précise des anomalies oculaires
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  to="/predict"
                  className="inline-flex items-center justify-center gap-3 bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-medium text-lg transition-all shadow-lg shadow-blue-600/30 hover:shadow-xl hover:shadow-blue-600/40"
                >
                  Analyser une image
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <Link
                  to="/info"
                  className="inline-flex items-center justify-center gap-3 bg-white hover:bg-slate-50 text-slate-700 px-8 py-4 rounded-lg font-medium text-lg transition-all border border-slate-200"
                >
                  En savoir plus
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Clinical Stats Section */}
      <div className="border-y border-slate-200 bg-white">
        <div className="container mx-auto px-6 py-16">
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            
            {[
              { 
                icon: Activity, 
                number: "< 2", 
                unit: "secondes",
                label: "Temps d'analyse moyen" 
              },
              { 
                icon: Eye, 
                number: "98", 
                unit: "%",
                label: "Précision diagnostique" 
              },
              { 
                icon: Shield, 
                number: "100", 
                unit: "%",
                label: "Données sécurisées" 
              },
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="text-center p-6 rounded-xl bg-gradient-to-br from-slate-50 to-white border border-slate-100"
              >
                <div className="w-14 h-14 bg-blue-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <stat.icon className="w-7 h-7 text-blue-600" />
                </div>
                <div className="flex items-baseline justify-center gap-1 mb-2">
                  <div className="text-4xl font-semibold text-slate-900">
                    {stat.number}
                  </div>
                  <div className="text-2xl font-medium text-blue-600">
                    {stat.unit}
                  </div>
                </div>
                <div className="text-sm text-slate-600">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Pathologies Section */}
      <div className="container mx-auto px-6 py-20">
        <div className="max-w-5xl mx-auto">
          
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-semibold text-slate-900 mb-3">
              Pathologies Détectées
            </h2>
            <p className="text-slate-600">
              Notre système identifie les principales affections rétiniennes
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            {[
              { name: "Cataracte", color: "from-amber-50 to-amber-100/50", border: "border-amber-200", icon: "🔸" },
              { name: "Glaucome", color: "from-emerald-50 to-emerald-100/50", border: "border-emerald-200", icon: "🔹" },
              { name: "Rétinopathie Diabétique", color: "from-rose-50 to-rose-100/50", border: "border-rose-200", icon: "🔺" },
              { name: "Rétine Normale", color: "from-blue-50 to-blue-100/50", border: "border-blue-200", icon: "✓" },
            ].map((disease, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + i * 0.1 }}
                className={`group bg-gradient-to-br ${disease.color} border ${disease.border} p-6 rounded-xl hover:shadow-lg transition-all cursor-pointer`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{disease.icon}</span>
                  <span className="text-lg font-medium text-slate-800">
                    {disease.name}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Clinical Notice */}
      <div className="container mx-auto px-6 pb-20">
        <div className="max-w-4xl mx-auto">
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-8">
            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 mb-2">
                  Important : Avis Médical Requis
                </h3>
                <p className="text-slate-700 leading-relaxed">
                  Ce système est un outil d'aide au diagnostic et ne remplace pas l'expertise 
                  d'un ophtalmologiste. Consultez toujours un professionnel de santé pour 
                  toute question concernant votre vision.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}