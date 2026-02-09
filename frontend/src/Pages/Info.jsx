// import { motion } from "framer-motion";
// import { Info as InfoIcon, Activity, Eye, Thermometer, ArrowUpRight } from "lucide-react";

// export default function Info() {
//   const diseases = [
//     { 
//       name: "Glaucome", 
//       desc: "Une maladie qui endommage le nerf optique de l'œil, souvent liée à une pression oculaire anormalement élevée. C'est l'une des principales causes de cécité.",
//       icon: <Eye className="text-blue-400" />,
//       color: "border-blue-500/50"
//     },
//     { 
//       name: "Cataracte", 
//       desc: "Opacification du cristallin (la lentille naturelle de l'œil). Elle entraîne une baisse progressive de la vue, une vision voilée et un éblouissement à la lumière.",
//       icon: <Activity className="text-indigo-400" />,
//       color: "border-indigo-500/50"
//     },
//     { 
//       name: "Rétinopathie Diabétique", 
//       desc: "Complication du diabète qui touche les petits vaisseaux sanguins de la rétine. Sans traitement, elle peut mener à une perte de vision sévère.",
//       icon: <Thermometer className="text-cyan-400" />,
//       color: "border-cyan-500/50"
//     },
//   ];

//   return (
//     <div className="min-h-screen bg-[#020617] text-slate-200 p-8">
//       <div className="max-w-5xl mx-auto">
        
//         {/* Header de la page */}
//         <header className="text-center mb-16">
//           <motion.div 
//             initial={{ opacity: 0, scale: 0.9 }}
//             animate={{ opacity: 1, scale: 1 }}
//             className="inline-flex p-3 bg-blue-500/10 rounded-2xl mb-4 border border-blue-500/20"
//           >
//             <InfoIcon className="text-blue-400 w-8 h-8" />
//           </motion.div>
//           <h1 className="text-4xl font-extrabold bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent mb-4">
//             Comprendre les Pathologies
//           </h1>
//           <p className="text-slate-400 max-w-2xl mx-auto">
//             Apprenez-en davantage sur les principales maladies oculaires détectées par notre système d'intelligence artificielle.
//           </p>
//         </header>

//         {/* Grille d'informations */}
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//           {diseases.map((d, idx) => (
//             <motion.div
//               key={idx}
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ delay: idx * 0.1 }}
//               whileHover={{ y: -5 }}
//               className={`relative group bg-white/5 border-l-4 ${d.color} p-8 rounded-2xl backdrop-blur-sm hover:bg-white/[0.08] transition-all`}
//             >
//               <div className="mb-4 p-3 bg-slate-900 w-fit rounded-xl border border-white/5 group-hover:border-white/20 transition-colors">
//                 {d.icon}
//               </div>
//               <h2 className="text-2xl font-bold text-white mb-3 flex items-center gap-2">
//                 {d.name}
//                 <ArrowUpRight className="w-4 h-4 text-slate-500 opacity-0 group-hover:opacity-100 transition-opacity" />
//               </h2>
//               <p className="text-slate-400 leading-relaxed text-sm">
//                 {d.desc}
//               </p>
              
//               {/* Décoration subtile en arrière-plan de carte */}
//               <div className="absolute top-0 right-0 p-4 opacity-[0.03] group-hover:opacity-[0.07] transition-opacity">
//                 <InfoIcon size={80} />
//               </div>
//             </motion.div>
//           ))}
//         </div>

//         {/* Section de rappel */}
//         <motion.div 
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           transition={{ delay: 0.5 }}
//           className="mt-16 p-6 bg-blue-600/10 border border-blue-500/20 rounded-2xl text-center"
//         >
//           <p className="text-sm text-blue-300 italic">
//             Note : Ces informations sont fournies à titre éducatif. Un diagnostic médical doit toujours être confirmé par un ophtalmologiste qualifié.
//           </p>
//         </motion.div>
//       </div>
//     </div>
//   );
// }



import { motion } from "framer-motion";
import { Eye, Activity, Droplet, AlertTriangle, Award, Clock } from "lucide-react";

export default function Info() {
  const diseases = [
    {
      name: "Cataracte",
      desc: "Opacification progressive du cristallin entraînant une baisse de la vision. Principale cause de cécité réversible dans le monde. Le traitement chirurgical permet une récupération visuelle dans la majorité des cas.",
      icon: Eye,
      color: "from-amber-50 to-amber-100",
      borderColor: "border-amber-200",
      iconBg: "bg-amber-100",
      iconColor: "text-amber-600",
    },
    {
      name: "Glaucome",
      desc: "Neuropathie optique progressive causée par une élévation de la pression intraoculaire. Conduit à une destruction irréversible du nerf optique si non traité. Le dépistage précoce est essentiel.",
      icon: Activity,
      color: "from-emerald-50 to-emerald-100",
      borderColor: "border-emerald-200",
      iconBg: "bg-emerald-100",
      iconColor: "text-emerald-600",
    },
    {
      name: "Rétinopathie Diabétique",
      desc: "Complication microvasculaire du diabète affectant la rétine. Les lésions des petits vaisseaux peuvent mener à une perte de vision sévère. Un contrôle glycémique strict réduit significativement les risques.",
      icon: Droplet,
      color: "from-rose-50 to-rose-100",
      borderColor: "border-rose-200",
      iconBg: "bg-rose-100",
      iconColor: "text-rose-600",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      
      {/* Subtle background */}
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none">
        <div className="absolute top-40 left-20 w-96 h-96 rounded-full border-[50px] border-blue-900"></div>
        <div className="absolute bottom-20 right-20 w-80 h-80 rounded-full border-[40px] border-teal-900"></div>
      </div>

      <div className="relative z-10 container mx-auto px-6 py-12 max-w-6xl">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-16 text-center"
        >
          <h1 className="text-4xl md:text-5xl font-semibold text-slate-900 mb-4">
            Pathologies Oculaires
          </h1>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            Informations médicales sur les principales maladies rétiniennes 
            détectées par notre système d'intelligence artificielle
          </p>
        </motion.div>

        {/* Diseases Grid */}
        <div className="space-y-6 mb-16">
          {diseases.map((disease, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className={`bg-gradient-to-br ${disease.color} border ${disease.borderColor} rounded-2xl p-8 hover:shadow-lg transition-all`}
            >
              <div className="flex items-start gap-6">
                {/* Icon */}
                <div className={`${disease.iconBg} w-16 h-16 rounded-xl flex items-center justify-center flex-shrink-0`}>
                  <disease.icon className={`w-8 h-8 ${disease.iconColor}`} />
                </div>

                {/* Content */}
                <div className="flex-1">
                  <h2 className="text-2xl font-semibold text-slate-900 mb-3">
                    {disease.name}
                  </h2>
                  <p className="text-slate-700 leading-relaxed">
                    {disease.desc}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Methodology Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white rounded-2xl border border-slate-200 p-8 mb-8 shadow-sm"
        >
          <div className="flex items-start gap-6">
            <div className="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
              <Award className="w-7 h-7 text-blue-600" />
            </div>
            <div>
              <h3 className="text-2xl font-semibold text-slate-900 mb-4">
                Méthodologie de Diagnostic
              </h3>
              <div className="space-y-3 text-slate-700 leading-relaxed">
                <p>
                  Notre système utilise un réseau de neurones convolutionnel (CNN) de dernière génération, 
                  entraîné sur plus de <span className="font-semibold text-slate-900">10 000 images rétiniennes</span> annotées 
                  par des ophtalmologistes certifiés.
                </p>
                <p>
                  L'architecture du modèle permet une analyse en temps réel avec 
                  une <span className="font-semibold text-slate-900">précision de 98%</span> sur notre ensemble de validation, 
                  comparable aux performances d'experts humains.
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Medical Warning */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-blue-50 border border-blue-200 rounded-2xl p-8 mb-12"
        >
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
              <AlertTriangle className="w-6 h-6 text-white" />
            </div>
            <div>
              <h4 className="font-semibold text-slate-900 mb-2 text-lg">
                Avertissement Médical Important
              </h4>
              <p className="text-slate-700 leading-relaxed">
                Ce système est un <span className="font-semibold">outil d'aide au diagnostic</span> et ne remplace en aucun cas 
                l'expertise d'un professionnel de santé qualifié. Tout résultat doit être validé 
                par un ophtalmologiste. En cas de symptômes ou de doute, consultez immédiatement 
                un médecin.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Statistics Section */}
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { icon: Eye, label: "Images Analysées", value: "10 000+", color: "blue" },
            { icon: Award, label: "Précision Moyenne", value: "98%", color: "teal" },
            { icon: Clock, label: "Temps Moyen", value: "< 2 sec", color: "indigo" },
          ].map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 + i * 0.1 }}
              className="bg-white border border-slate-200 rounded-2xl p-8 text-center hover:shadow-lg transition-shadow"
            >
              <div className={`w-14 h-14 bg-${stat.color}-100 rounded-full mx-auto mb-4 flex items-center justify-center`}>
                <stat.icon className={`w-7 h-7 text-${stat.color}-600`} />
              </div>
              <div className="text-3xl font-semibold text-slate-900 mb-2">
                {stat.value}
              </div>
              <div className="text-sm text-slate-600">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}