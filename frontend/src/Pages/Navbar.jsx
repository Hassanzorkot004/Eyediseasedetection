// import { NavLink } from "react-router-dom";
// import { motion } from "framer-motion";
// import { Home, Scan, History, Info, BrainCircuit } from "lucide-react";

// export default function Navbar() {
//   const linkClass = ({ isActive }) =>
//     `relative flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
//       isActive
//         ? "text-blue-400 bg-blue-500/10 border border-blue-500/20 shadow-[0_0_15px_rgba(59,130,246,0.1)]"
//         : "text-slate-400 hover:text-slate-100 hover:bg-white/5"
//     }`;

//   return (
//     <nav className="fixed top-0 left-0 right-0 z-50 flex justify-center p-4">
//       <motion.div 
//         initial={{ y: -20, opacity: 0 }}
//         animate={{ y: 0, opacity: 1 }}
//         className="w-full max-w-5xl bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl px-6 py-3 flex items-center justify-between shadow-2xl"
//       >
//         {/* Logo Section */}
//         <NavLink to="/" className="flex items-center gap-3 group">
//           <div className="p-2 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-lg group-hover:rotate-12 transition-transform">
//             <BrainCircuit className="w-5 h-5 text-white" />
//           </div>
//           <span className="text-xl font-black tracking-tighter text-white hidden sm:block">
//             OCULAR<span className="text-blue-500">AI</span>
//           </span>
//         </NavLink>

//         {/* Links Section */}
//         <div className="flex items-center gap-1 sm:gap-2">
//           <NavLink to="/" className={linkClass}>
//             <Home className="w-4 h-4" />
//             <span className="hidden md:inline">Accueil</span>
//           </NavLink>
          
//           <NavLink to="/predict" className={linkClass}>
//             <Scan className="w-4 h-4" />
//             <span className="hidden md:inline">Analyse</span>
//           </NavLink>

//           <NavLink to="/history" className={linkClass}>
//             <History className="w-4 h-4" />
//             <span className="hidden md:inline">Historique</span>
//           </NavLink>

//           <NavLink to="/info" className={linkClass}>
//             <Info className="w-4 h-4" />
//             <span className="hidden md:inline">Infos</span>
//           </NavLink>
//         </div>

//         {/* Status Indicator (Purement visuel pour le style) */}
//         <div className="hidden lg:flex items-center gap-2 pl-4 border-l border-white/10">
//           <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
//           <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">System Online</span>
//         </div>
//       </motion.div>
//     </nav>
//   );
// }


import { NavLink } from "react-router-dom";
import { Home, Camera, Clock, BookOpen } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="bg-white border-b border-slate-200 sticky top-0 z-50 backdrop-blur-sm bg-white/95">
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          
          {/* Medical Logo */}
          <NavLink to="/" className="group flex items-center gap-3">
            <div className="relative">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center group-hover:bg-blue-700 transition-colors">
                <Camera className="w-5 h-5 text-white" />
              </div>
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-teal-400 rounded-full border-2 border-white"></div>
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-semibold text-slate-900 leading-none">
                OcularAI
              </span>
              <span className="text-xs text-slate-500 leading-none">
                Diagnostic Rétinien
              </span>
            </div>
          </NavLink>

          {/* Navigation Links */}
          <div className="flex gap-2">
            {[
              { to: "/", icon: Home, label: "Accueil" },
              { to: "/predict", icon: Camera, label: "Analyse" },
              { to: "/history", icon: Clock, label: "Historique" },
              { to: "/info", icon: BookOpen, label: "Informations" },
            ].map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `flex items-center gap-2 px-4 py-2 rounded-lg font-medium text-sm transition-all ${
                    isActive
                      ? "bg-blue-600 text-white shadow-lg shadow-blue-600/30"
                      : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                  }`
                }
              >
                <item.icon className="w-4 h-4" />
                <span className="hidden md:inline">{item.label}</span>
              </NavLink>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}