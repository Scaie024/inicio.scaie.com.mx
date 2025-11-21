import React from 'react';
import { Linkedin, ArrowUpRight, HeartHandshake, Brain, Code2, LayoutDashboard, Fingerprint, Shield, Globe } from 'lucide-react';

// Custom Illustrated Avatars (SVG)
const AvatarArturo = ({ className }: { className?: string }) => (
    <svg viewBox="0 0 200 200" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="100" cy="100" r="90" fill="#E5E5E5"/>
        <path d="M30 200C30 160 60 150 100 150C140 150 170 160 170 200" fill="#2C3E50"/>
        <rect x="80" y="130" width="40" height="30" fill="#E0AC69"/>
        <rect x="65" y="60" width="70" height="90" rx="20" fill="#F1C27D"/>
        <path d="M65 110 C65 110, 65 150, 100 150 C135 150, 135 110, 135 110 L135 125 C135 125, 130 155, 100 155 C70 155, 65 125, 65 125 Z" fill="#2C3E50"/>
        <path d="M90 135 Q100 140 110 135" stroke="#333" strokeWidth="2" strokeLinecap="round"/>
        <rect x="65" y="85" width="30" height="20" rx="5" fill="rgba(255,255,255,0.2)" stroke="#111" strokeWidth="3"/>
        <rect x="105" y="85" width="30" height="20" rx="5" fill="rgba(255,255,255,0.2)" stroke="#111" strokeWidth="3"/>
        <line x1="95" y1="95" x2="105" y2="95" stroke="#111" strokeWidth="3"/>
        <circle cx="80" cy="95" r="3" fill="#111"/>
        <circle cx="120" cy="95" r="3" fill="#111"/>
        <path d="M60 80 C60 50, 140 50, 140 80 L140 90 L135 80 L135 60 L65 60 L65 80 L60 90 Z" fill="#2C3E50"/>
    </svg>
);

const AvatarMarypaz = ({ className }: { className?: string }) => (
    <svg viewBox="0 0 200 200" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="100" cy="100" r="90" fill="#E8DFF5"/>
        <path d="M30 200C30 165 60 155 100 155C140 155 170 165 170 200" fill="#333"/>
        <path d="M100 155 L85 200 L115 200 Z" fill="white" opacity="0.2"/>
        <rect x="85" y="135" width="30" height="30" fill="#E0AC69"/>
        <path d="M60 70 C60 40, 140 40, 140 70 L145 140 C145 150, 130 150, 130 140 L130 110 L70 110 L70 140 C70 150, 55 150, 55 140 Z" fill="#4A3B2A"/>
        <rect x="70" y="70" width="60" height="75" rx="25" fill="#F1C27D"/>
        <path d="M70 95 Q80 105 95 95" stroke="#333" strokeWidth="3" fill="none"/>
        <path d="M105 95 Q120 105 130 95" stroke="#333" strokeWidth="3" fill="none"/>
        <line x1="95" y1="95" x2="105" y2="95" stroke="#333" strokeWidth="3"/>
        <circle cx="83" cy="95" r="3" fill="#333"/>
        <circle cx="117" cy="95" r="3" fill="#333"/>
        <path d="M90 125 Q100 130 110 125" stroke="#333" strokeWidth="2" strokeLinecap="round"/>
        <path d="M70 70 Q100 90 130 70 L130 60 Q100 40 70 60 Z" fill="#4A3B2A"/>
    </svg>
);

const AvatarLeonardo = ({ className }: { className?: string }) => (
    <svg viewBox="0 0 200 200" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="100" cy="100" r="90" fill="#D0E1F9"/>
        <path d="M20 200C20 160 50 150 100 150C150 150 180 160 180 200" fill="#444"/>
        <path d="M60 150 L70 180 L90 180" fill="none" stroke="#666" strokeWidth="2"/>
        <path d="M140 150 L130 180 L110 180" fill="none" stroke="#666" strokeWidth="2"/>
        <rect x="82" y="130" width="36" height="30" fill="#E0AC69"/>
        <rect x="72" y="65" width="56" height="75" rx="18" fill="#F1C27D"/>
        <circle cx="85" cy="95" r="10" stroke="#222" strokeWidth="3" fill="rgba(255,255,255,0.2)"/>
        <circle cx="115" cy="95" r="10" stroke="#222" strokeWidth="3" fill="rgba(255,255,255,0.2)"/>
        <line x1="95" y1="95" x2="105" y2="95" stroke="#222" strokeWidth="3"/>
        <path d="M65 70 L75 55 L85 65 L95 50 L110 65 L120 55 L135 70 L135 90 L128 80 L128 65 L72 65 L72 80 L65 90 Z" fill="#222"/>
    </svg>
);

export const TeamView: React.FC = () => {
  
  const team = [
    {
      name: "Arturo Pinzon",
      role: "Estrategia & Visión",
      linkedin: "https://www.linkedin.com/in/arturo-pinzon-047b38185/",
      component: AvatarArturo,
      superpower: "Visión Macro",
      icon: Brain,
      desc: "El estratega. Traduce necesidades de negocio complejas en arquitecturas viables. Su enfoque asegura que la tecnología sirva al negocio, no al revés.",
      id: "001"
    },
    {
      name: "Marypaz Santin",
      role: "Ingeniería de Procesos",
      linkedin: "https://www.linkedin.com/in/marypazsantin13/",
      component: AvatarMarypaz,
      superpower: "Orden del Caos",
      icon: LayoutDashboard,
      desc: "La ingeniera. Desmenuza el caos operativo. Donde tú ves un problema 'imposible', ella ve un diagrama de flujo optimizable y medible.",
      id: "002"
    },
    {
      name: "Leonardo Escobar",
      role: "Lead Tech & Arquitectura",
      linkedin: "https://www.linkedin.com/in/leonardo-escobar-/",
      component: AvatarLeonardo,
      superpower: "Código Puro",
      icon: Code2,
      desc: "El constructor. Si se puede imaginar, él puede conectarlo vía API. Experto en infraestructura, servidores y despliegue de agentes autónomos.",
      id: "003"
    }
  ];

  return (
    <div className="max-w-7xl mx-auto py-12 px-6 md:px-12 animate-slide-up pb-40">
      
      {/* MANIFESTO HERO: Human + AI */}
      <div className="mb-24 bg-black text-beige rounded-[3rem] p-8 md:p-16 relative overflow-hidden shadow-2xl border border-black group">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none"></div>
        
        <div className="relative z-10 flex flex-col lg:flex-row gap-16 items-center">
           <div className="flex-1 space-y-8 text-center lg:text-left">
              <div className="inline-flex items-center gap-3 bg-beige/10 border border-beige/10 px-5 py-2 rounded-full text-xs font-bold uppercase tracking-widest text-beige backdrop-blur-sm">
                 <HeartHandshake size={14} /> Filosofía scAIe
              </div>
              <h1 className="font-display text-4xl md:text-6xl tracking-tight leading-none text-white">
                 Ingenieros de<br/>
                 <span className="opacity-50">Eficiencia Operativa.</span>
              </h1>
              <div className="space-y-6 text-lg font-light text-beige/80 leading-relaxed max-w-2xl">
                 <p>
                    No somos una agencia de marketing ni desarrollo web. 
                    <strong> Somos ingenieros.</strong>
                 </p>
                 <p>
                    Entendemos que la tecnología es inútil si el proceso está roto. Nuestra misión es arreglar el flujo, y luego acelerarlo con IA.
                 </p>
              </div>
           </div>
        </div>
      </div>

      {/* DNA SECTION */}
      <div className="mb-24">
         <h2 className="font-display text-3xl text-black mb-10 text-center md:text-left">ADN scAIe</h2>
         <div className="grid md:grid-cols-3 gap-6">
             <div className="bg-white p-8 rounded-[2rem] border border-black/10">
                <Fingerprint size={32} className="text-black mb-4 opacity-80"/>
                <h3 className="font-bold text-lg mb-2">Agnósticos</h3>
                <p className="text-sm text-black/60 leading-relaxed">No nos casamos con una marca. Buscamos la herramienta más eficiente para TU problema, sea Excel o Redes Neuronales.</p>
             </div>
             <div className="bg-white p-8 rounded-[2rem] border border-black/10">
                <Shield size={32} className="text-black mb-4 opacity-80"/>
                <h3 className="font-bold text-lg mb-2">Soberanía de Datos</h3>
                <p className="text-sm text-black/60 leading-relaxed">Priorizamos que TÚ seas dueño de tu infraestructura. Local-First siempre que sea posible.</p>
             </div>
             <div className="bg-white p-8 rounded-[2rem] border border-black/10">
                <Globe size={32} className="text-black mb-4 opacity-80"/>
                <h3 className="font-bold text-lg mb-2">Resultados Medibles</h3>
                <p className="text-sm text-black/60 leading-relaxed">Si no se puede medir el SLA antes y después, no nos interesa el proyecto.</p>
             </div>
         </div>
      </div>

      {/* TEAM GRID */}
      <div>
         <h2 className="font-display text-3xl md:text-4xl tracking-tighter text-black mb-12 text-center md:text-left">
           Squad Fundador
         </h2>
        <div className="grid md:grid-cols-3 gap-8">
            {team.map((member) => (
            <div key={member.id} className="group relative h-full">
                <div className="bg-white border border-black/10 rounded-[2.5rem] overflow-hidden transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 flex flex-col h-full">
                
                {/* Custom Avatar Section */}
                <div className="bg-[#f0efed] h-72 relative flex items-center justify-center overflow-hidden border-b border-black/5 group-hover:bg-[#e4e2dd] transition-colors">
                    <div className="transform group-hover:scale-105 transition-transform duration-500 drop-shadow-2xl">
                         <member.component className="w-56 h-56" />
                    </div>
                </div>

                {/* Content */}
                <div className="p-8 pt-10 flex-1 flex flex-col text-center">
                    <h3 className="font-display text-2xl text-black mb-1 tracking-tight">{member.name}</h3>
                    <p className="text-xs font-bold text-black/40 uppercase tracking-widest mb-4">{member.role}</p>
                    
                    <div className="mb-6 flex justify-center">
                        <span className="inline-flex items-center gap-2 bg-black/5 text-black px-4 py-2 rounded-xl text-[10px] font-bold uppercase tracking-wide border border-black/10">
                            <member.icon size={12} /> {member.superpower}
                        </span>
                    </div>

                    <p className="text-sm text-black/70 leading-relaxed mb-8 font-light">
                        {member.desc}
                    </p>

                    <div className="mt-auto w-full">
                        <a 
                        href={member.linkedin} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-3 w-full p-4 border border-black/10 rounded-xl hover:bg-black hover:text-beige hover:border-black transition-all group/btn bg-white"
                        >
                        <Linkedin size={18} />
                        <span className="text-xs font-bold uppercase tracking-wide">Conectar</span>
                        <ArrowUpRight size={14} className="opacity-50 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform"/>
                        </a>
                    </div>
                </div>
                </div>
            </div>
            ))}
        </div>
      </div>
    </div>
  );
};