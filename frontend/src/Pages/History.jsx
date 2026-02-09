// import { useEffect, useState } from "react";
// import { fetchHistory } from "../services/api";
// import { motion } from "framer-motion";
// import { Calendar, TrendingUp } from "lucide-react";

// function History() {
//   const [history, setHistory] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const getHistory = async () => {
//       try {
//         const data = await fetchHistory();
//         setHistory(data);
//       } catch (error) {
//         console.error("Erreur lors de la récupération de l'historique:", error);
//       } finally {
//         setLoading(false);
//       }
//     };

//     getHistory();
//   }, []);

//   if (loading) {
//     return (
//       <div className="min-h-screen flex items-center justify-center">
//         <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-[#0f172a] py-12 px-4">
//       <div className="container mx-auto max-w-7xl">
//         <motion.div
//           initial={{ opacity: 0, y: -20 }}
//           animate={{ opacity: 1, y: 0 }}
//           className="text-center mb-12"
//         >
//           <h1 className="text-5xl font-extrabold bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent mb-4">
//             Historique des Diagnostics
//           </h1>
//           <p className="text-slate-400">
//             {history.length} analyse{history.length > 1 ? "s" : ""} effectuée{history.length > 1 ? "s" : ""}
//           </p>
//         </motion.div>

//         {history.length === 0 ? (
//           <motion.div
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             className="text-center py-20"
//           >
//             <p className="text-xl text-slate-400">
//               Aucune prédiction enregistrée pour le moment.
//             </p>
//           </motion.div>
//         ) : (
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//             {history.map((prediction, index) => (
//               <motion.div
//                 key={prediction.id}
//                 initial={{ opacity: 0, y: 20 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ delay: index * 0.1 }}
//                 className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl overflow-hidden shadow-xl hover:scale-105 transition-transform"
//               >
//                 {/* Image */}
//                 <div className="relative h-48 bg-slate-800">
//                   <img
//                     src={`http://localhost:8000${prediction.image_url}`}
//                     alt={prediction.class_name}
//                     className="w-full h-full object-cover"
//                     onError={(e) => {
//                       e.target.src = "https://via.placeholder.com/400x300?text=Image+non+disponible";
//                     }}
//                   />
//                   <div className="absolute top-3 right-3 px-3 py-1 bg-black/50 backdrop-blur-md rounded-full text-xs font-semibold text-white">
//                     {(prediction.confidence * 100).toFixed(1)}%
//                   </div>
//                 </div>

//                 {/* Content */}
//                 <div className="p-5">
//                   <h3 className="text-2xl font-bold text-white mb-2 capitalize">
//                     {prediction.class_name}
//                   </h3>

//                   {/* Confidence bar */}
//                   <div className="mb-4">
//                     <div className="flex justify-between text-xs text-slate-400 mb-1">
//                       <span>Confiance</span>
//                       <span>{(prediction.confidence * 100).toFixed(1)}%</span>
//                     </div>
//                     <div className="w-full h-1.5 bg-slate-700 rounded-full overflow-hidden">
//                       <div
//                         className="h-full bg-gradient-to-r from-blue-500 to-cyan-400"
//                         style={{ width: `${prediction.confidence * 100}%` }}
//                       />
//                     </div>
//                   </div>

//                   {/* Date */}
//                   <div className="flex items-center gap-2 text-sm text-slate-400">
//                     <Calendar className="w-4 h-4" />
//                     <span>
//                       {new Date(prediction.created_at).toLocaleDateString("fr-FR", {
//                         day: "numeric",
//                         month: "long",
//                         year: "numeric",
//                         hour: "2-digit",
//                         minute: "2-digit",
//                       })}
//                     </span>
//                   </div>
//                 </div>
//               </motion.div>
//             ))}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }

// export default History;


import { useEffect, useState } from "react";
import { fetchHistory } from "../services/api";
import { motion, AnimatePresence } from "framer-motion";
import { Trash2, Calendar, Eye } from "lucide-react";

function History() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getHistory = async () => {
      try {
        const data = await fetchHistory();
        setHistory(data);
      } catch (error) {
        console.error("Erreur:", error);
      } finally {
        setLoading(false);
      }
    };
    getHistory();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Voulez-vous vraiment supprimer cette analyse ?")) {
      return;
    }

    try {
      const response = await fetch(`http://localhost:8000/history/${id}`, {
        method: "DELETE",
      });

      if (response.ok) {
        setHistory(history.filter((item) => item.id !== id));
      } else {
        alert("Erreur lors de la suppression");
      }
    } catch (error) {
      console.error("Erreur:", error);
      alert("Erreur lors de la suppression");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mx-auto mb-4" />
          <p className="text-slate-600">Chargement de l'historique...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      
      {/* Subtle background */}
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none">
        <div className="absolute top-20 right-20 w-96 h-96 rounded-full border-[40px] border-blue-900"></div>
      </div>

      <div className="relative z-10 container mx-auto px-6 py-12 max-w-7xl">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12 text-center"
        >
          <h1 className="text-4xl md:text-5xl font-semibold text-slate-900 mb-3">
            Historique des Analyses
          </h1>
          <p className="text-slate-600">
            {history.length} analyse{history.length > 1 ? "s" : ""} enregistrée{history.length > 1 ? "s" : ""}
          </p>
        </motion.div>

        {history.length === 0 ? (
          <div className="max-w-2xl mx-auto">
            <div className="bg-white rounded-2xl border border-slate-200 p-16 text-center shadow-sm">
              <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Eye className="w-10 h-10 text-slate-400" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-2">
                Aucune analyse pour le moment
              </h3>
              <p className="text-slate-600">
                Vos analyses apparaîtront ici une fois que vous aurez téléchargé et analysé des images
              </p>
            </div>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
            <AnimatePresence>
              {history.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ delay: index * 0.05 }}
                  className="group bg-white rounded-2xl border border-slate-200 overflow-hidden hover:shadow-xl hover:border-blue-300 transition-all"
                >
                  {/* Image */}
                  <div className="relative aspect-video bg-slate-100 overflow-hidden">
                    <img
                      src={`http://localhost:8000${item.image_url}`}
                      alt={item.class_name}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.target.src = "https://via.placeholder.com/600x400?text=IMAGE";
                      }}
                    />
                    
                    {/* Confidence Badge */}
                    <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-sm px-3 py-1.5 rounded-full shadow-lg">
                      <span className="text-sm font-semibold text-blue-600">
                        {(item.confidence * 100).toFixed(0)}%
                      </span>
                    </div>

                    {/* Delete Button */}
                    <button
                      onClick={() => handleDelete(item.id)}
                      className="absolute top-3 left-3 w-10 h-10 bg-red-600 hover:bg-red-700 text-white rounded-full flex items-center justify-center transition-all opacity-0 group-hover:opacity-100 shadow-lg"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Content */}
                  <div className="p-6 space-y-4">
                    
                    {/* Diagnosis */}
                    <div>
                      <p className="text-xs font-medium text-slate-500 mb-1.5 uppercase tracking-wide">
                        Diagnostic
                      </p>
                      <h3 className="text-xl font-semibold text-slate-900">
                        {item.class_name}
                      </h3>
                    </div>

                    {/* Confidence Bar */}
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">
                          Confiance
                        </p>
                        <p className="text-lg font-semibold text-blue-600">
                          {(item.confidence * 100).toFixed(1)}%
                        </p>
                      </div>
                      
                      <div className="relative h-2 bg-slate-100 rounded-full overflow-hidden">
                        <div
                          className="absolute h-full bg-gradient-to-r from-blue-500 to-teal-500 rounded-full transition-all"
                          style={{ width: `${item.confidence * 100}%` }}
                        />
                      </div>
                    </div>

                    {/* Date */}
                    <div className="pt-4 border-t border-slate-100 flex items-center gap-2 text-sm text-slate-600">
                      <Calendar className="w-4 h-4" />
                      <span>
                        {new Date(item.created_at).toLocaleDateString("fr-FR", {
                          day: "numeric",
                          month: "long",
                          year: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </div>
  );
}

export default History;