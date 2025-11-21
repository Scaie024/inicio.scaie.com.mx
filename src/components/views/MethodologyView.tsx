import React, { useState, useEffect } from 'react';
import {
   ArrowRight,
   CheckCircle2,
   Layers,
   Cpu,
   GitMerge,
   BarChart3,
   Zap,
   Brain,
   ChevronDown,
   ChevronUp,
   BookOpen,
   Target,
   Lightbulb
} from 'lucide-react';

// --- SVGs (Refined Flat Art Style) ---

const OPTCycleSVG = ({ className }: { className?: string }) => (
   <svg viewBox="0 0 400 200" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Connecting Path */}
      <path d="M80 100 H 320" className="stroke-black dark:stroke-beige" strokeWidth="2" strokeDasharray="8 8" opacity="0.3" />

      {/* Phase 1: Organization */}
      <g transform="translate(60, 60)">
         <circle cx="40" cy="40" r="40" fill="#E3F2FD" className="dark:fill-blue-900/20" /> {/* Pastel Blue */}
         <rect x="25" y="25" width="30" height="30" rx="4" className="stroke-black dark:stroke-beige" strokeWidth="2" fill="none" />
         <line x1="40" y1="25" x2="40" y2="55" className="stroke-black dark:stroke-beige" strokeWidth="2" />
         <line x1="25" y1="40" x2="55" y2="40" className="stroke-black dark:stroke-beige" strokeWidth="2" />
         <text x="40" y="100" textAnchor="middle" className="text-[10px] font-bold uppercase fill-black dark:fill-beige">1. Organización</text>
      </g>

      {/* Phase 2: Processes */}
      <g transform="translate(160, 60)">
         <circle cx="40" cy="40" r="40" fill="#F3E5F5" className="dark:fill-purple-900/20" /> {/* Pastel Purple */}
         <path d="M25 40 L40 55 L55 25" className="stroke-black dark:stroke-beige" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
         <text x="40" y="100" textAnchor="middle" className="text-[10px] font-bold uppercase fill-black dark:fill-beige">2. Procesos</text>
      </g>

      {/* Phase 3: Technology */}
      <g transform="translate(260, 60)">
         <circle cx="40" cy="40" r="40" fill="#E8F5E9" className="dark:fill-green-900/20" /> {/* Pastel Green */}
         <path d="M30 50 L40 30 L50 50" className="stroke-black dark:stroke-beige" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
         <circle cx="40" cy="30" r="2" className="fill-black dark:fill-beige" />
         <text x="40" y="100" textAnchor="middle" className="text-[10px] font-bold uppercase fill-black dark:fill-beige">3. Tecnología</text>
      </g>
   </svg>
);

const OrganizationDiagramSVG = ({ className }: { className?: string }) => (
   <svg viewBox="0 0 300 200" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="100" y="20" width="100" height="40" rx="8" className="fill-black dark:fill-beige" />
      <line x1="150" y1="60" x2="150" y2="90" className="stroke-black dark:stroke-beige" strokeWidth="2" />
      <line x1="50" y1="90" x2="250" y2="90" className="stroke-black dark:stroke-beige" strokeWidth="2" />

      <line x1="50" y1="90" x2="50" y2="110" className="stroke-black dark:stroke-beige" strokeWidth="2" />
      <line x1="150" y1="90" x2="150" y2="110" className="stroke-black dark:stroke-beige" strokeWidth="2" />
      <line x1="250" y1="90" x2="250" y2="110" className="stroke-black dark:stroke-beige" strokeWidth="2" />

      <rect x="10" y="110" width="80" height="30" rx="6" fill="#E3F2FD" className="stroke-black dark:stroke-beige dark:fill-blue-900/20" strokeWidth="1.5" />
      <rect x="110" y="110" width="80" height="30" rx="6" fill="#E3F2FD" className="stroke-black dark:stroke-beige dark:fill-blue-900/20" strokeWidth="1.5" />
      <rect x="210" y="110" width="80" height="30" rx="6" fill="#E3F2FD" className="stroke-black dark:stroke-beige dark:fill-blue-900/20" strokeWidth="1.5" />
   </svg>
);

const ProcessFlowSVG = ({ className }: { className?: string }) => (
   <svg viewBox="0 0 300 150" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="20" y="60" width="60" height="30" rx="4" fill="#F3E5F5" className="stroke-black dark:stroke-beige dark:fill-purple-900/20" strokeWidth="1.5" />
      <path d="M80 75 H 110" className="stroke-black dark:stroke-beige" strokeWidth="1.5" markerEnd="url(#arrow)" />

      {/* Bottleneck */}
      <path d="M110 60 H 140 V 90 H 110 Z" fill="#FFCDD2" className="stroke-red-700 dark:stroke-red-400 dark:fill-red-900/20" strokeWidth="1.5" />
      <path d="M140 75 H 170" className="stroke-black dark:stroke-beige" strokeWidth="1.5" strokeDasharray="4 4" />

      {/* Optimized */}
      <rect x="170" y="60" width="60" height="30" rx="4" fill="#C8E6C9" className="stroke-green-700 dark:stroke-green-400 dark:fill-green-900/20" strokeWidth="1.5" />
      <path d="M230 75 H 260" className="stroke-black dark:stroke-beige" strokeWidth="1.5" markerEnd="url(#arrow)" />
      <circle cx="275" cy="75" r="15" className="fill-black dark:fill-beige" />

      <defs>
         <marker id="arrow" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto" markerUnits="strokeWidth">
            <path d="M0,0 L0,6 L9,3 z" className="fill-black dark:fill-beige" />
         </marker>
      </defs>
   </svg>
);

const TechnologySpectrumSVG = ({ className }: { className?: string }) => (
   <svg viewBox="0 0 300 150" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <line x1="20" y1="120" x2="280" y2="120" className="stroke-black dark:stroke-beige" strokeWidth="2" />

      {/* Low Code */}
      <rect x="40" y="80" width="40" height="40" fill="#E8F5E9" className="stroke-black dark:stroke-beige dark:fill-green-900/20" strokeWidth="1.5" />
      <text x="60" y="140" textAnchor="middle" className="text-[10px] fill-black dark:fill-beige">No-Code</text>

      {/* Scripts */}
      <rect x="130" y="60" width="40" height="60" fill="#C8E6C9" className="stroke-black dark:stroke-beige dark:fill-green-900/40" strokeWidth="1.5" />
      <text x="150" y="140" textAnchor="middle" className="text-[10px] fill-black dark:fill-beige">Scripts</text>

      {/* Custom AI */}
      <rect x="220" y="40" width="40" height="80" className="fill-black dark:fill-beige" />
      <text x="240" y="140" textAnchor="middle" className="text-[10px] fill-black dark:fill-beige font-bold">Custom AI</text>
   </svg>
);

const AIIntegrationSVG = ({ className }: { className?: string }) => (
   <svg viewBox="0 0 300 200" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="20" y="20" width="260" height="160" rx="16" fill="#F5F5F5" className="stroke-black dark:stroke-beige dark:fill-zinc-900" strokeWidth="1" />

      {/* Layers */}
      <rect x="40" y="40" width="220" height="30" rx="4" fill="#E3F2FD" opacity="0.5" className="dark:fill-blue-900/20" />
      <rect x="40" y="80" width="220" height="30" rx="4" fill="#F3E5F5" opacity="0.5" className="dark:fill-purple-900/20" />
      <rect x="40" y="120" width="220" height="30" rx="4" fill="#E8F5E9" opacity="0.5" className="dark:fill-green-900/20" />

      {/* AI Beam */}
      <path d="M150 20 V 180" className="stroke-black dark:stroke-beige" strokeWidth="4" strokeLinecap="round" />
      <circle cx="150" cy="100" r="20" className="fill-black dark:fill-beige" />
      <path d="M140 100 L150 110 L160 90" stroke="#FFF" className="dark:stroke-black" strokeWidth="2" fill="none" />
   </svg>
);

// --- COMPONENTS ---

const ExpandableSection = ({ title, children, isOpen, onToggle }: { title: string, children: React.ReactNode, isOpen: boolean, onToggle: () => void }) => (
   <div className="border-b border-black/10 dark:border-white/10 last:border-0">
      <button
         onClick={onToggle}
         className="w-full flex items-center justify-between py-6 text-left group hover:bg-black/5 dark:hover:bg-white/5 transition-colors px-4 rounded-xl"
      >
         <h4 className="font-display text-xl text-black dark:text-beige group-hover:translate-x-2 transition-transform">{title}</h4>
         <div className={`p-2 rounded-full border border-black/10 dark:border-white/10 transition-all duration-300 ${isOpen ? 'bg-black text-beige dark:bg-beige dark:text-black rotate-180' : 'bg-white text-black dark:bg-zinc-800 dark:text-beige'}`}>
            <ChevronDown size={20} />
         </div>
      </button>
      <div className={`overflow-hidden transition-all duration-500 ease-in-out ${isOpen ? 'max-h-[1000px] opacity-100 pb-8 px-4' : 'max-h-0 opacity-0'}`}>
         <div className="text-black/70 dark:text-beige/70 leading-relaxed font-light space-y-4 pt-2">
            {children}
         </div>
      </div>
   </div>
);

const PhaseCard = ({ number, title, icon: Icon, color, children, onClick }: any) => (
   <div
      onClick={onClick}
      className={`
      relative overflow-hidden rounded-[2.5rem] p-8 md:p-12 border border-black/10 bg-white 
      transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 cursor-pointer group
    `}
   >
      <div className={`absolute top-0 right-0 w-32 h-32 rounded-bl-[2.5rem] bg-${color}-100 opacity-50 transition-transform group-hover:scale-150 duration-700`}></div>

      <div className="relative z-10">
         <div className="flex items-center justify-between mb-8">
            <span className="font-display text-6xl text-black/10 group-hover:text-black/20 transition-colors">{number}</span>
            <div className={`p-4 rounded-2xl bg-${color}-50 text-black group-hover:bg-black group-hover:text-beige transition-colors duration-300`}>
               <Icon size={32} />
            </div>
         </div>

         <h3 className="font-display text-3xl mb-4">{title}</h3>
         <div className="space-y-4 text-black/70 font-light leading-relaxed">
            {children}
         </div>

         <div className="mt-8 flex items-center gap-2 text-sm font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-2 group-hover:translate-y-0">
            Ver Detalles <ArrowRight size={16} />
         </div>
      </div>
   </div>
);

export const MethodologyView: React.FC = () => {
   const [activeSection, setActiveSection] = useState<string | null>(null);

   const toggleSection = (section: string) => {
      setActiveSection(activeSection === section ? null : section);
   };

   const scrollToSection = (id: string) => {
      const element = document.getElementById(id);
      if (element) {
         element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
   };

   return (
      <div className="max-w-7xl mx-auto py-12 px-6 md:px-12 animate-slide-up pb-40 relative">

         {/* STICKY TOC (Desktop) */}
         <div className="hidden lg:block fixed left-8 top-1/2 -translate-y-1/2 z-50 space-y-4">
            {['intro', 'org', 'proc', 'tech', 'ai'].map((id) => (
               <button
                  key={id}
                  onClick={() => scrollToSection(id)}
                  className="w-3 h-3 rounded-full bg-black/20 dark:bg-white/20 hover:bg-black dark:hover:bg-beige hover:scale-125 transition-all block"
                  aria-label={`Scroll to ${id}`}
               />
            ))}
         </div>

         {/* HEADER: QUÉ ES OPT */}
         <div id="intro" className="mb-32 text-center relative">
            <div className="inline-flex items-center gap-2 bg-black text-beige dark:bg-beige dark:text-black px-6 py-2 rounded-full text-xs font-bold uppercase tracking-widest shadow-xl mb-8 animate-fade-in">
               <BookOpen size={14} /> Metodología Exclusiva
            </div>

            <h1 className="font-display text-5xl md:text-8xl tracking-tighter leading-none text-black dark:text-beige mb-10 animate-slide-up">
               Metodología <span className="text-transparent bg-clip-text bg-gradient-to-r from-black to-black/50 dark:from-beige dark:to-beige/50">OPT</span>
            </h1>

            <div className="max-w-4xl mx-auto bg-white dark:bg-zinc-900 rounded-[3rem] p-10 md:p-16 shadow-2xl border border-black/5 dark:border-white/10 relative overflow-hidden group">
               <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.03] dark:opacity-[0.05] dark:invert"></div>
               <div className="relative z-10">
                  <p className="text-xl md:text-2xl font-light leading-relaxed text-black/80 dark:text-beige/80 mb-12">
                     <strong className="font-bold text-black dark:text-beige">Organización, Procesos y Tecnología.</strong><br />
                     En ese orden. Siempre.
                  </p>

                  <div className="bg-beige/30 dark:bg-white/5 rounded-[2rem] p-8 mb-10 transform group-hover:scale-[1.02] transition-transform duration-500">
                     <OPTCycleSVG className="w-full h-auto max-h-48" />
                  </div>

                  <div className="grid md:grid-cols-2 gap-8 text-left">
                     <div className="bg-white dark:bg-zinc-800 p-8 rounded-[2rem] border border-black/5 dark:border-white/10 shadow-sm">
                        <h3 className="font-bold text-lg mb-3 flex items-center gap-2 text-black dark:text-beige">
                           <Target size={20} /> El Problema
                        </h3>
                        <p className="text-sm text-black/60 dark:text-beige/60 leading-relaxed">
                           El 80% de las implementaciones de IA fallan porque intentan automatizar el caos. Compran software caro sin tener claro quién hace qué ni cómo lo hace.
                        </p>
                     </div>
                     <div className="bg-white dark:bg-zinc-800 p-8 rounded-[2rem] border border-black/5 dark:border-white/10 shadow-sm">
                        <h3 className="font-bold text-lg mb-3 flex items-center gap-2 text-black dark:text-beige">
                           <Lightbulb size={20} /> La Solución scAIe
                        </h3>
                        <p className="text-sm text-black/60 dark:text-beige/60 leading-relaxed">
                           Primero ordenamos la casa (Organización), luego optimizamos el flujo (Procesos) y solo al final, aceleramos con IA (Tecnología).
                        </p>
                     </div>
                  </div>
               </div>
            </div>
         </div>

         {/* PHASE 1: ORGANIZACIÓN */}
         <div id="org" className="mb-32 scroll-mt-24">
            <div className="flex flex-col md:flex-row gap-12 items-start">
               <div className="md:w-1/3 sticky top-32">
                  <div className="bg-black dark:bg-zinc-900 text-beige p-8 rounded-[2.5rem] shadow-2xl border border-transparent dark:border-white/10">
                     <span className="text-6xl font-display opacity-50">01</span>
                     <h2 className="text-4xl font-display mt-2 mb-6">Organización</h2>
                     <p className="text-beige/70 font-light leading-relaxed">
                        Antes de automatizar, definimos responsabilidades. Si las personas no saben qué hacer, la IA no lo va a resolver.
                     </p>
                  </div>
               </div>

               <div className="md:w-2/3 space-y-6">
                  <div className="bg-white dark:bg-zinc-900 p-8 rounded-[2.5rem] border border-black/10 dark:border-white/10 shadow-sm hover:shadow-lg transition-shadow">
                     <OrganizationDiagramSVG className="w-full h-48 mb-8" />
                     <h3 className="text-2xl font-display mb-4 text-black dark:text-beige">¿Qué analizamos?</h3>
                     <ul className="space-y-3 text-black/70 dark:text-beige/70 font-light">
                        <li className="flex items-start gap-3">
                           <CheckCircle2 size={18} className="mt-1 text-black dark:text-beige" />
                           <span><strong>Roles y Responsabilidades:</strong> ¿Quién es dueño de cada tarea?</span>
                        </li>
                        <li className="flex items-start gap-3">
                           <CheckCircle2 size={18} className="mt-1 text-black dark:text-beige" />
                           <span><strong>Estructura de Comunicación:</strong> ¿Cómo fluye la información entre áreas?</span>
                        </li>
                        <li className="flex items-start gap-3">
                           <CheckCircle2 size={18} className="mt-1 text-black dark:text-beige" />
                           <span><strong>KPIs Reales:</strong> ¿Qué se mide y por qué?</span>
                        </li>
                     </ul>
                  </div>

                  <div className="bg-beige/30 dark:bg-white/5 p-8 rounded-[2.5rem] border border-black/5 dark:border-white/10">
                     <h4 className="font-bold text-lg mb-4 text-black dark:text-beige">Por qué es vital:</h4>
                     <p className="text-black/70 dark:text-beige/70 italic">
                        "Automatizar un proceso sin dueño es crear un robot huérfano que nadie va a supervisar."
                     </p>
                  </div>
               </div>
            </div>
         </div>

         {/* PHASE 2: PROCESOS */}
         <div id="proc" className="mb-32 scroll-mt-24">
            <div className="flex flex-col md:flex-row-reverse gap-12 items-start">
               <div className="md:w-1/3 sticky top-32">
                  <div className="bg-white dark:bg-zinc-900 border border-black dark:border-white/20 p-8 rounded-[2.5rem] shadow-2xl">
                     <span className="text-6xl font-display text-black/20 dark:text-beige/20">02</span>
                     <h2 className="text-4xl font-display mt-2 mb-6 text-black dark:text-beige">Procesos</h2>
                     <p className="text-black/70 dark:text-beige/70 font-light leading-relaxed">
                        Desmenuzamos el "cómo". Eliminamos burocracia, cuellos de botella y pasos inútiles.
                     </p>
                  </div>
               </div>

               <div className="md:w-2/3 space-y-6">
                  <div className="bg-white dark:bg-zinc-900 p-8 rounded-[2.5rem] border border-black/10 dark:border-white/10 shadow-sm hover:shadow-lg transition-shadow">
                     <ProcessFlowSVG className="w-full h-48 mb-8" />
                     <h3 className="text-2xl font-display mb-4 text-black dark:text-beige">Limpieza Operativa</h3>
                     <div className="space-y-6">
                        <ExpandableSection
                           title="Mapeo End-to-End"
                           isOpen={activeSection === 'mapping'}
                           onToggle={() => toggleSection('mapping')}
                        >
                           <p>Documentamos el flujo real (no el ideal) desde que entra un lead hasta que se cobra. Identificamos dónde se pierde tiempo, dinero o información.</p>
                        </ExpandableSection>

                        <ExpandableSection
                           title="Estandarización"
                           isOpen={activeSection === 'standard'}
                           onToggle={() => toggleSection('standard')}
                        >
                           <p>Creamos reglas claras. Si cada vendedor cotiza como quiere, no se puede automatizar. Estandarizamos formatos, inputs y outputs.</p>
                        </ExpandableSection>

                        <ExpandableSection
                           title="Simplificación"
                           isOpen={activeSection === 'simple'}
                           onToggle={() => toggleSection('simple')}
                        >
                           <p>Eliminamos pasos redundantes. Antes de poner un script, preguntamos: "¿Es necesario este paso?". Si no aporta valor, se va.</p>
                        </ExpandableSection>
                     </div>
                  </div>
               </div>
            </div>
         </div>

         {/* PHASE 3: TECNOLOGÍA */}
         <div id="tech" className="mb-32 scroll-mt-24">
            <div className="flex flex-col md:flex-row gap-12 items-start">
               <div className="md:w-1/3 sticky top-32">
                  <div className="bg-black dark:bg-zinc-900 text-beige p-8 rounded-[2.5rem] shadow-2xl border border-transparent dark:border-white/10">
                     <span className="text-6xl font-display opacity-50">03</span>
                     <h2 className="text-4xl font-display mt-2 mb-6">Tecnología</h2>
                     <p className="text-beige/70 font-light leading-relaxed">
                        Solo ahora entra la IA. Elegimos la herramienta justa: ni más cara ni más compleja de lo necesario.
                     </p>
                  </div>
               </div>

               <div className="md:w-2/3 space-y-6">
                  <div className="bg-white dark:bg-zinc-900 p-8 rounded-[2.5rem] border border-black/10 dark:border-white/10 shadow-sm hover:shadow-lg transition-shadow">
                     <TechnologySpectrumSVG className="w-full h-48 mb-8" />

                     <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                           <thead>
                              <tr className="border-b border-black/10 dark:border-white/10">
                                 <th className="py-4 font-display text-lg text-black dark:text-beige">Nivel</th>
                                 <th className="py-4 font-display text-lg text-black dark:text-beige">Herramienta</th>
                                 <th className="py-4 font-display text-lg text-black dark:text-beige">Caso de Uso</th>
                              </tr>
                           </thead>
                           <tbody className="text-sm font-light text-black/80 dark:text-beige/80">
                              <tr className="border-b border-black/5 dark:border-white/5 hover:bg-beige/20 dark:hover:bg-white/5 transition-colors">
                                 <td className="py-4 font-bold">Básico</td>
                                 <td className="py-4">Zapier / Make</td>
                                 <td className="py-4">Conectar Gmail con Excel.</td>
                              </tr>
                              <tr className="border-b border-black/5 dark:border-white/5 hover:bg-beige/20 dark:hover:bg-white/5 transition-colors">
                                 <td className="py-4 font-bold">Intermedio</td>
                                 <td className="py-4">n8n / Chatwoot</td>
                                 <td className="py-4">Chatbots de atención, flujos CRM complejos.</td>
                              </tr>
                              <tr className="hover:bg-beige/20 dark:hover:bg-white/5 transition-colors">
                                 <td className="py-4 font-bold">Avanzado</td>
                                 <td className="py-4">Python / LLMs / Vector DB</td>
                                 <td className="py-4">Agentes autónomos, análisis predictivo, RAG.</td>
                              </tr>
                           </tbody>
                        </table>
                     </div>
                  </div>
               </div>
            </div>
         </div>

         {/* AI ACCELERATOR */}
         <div id="ai" className="mb-24 bg-gradient-to-b from-white to-beige dark:from-zinc-900 dark:to-zinc-950 rounded-[3rem] p-10 md:p-20 text-center border border-black/5 dark:border-white/10 shadow-inner">
            <AIIntegrationSVG className="w-full max-w-md mx-auto mb-10" />

            <h2 className="font-display text-4xl md:text-5xl mb-6 text-black dark:text-beige">La IA como Acelerador Transversal</h2>
            <p className="text-lg md:text-xl font-light text-black/70 dark:text-beige/70 max-w-3xl mx-auto leading-relaxed mb-12">
               No es una fase aislada. Una vez que tenemos OPT, la Inteligencia Artificial se inyecta en cada capa para potenciarla exponencialmente.
            </p>

            <div className="grid md:grid-cols-3 gap-6 text-left">
               <div className="bg-white dark:bg-zinc-800 p-6 rounded-3xl shadow-sm border border-transparent dark:border-white/5">
                  <h4 className="font-bold mb-2 text-black dark:text-beige">En Organización</h4>
                  <p className="text-sm text-black/60 dark:text-beige/60">Asistentes de RRHH, análisis de desempeño, onboarding automático.</p>
               </div>
               <div className="bg-white dark:bg-zinc-800 p-6 rounded-3xl shadow-sm border border-transparent dark:border-white/5">
                  <h4 className="font-bold mb-2 text-black dark:text-beige">En Procesos</h4>
                  <p className="text-sm text-black/60 dark:text-beige/60">Detección de anomalías, redacción automática de reportes, validación de datos.</p>
               </div>
               <div className="bg-white dark:bg-zinc-800 p-6 rounded-3xl shadow-sm border border-transparent dark:border-white/5">
                  <h4 className="font-bold mb-2 text-black dark:text-beige">En Tecnología</h4>
                  <p className="text-sm text-black/60 dark:text-beige/60">Generación de código, optimización de bases de datos, ciberseguridad.</p>
               </div>
            </div>
         </div>

         {/* FOOTER */}
         <div className="text-center">
            <h2 className="font-display text-3xl text-black dark:text-beige mb-4">El Resultado</h2>
            <p className="text-black/50 dark:text-beige/50 text-lg">Empresas que escalan sin romperse.</p>
         </div>

      </div>
   );
};
