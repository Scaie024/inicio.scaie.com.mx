import React from 'react';
import { TrendingUp, ArrowRight, CheckCircle2 } from 'lucide-react';

export const SuccessCasesView: React.FC = () => {
  
  const cases = [
    { 
      id: 1,
      scenario: "Escenario A: Inmediatez",
      client: "Clínica Dental",
      problem: "Pérdida de pacientes por espera",
      product: "Agente+ Suite",
      style: "light", // Black on White
      before: {
         metric: "4 Horas",
         label: "Tiempo Respuesta",
      },
      after: {
         metric: "0 Segs",
         label: "Atención 24/7",
      },
      story: "La recepcionista perdía el día contestando '¿precio de consulta?'. El dentista perdía pacientes por la espera. Compraron la Mini PC scAIe. El Agente IA ahora califica leads y contesta precios al instante. La recepcionista solo entra al CRM para ver citas confirmadas.",
      stack: ["Mini PC", "Chatwoot", "Calendly"]
    },
    { 
      id: 2,
      scenario: "Escenario B: Profundidad",
      client: "Distribuidora Autopartes",
      problem: "Caos Administrativo (30 Empleados)",
      product: "Escalados(2)",
      style: "dark", // Beige on Black
      before: {
         metric: "3 Días",
         label: "Tiempo de Entrega",
      },
      after: {
         metric: "1 Día",
         label: "Proceso Automatizado",
      },
      story: "500 pedidos diarios manejados en Excel y papel. Errores constantes en facturación. Contrataron Escala(2) por 12 meses. Integramos sus sistemas legacy con bases de datos modernas. Ahora el pedido genera automáticamente la pre-factura y la orden de almacén.",
      stack: ["n8n", "ERP Legacy", "Docker", "Postgres"]
    }
  ];

  return (
    <div className="max-w-7xl mx-auto py-12 px-6 md:px-12 animate-slide-up pb-32">
      
      {/* Header */}
      <div className="mb-20 border-b border-black/10 pb-12 text-center md:text-left">
        <div className="inline-flex items-center gap-2 bg-black text-beige px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest mb-6 animate-fade-in">
          <TrendingUp size={12} /> Casos de Uso Comparativos
        </div>
        <h1 className="font-display text-5xl md:text-7xl mb-6 tracking-tighter text-black">
          Resultados <br/><span className="text-black/30">Reales.</span>
        </h1>
        <p className="text-xl text-black/80 max-w-2xl leading-relaxed font-light">
          Para entender nuestra oferta, contrastemos dos necesidades muy diferentes: <br/><strong>Solución Inmediata</strong> vs <strong>Transformación Profunda</strong>.
        </p>
      </div>
      
      {/* CARDS GRID */}
      <div className="grid md:grid-cols-2 gap-12">
        {cases.map((c) => (
          <div key={c.id} className={`group border border-black/10 rounded-[2.5rem] overflow-hidden hover:shadow-[0_20px_40px_rgba(0,0,0,0.1)] transition-all duration-500 flex flex-col h-full relative ${c.style === 'dark' ? 'bg-black text-beige' : 'bg-white text-black'}`}>
             
             {/* Label */}
             <div className="absolute top-8 right-8 z-20">
                 <span className={`text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-md border ${c.style === 'dark' ? 'bg-white text-black border-white' : 'bg-black text-beige border-black'}`}>{c.product}</span>
             </div>

             {/* Card Header */}
             <div className={`p-10 border-b ${c.style === 'dark' ? 'border-white/10' : 'border-black/5 bg-[#F5F5F0]'}`}>
                <h4 className="text-xs font-bold uppercase tracking-widest opacity-50 mb-2">{c.scenario}</h4>
                <h3 className="font-display text-3xl leading-tight mb-2">{c.client}</h3>
                <p className={`text-sm font-medium opacity-70 flex items-center gap-2`}>
                    <CheckCircle2 size={14}/> {c.problem}
                </p>
             </div>

             {/* Metrics Comparison */}
             <div className={`grid grid-cols-2 divide-x border-b relative ${c.style === 'dark' ? 'divide-white/10 border-white/10' : 'divide-black/5 border-black/5'}`}>
                <div className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full flex items-center justify-center z-10 shadow-sm border ${c.style === 'dark' ? 'bg-black border-white/20 text-beige' : 'bg-white border-black/10 text-black'}`}>
                    <ArrowRight size={14} className="opacity-50"/>
                </div>

                <div className={`p-8 text-center ${c.style === 'dark' ? 'bg-white/5' : 'bg-gray-50'}`}>
                   <p className="text-[9px] font-bold uppercase opacity-30 mb-2 tracking-wider">Antes</p>
                   <div className="text-3xl font-display opacity-40 mb-1 line-through decoration-current decoration-2">{c.before.metric}</div>
                   <p className="text-[10px] opacity-50 leading-tight max-w-[120px] mx-auto font-medium">{c.before.label}</p>
                </div>
                
                <div className={`p-8 text-center relative overflow-hidden ${c.style === 'dark' ? 'bg-transparent' : 'bg-white'}`}>
                   <p className="text-[9px] font-bold uppercase opacity-100 mb-2 tracking-wider">Solución</p>
                   <div className="text-4xl font-display mb-1">{c.after.metric}</div>
                   <p className="text-[10px] opacity-70 font-bold leading-tight max-w-[120px] mx-auto">{c.after.label}</p>
                </div>
             </div>

             {/* Story & Stack */}
             <div className="p-10 flex-1 flex flex-col justify-between">
                <p className={`text-sm leading-relaxed mb-8 font-light ${c.style === 'dark' ? 'text-beige/70' : 'text-black/70'}`}>
                   {c.story}
                </p>
                <div className={`pt-6 border-t flex items-center gap-3 ${c.style === 'dark' ? 'border-white/10' : 'border-black/5'}`}>
                   <span className="text-[10px] font-bold uppercase opacity-30 tracking-wider">Stack:</span>
                   <div className="flex flex-wrap gap-2">
                      {c.stack.map((tech, i) => (
                          <span key={i} className={`text-[10px] font-bold px-2 py-1 rounded transition-colors cursor-default border ${c.style === 'dark' ? 'bg-white/10 border-white/10 text-beige' : 'bg-black/5 border-black/5 text-black'}`}>
                            {tech}
                          </span>
                      ))}
                   </div>
                </div>
             </div>

          </div>
        ))}
      </div>

    </div>
  );
};