import React from 'react';
import { Clock, CheckCircle2, ArrowRight, Target, XCircle, Laptop } from 'lucide-react';

export const WorkshopView: React.FC = () => {
  
  const agenda = [
    { time: "00:00 - 00:30", title: "Mindset & Diagnóstico", desc: "La Brecha Digital. Por qué fallan las implementaciones. Identificación de 'Low Hanging Fruits' en tu operación." },
    { time: "00:30 - 01:15", title: "Ingeniería de Prompts Avanzada", desc: "Estructuras Chain-of-Thought y Few-Shot Prompting. Cómo hacer que la IA siga reglas de negocio estrictas." },
    { time: "01:15 - 02:00", title: "Build en Vivo (n8n)", desc: "Construcción desde cero de un agente que lee correos, extrae datos de PDFs adjuntos y los guarda en Excel/Google Sheets." }
  ];

  return (
    <div className="max-w-7xl mx-auto py-12 px-6 md:px-12 animate-slide-up pb-40 space-y-24">
      
      {/* 1. Hero Section */}
      <div className="space-y-8 border-b border-black/10 pb-16">
        <div className="flex items-center gap-4 animate-fade-in">
             <div className="bg-black text-beige text-[10px] font-bold px-4 py-1.5 rounded-full uppercase tracking-wider">Educación Ejecutiva</div>
             <span className="text-xs font-bold text-black/40 uppercase tracking-wider">Transferencia de Capacidades</span>
        </div>
        <h1 className="font-display text-5xl md:text-7xl lg:text-8xl tracking-tighter leading-[0.9] text-black">
          Workshop <br/>"Sé más eficiente"
        </h1>
        <p className="text-lg md:text-xl text-black/80 leading-relaxed max-w-2xl font-light">
          Muchas empresas tienen miedo a "contratar" IA, pero quieren "aprender" IA.
          <br/>Este no es un curso teórico. Es un taller diseñado para <strong>reducir la brecha entre personal Junior y Senior</strong>.
        </p>
      </div>

      {/* 2. The Mission */}
      <div className="bg-[#F5F5F0] rounded-[3rem] p-10 md:p-16 border border-black/5">
          <div className="max-w-3xl">
             <h2 className="font-display text-3xl mb-6">La Misión</h2>
             <p className="text-lg font-light leading-relaxed mb-8">
                 Enseñamos cómo una persona con poca experiencia puede usar herramientas de IA para redactar, analizar datos o gestionar correos <strong>al nivel de un experto con años de carrera</strong>.
             </p>
             <div className="flex flex-col md:flex-row gap-6">
                 <div className="bg-white p-6 rounded-2xl shadow-sm flex-1">
                     <p className="font-bold text-sm mb-2">El Problema</p>
                     <p className="text-xs text-black/60">Personal operativo saturado con tareas repetitivas (resumir juntas, redactar correos legales, limpiar Excels).</p>
                 </div>
                 <div className="bg-black text-beige p-6 rounded-2xl shadow-sm flex-1">
                     <p className="font-bold text-sm mb-2">El Resultado scAIe</p>
                     <p className="text-xs text-beige/60">Asistentes con herramientas instaladas en sus propios equipos y sabiendo usarlas para tareas reales desde el día 1.</p>
                 </div>
             </div>
          </div>
      </div>

      {/* 3. Agenda Section */}
      <div className="grid lg:grid-cols-2 gap-20 items-start">
        
        <div className="space-y-12">
           <h3 className="font-display text-3xl md:text-4xl tracking-tight text-black">Agenda Intensiva</h3>
           <div className="relative border-l-2 border-black/10 ml-4 space-y-12">
              {agenda.map((slot, i) => (
                 <div key={i} className="relative pl-10 group">
                    <div className="absolute -left-[9px] top-1 w-4 h-4 bg-beige border-4 border-black rounded-full group-hover:scale-125 transition-transform"></div>
                    <span className="text-[10px] font-bold text-black/50 uppercase tracking-wider bg-black/5 px-2 py-1 rounded mb-2 inline-block">{slot.time}</span>
                    <h4 className="font-display text-xl text-black mb-2 group-hover:text-black transition-colors underline decoration-transparent group-hover:decoration-black/30">{slot.title}</h4>
                    <p className="text-sm text-black/60 leading-relaxed">{slot.desc}</p>
                 </div>
              ))}
           </div>
        </div>

        {/* Target Audience */}
        <div className="space-y-8">
            <div className="bg-white border border-black/10 rounded-[2.5rem] p-10 shadow-lg">
                <h3 className="font-display text-2xl mb-6 flex items-center gap-2"><Target className="text-black"/> ¿Para quién es?</h3>
                <ul className="space-y-4">
                    <li className="flex gap-3 items-start text-sm text-black/70">
                        <CheckCircle2 className="shrink-0 text-black" size={18}/>
                        <span><strong>Dueños de PyME</strong> cansados de ser el 'cuello de botella' operativo.</span>
                    </li>
                    <li className="flex gap-3 items-start text-sm text-black/70">
                        <CheckCircle2 className="shrink-0 text-black" size={18}/>
                        <span><strong>Gerentes</strong> que quieren reducir carga administrativa de sus equipos.</span>
                    </li>
                </ul>
                <div className="mt-8 pt-6 border-t border-black/5">
                    <h4 className="font-bold text-sm mb-2 flex items-center gap-2"><XCircle size={16}/> No es para:</h4>
                    <p className="text-xs text-black/50">Buscadores de dinero rápido o perfiles puramente académicos sin interés en la ejecución técnica.</p>
                </div>
            </div>
        </div>

      </div>

      {/* 4. Pricing CTA */}
      <div className="relative">
        <div className="bg-white text-black rounded-[2.5rem] overflow-hidden flex flex-col lg:flex-row shadow-lg border border-black/10 group hover:border-black transition-all duration-500">
           
           {/* Left Side */}
           <div className="p-10 md:p-16 flex-1 space-y-8 border-b lg:border-b-0 lg:border-r border-black/5">
              <h3 className="font-display text-4xl md:text-5xl tracking-tight">Empoderamiento Tecnológico</h3>
              <p className="text-black/60 max-w-md leading-relaxed">
                 No es un gasto, es una actualización de software para el cerebro de tu equipo.
              </p>
              <div className="flex gap-8 pt-4">
                 <div className="bg-black/5 px-4 py-2 rounded-xl">
                    <div className="flex items-center gap-2 mb-1 text-black/50">
                        <Clock size={14}/>
                        <p className="text-[10px] font-bold uppercase tracking-widest">Duración</p>
                    </div>
                    <p className="text-lg font-bold">2.5 Horas</p>
                 </div>
                 <div className="bg-black/5 px-4 py-2 rounded-xl">
                    <div className="flex items-center gap-2 mb-1 text-black/50">
                        <Laptop size={14}/>
                        <p className="text-[10px] font-bold uppercase tracking-widest">Formato</p>
                    </div>
                    <p className="text-lg font-bold">Zoom Live</p>
                 </div>
              </div>
           </div>

           {/* Right Side (Price) */}
           <div className="p-10 md:p-16 w-full lg:w-[400px] flex flex-col justify-center items-center text-center bg-[#F5F5F0]">
              <span className="text-[10px] font-bold uppercase bg-black text-beige px-4 py-1.5 rounded-full mb-6 tracking-widest shadow-lg">Inversión</span>
              <p className="font-display text-7xl tracking-tighter mb-2">$5,000</p>
              <p className="text-base text-black/40 mb-10 uppercase tracking-widest font-bold text-[10px]">MXN + IVA</p>
              <button className="w-full bg-black text-beige font-bold py-5 rounded-[1.5rem] hover:scale-105 transition-transform flex items-center justify-center gap-3 text-sm uppercase tracking-wide shadow-2xl">
                Ver Próxima Fecha <ArrowRight size={18}/>
              </button>
           </div>
        </div>
      </div>

    </div>
  );
};