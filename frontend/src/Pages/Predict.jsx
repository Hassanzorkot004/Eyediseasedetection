import { useState } from "react";
import { predictImage } from "../services/api.js";
import { motion, AnimatePresence } from "framer-motion";
import { Upload, X, ArrowRight, AlertCircle } from "lucide-react";

function Predict() {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
      setResult(null);
      setError(null);
      const reader = new FileReader();
      reader.onloadend = () => setPreview(reader.result);
      reader.readAsDataURL(selectedFile);
    }
  };

  const handleUpload = async () => {
    if (!file) return;
    setLoading(true);
    setError(null);
    try {
      const res = await predictImage(file);
      if (res.error) {
        setError(res.message || "Une erreur s'est produite");
      } else {
        setResult(res);
      }
    } catch (error) {
      console.error(error);
      setError("Impossible de se connecter au serveur");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      
      {/* Subtle medical background pattern */}
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none">
        <div className="absolute top-40 right-40 w-96 h-96 rounded-full border-[50px] border-blue-900"></div>
        <div className="absolute bottom-20 left-20 w-80 h-80 rounded-full border-[40px] border-teal-900"></div>
      </div>

      <div className="relative z-10 container mx-auto px-6 py-12 max-w-7xl">
        
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12 text-center"
        >
          <h1 className="text-4xl md:text-5xl font-semibold text-slate-900 mb-3">
            Analyse d'Image Rétinienne
          </h1>
          <p className="text-slate-600">
            Téléchargez une image du fond d'œil pour obtenir un diagnostic assisté par IA
          </p>
        </motion.div>

        {/* Main Layout */}
        <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          
          {/* Upload Section */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
          >
            {!preview ? (
              <label className="cursor-pointer block group">
                <div className="relative aspect-square bg-white rounded-2xl border-2 border-dashed border-slate-300 hover:border-blue-400 transition-all overflow-hidden shadow-sm hover:shadow-md">
                  
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 to-teal-50/50 opacity-0 group-hover:opacity-100 transition-opacity"></div>

                  <div className="relative h-full flex flex-col items-center justify-center p-12">
                    <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mb-6 group-hover:bg-blue-200 transition-colors">
                      <Upload className="w-10 h-10 text-blue-600" />
                    </div>
                    <p className="text-xl font-semibold text-slate-900 mb-2">
                      Télécharger une image
                    </p>
                    <p className="text-slate-500 text-sm">
                      PNG, JPG, JPEG (max 10 MB)
                    </p>
                  </div>
                </div>
                <input type="file" className="hidden" accept="image/*" onChange={handleFileChange} />
              </label>
            ) : (
              <div className="relative">
                <div className="relative aspect-square bg-white rounded-2xl overflow-hidden shadow-lg border border-slate-200">
                  <img 
                    src={preview} 
                    alt="Preview" 
                    className="w-full h-full object-cover"
                  />
                  
                  {loading && (
                    <div className="absolute inset-0 bg-white/95 backdrop-blur-sm flex items-center justify-center">
                      <div className="text-center">
                        <div className="inline-block w-16 h-16 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mb-4" />
                        <p className="text-lg font-medium text-slate-900">Analyse en cours...</p>
                        <p className="text-sm text-slate-500 mt-1">Cela peut prendre quelques secondes</p>
                      </div>
                    </div>
                  )}
                </div>

                <button
                  onClick={() => {setPreview(null); setFile(null); setResult(null); setError(null);}}
                  className="absolute -top-3 -right-3 w-10 h-10 bg-slate-800 hover:bg-red-600 text-white rounded-full flex items-center justify-center transition-colors shadow-lg"
                >
                  <X className="w-5 h-5" />
                </button>

                {!result && !loading && (
                  <button
                    onClick={handleUpload}
                    className="mt-6 w-full bg-blue-600 hover:bg-blue-700 text-white py-4 px-6 rounded-xl font-medium text-lg flex items-center justify-center gap-3 transition-all shadow-lg shadow-blue-600/30 hover:shadow-xl"
                  >
                    Lancer l'analyse
                    <ArrowRight className="w-5 h-5" />
                  </button>
                )}
              </div>
            )}

            {/* Error Message */}
            {error && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-6 bg-red-50 border border-red-200 rounded-xl p-4 flex items-start gap-3"
              >
                <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-red-900">Erreur</p>
                  <p className="text-sm text-red-700">{error}</p>
                </div>
              </motion.div>
            )}
          </motion.div>

          {/* Results Panel */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-8 h-full flex flex-col">
              
              <div className="mb-6">
                <h2 className="text-2xl font-semibold text-slate-900 flex items-center gap-2">
                  <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                  Résultats du Diagnostic
                </h2>
              </div>

              <AnimatePresence mode="wait">
                {!result ? (
                  <motion.div
                    key="empty"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex-1 flex flex-col items-center justify-center text-center p-8"
                  >
                    <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-4">
                      <svg className="w-8 h-8 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                    </div>
                    <p className="text-slate-500">
                      Les résultats apparaîtront ici après l'analyse
                    </p>
                  </motion.div>
                ) : (
                  <motion.div
                    key="result"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex-1 flex flex-col"
                  >
                    {/* Diagnosis */}
                    <div className="space-y-6 flex-1">
                      <div className="bg-gradient-to-br from-blue-50 to-teal-50 rounded-xl p-6 border border-blue-100">
                        <p className="text-sm font-medium text-blue-900 mb-2 uppercase tracking-wide">
                          Pathologie Détectée
                        </p>
                        <p className="text-3xl font-semibold text-slate-900">
                          {result.prediction}
                        </p>
                      </div>

                      <div>
                        <div className="flex items-end justify-between mb-4">
                          <p className="text-sm font-medium text-slate-700">
                            Niveau de Confiance
                          </p>
                          <p className="text-3xl font-semibold text-blue-600">
                            {(result.confidence * 100).toFixed(1)}%
                          </p>
                        </div>
                        
                        {/* Progress Bar */}
                        <div className="relative h-3 bg-slate-100 rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${result.confidence * 100}%` }}
                            transition={{ duration: 1, ease: "easeOut" }}
                            className="absolute h-full bg-gradient-to-r from-blue-500 to-teal-500 rounded-full"
                          />
                        </div>

                        {/* Confidence Indicator */}
                        <div className="mt-4 flex items-center gap-2">
                          <div className={`w-3 h-3 rounded-full ${
                            result.confidence > 0.9 ? 'bg-green-500' :
                            result.confidence > 0.7 ? 'bg-yellow-500' :
                            'bg-orange-500'
                          }`}></div>
                          <span className="text-sm text-slate-600">
                            {result.confidence > 0.9 ? 'Confiance élevée' :
                             result.confidence > 0.7 ? 'Confiance modérée' :
                             'Confiance faible'}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Medical Disclaimer */}
                    <div className="mt-6 pt-6 border-t border-slate-200">
                      <div className="flex gap-3 text-xs text-slate-600 leading-relaxed">
                        <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5 text-blue-600" />
                        <p>
                          Ce diagnostic est généré par IA et doit être validé par un ophtalmologiste qualifié. 
                          Ne vous fiez pas uniquement à ce résultat pour des décisions médicales.
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

export default Predict;