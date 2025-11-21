import React from 'react';
import { GitMerge, Layout, Settings, Zap, ArrowRight, Search, PenTool, Rocket, CheckCircle2, XCircle, FileText, Layers, Cpu, Server, Cloud, Lock } from 'lucide-react';

export const MethodologyView: React.FC = () => {
  
  const phases = [
    {
      id: 1,
      title: "Organización",
      subtitle: "El Factor Humano",
      icon: Layout,
      desc: "La tecnología es operada por personas. Si no hay claridad en quién es responsable de qué, el software falla. Definimos matrices de responsabilidad y alineamos al equipo humano para recibir la tecnología, no para temerle.",
      deliverables: ["Matriz RACI de Responsabilidades", "Mapa de Stakeholders", "Auditoría de Cultura Digital"],
      color: "bg-white text-black"
    },
    {
      id: 2,
      title: "Procesos",
      subtitle: "Lógica de Negocio",
      icon: Settings,
      desc: "Antes de automatizar, mapeamos. Analizamos el estado actual (AS-IS) para encontrar redundancias y diseñamos el flujo ideal (TO-BE). Aquí definimos los SLAs (Acuerdos de Nivel de Servicio) que prometemos mejorar.",
      deliverables: ["Diagramas de Flujo BPMN", "Cálculo de SLA Actual vs Deseado", "Diccionario de Datos"],
      color: "bg-black text-beige"
    },
    {
      id: 3,
      title: "Tecnología",
      subtitle: "El Acelerador",
      icon: Zap,
      desc: "Es el último paso. Desplegamos herramientas que ejecutan los procesos definidos por la organización. No instalamos software por moda, sino herramientas específicas para ejecutar la lógica definida.",
      deliverables: ["Despliegue de Agentes (n8n)", "Configuración de Servidor", "Dashboards de Control"],
      color: "bg-white text-black"
    }
  ];

  return (
    <div className="max-w-7xl mx-auto py-12 px-6 md:px-12 animate-slide-up pb-40">
      
      {/* Header: Strategic Positioning */}
      <div className="mb-24 space-y-8 text-center md:text-left border-b border-black/10 pb-12">
        <div className="inline-flex items-center gap-2 bg-black text-beige px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest shadow-lg animate-fade-in">
          <GitMerge size={12} /> Metodología OPT
        </div>
        <h1 className="font-display text-5xl md:text-7xl lg:text-8xl tracking-tighter leading-[0.9] text-black">
          Ingeniería operativa,<br/>
          <span className="text-black/30">no agencia digital.</span>
        </h1>
        <p className="text-xl text-black/70 leading-relaxed max-w-3xl font-light mt-8">
          Nuestra premisa es simple: <strong>la automatización de un proceso ineficiente solo amplifica la ineficiencia.</strong>
          <br/><br/>
          Por eso, nunca instalamos tecnología sin antes estructurar el negocio bajo tres pilares indivisibles: Organización, Procesos y Tecnología.
        </p>
      </div>

      {/* THE PIPELINE VISUALIZATION */}
      <div className="relative mb-32 space-y-16">
         
         {phases.map((phase, index) => (
            <div key={phase.id} className="flex flex-col md:flex-row gap-8 md:gap-16 relative group">
               
               {/* Connector Line */}
               {index !== phases.length - 1 && (
                 <div className="absolute left-8 top-20 bottom-[-4rem] w-0.5 bg-black/10 md:left-[3.5rem] z-0"></div>
               )}

               {/* Number/Icon Column */}
               <div className="shrink-0 relative z-10 pl-2 md:pl-4">
                  <div className={`w-14 h-14 rounded-full flex items-center justify-center border-4 border-beige shadow-xl transition-transform duration-500 group-hover:scale-110 ${phase.color === 'bg-black text-beige' ? 'bg-black text-beige' : 'bg-white text-black border-black/5'}`}>
                     <phase.icon size={24} strokeWidth={1.5} />
                  </div>
               </div>

               {/* Content Card */}
               <div className={`flex-1 rounded-[2.5rem] p-8 md:p-12 border border-black/10 shadow-sm hover:shadow-2xl transition-all duration-300 relative overflow-hidden ${phase.color}`}>
                  {phase.color === 'bg-black text-beige' && (
                     <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none"></div>
                  )}
                  
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 relative z-10">
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-[0.2em] opacity-50 block mb-2">Pilar 0{phase.id}</span>
                        <h3 className="font-display text-3xl md:text-4xl">{phase.title}</h3>
                      </div>
                      <span className={`text-[10px] font-bold uppercase px-4 py-2 rounded-full tracking-widest border ${phase.color === 'bg-black text-beige' ? 'border-beige/20 bg-beige/10' : 'border-black/10 bg-black/5'}`}>
                        {phase.subtitle}
                      </span>
                  </div>

                  <p className={`text-lg font-light leading-relaxed mb-10 max-w-2xl opacity-80 relative z-10`}>
                     {phase.desc}
                  </p>

                  {/* Deliverables Section */}
                  <div className={`border-t pt-8 ${phase.color === 'bg-black text-beige' ? 'border-white/10' : 'border-black/10'} relative z-10`}>
                     <p className="text-[10px] font-bold uppercase tracking-widest mb-4 flex items-center gap-2 opacity-50">
                        <FileText size={12}/> Entregables de Fase
                     </p>
                     <div className="grid md:grid-cols-3 gap-4">
                        {phase.deliverables.map((item, i) => (
                           <div key={i} className={`flex items-center gap-3 p-3 rounded-xl ${phase.color === 'bg-black text-beige' ? 'bg-white/5' : 'bg-black/5'}`}>
                              <CheckCircle2 size={16} className={phase.color === 'bg-black text-beige' ? 'text-green-400' : 'text-green-600'} />
                              <span className="text-xs font-medium">{item}</span>
                           </div>
                        ))}
                     </div>
                  </div>
               </div>
            </div>
         ))}

      </div>

      {/* PHILOSOPHY SECTION: Local-First */}
      <div className="bg-[#F5F5F0] rounded-[3rem] p-10 md:p-16 border border-black/5 space-y-12">
          <div className="text-center max-w-3xl mx-auto">
             <h2 className="font-display text-3xl md:text-4xl mb-6">Filosofía "Local-First & Cloud-Ready"</h2>
             <p className="text-lg text-black/70 font-light">
                Nos rebelamos contra el modelo de suscripciones eternas que desangran a las PyMEs. Priorizamos tu soberanía.
             </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white p-8 rounded-[2rem] border border-black/5 shadow-lg">
                 <div className="w-12 h-12 bg-black text-beige rounded-xl flex items-center justify-center mb-6">
                    <Server size={24} />
                 </div>
                 <h3 className="font-display text-2xl mb-4">Soberanía y Costo Cero</h3>
                 <p className="text-sm text-black/70 leading-relaxed">
                    Priorizamos infraestructuras que corren localmente (en tu oficina). Esto significa que eres dueño de tus datos y, una vez implementado, el costo mensual operativo del software tiende a <strong>$0 pesos</strong>.
                 </p>
              </div>

              <div className="bg-white p-8 rounded-[2rem] border border-black/5 shadow-lg">
                 <div className="w-12 h-12 bg-blue-600 text-white rounded-xl flex items-center justify-center mb-6">
                    <Cloud size={24} />
                 </div>
                 <h3 className="font-display text-2xl mb-4">Escalabilidad Técnica</h3>
                 <p className="text-sm text-black/70 leading-relaxed">
                    Construimos todo sobre contenedores (Docker). Empezamos en local para ahorrar, pero si creces exponencialmente, movemos tu sistema a la nube (AWS/Azure) en horas, <strong>sin re-programar nada</strong>.
                 </p>
              </div>
          </div>
      </div>

    </div>
  );
};