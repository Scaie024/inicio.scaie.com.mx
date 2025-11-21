import React from 'react';
import { ToolIcon } from '../ToolIcons';
import { Activity, Check, BarChart, Clock, DollarSign, ArrowRight } from 'lucide-react';

export const ScalingView: React.FC = () => {
  
  const roadmap = [
    { phase: "Diagnóstico", months: "Mes 1", title: "SLA & AS-IS", desc: "Mapeo profundo. Identificamos el SLA crítico que falla (ej. 48hrs en cotizar) y establecemos la línea base." },
    { phase: "Estabilización", months: "Mes 2-3", title: "Quick Wins", desc: "Arreglamos lo urgente. Implementamos correcciones manuales y automatizaciones simples para detener el sangrado." },
    { phase: "Ingeniería", months: "Mes 4-8", title: "Despliegue Stack", desc: "Construcción de la arquitectura final. Interconexión de ERPs, CRMs y Agentes en servidores propios." },
    { phase: "Transferencia", months: "Mes 9-12", title: "Optimización", desc: "Refinamiento basado en data real. Capacitación al equipo interno para que tomen control del sistema." }
  ];

  return (
    <div className="max-w-7xl mx-auto py-12 px-6 md:px-12 space-y-24 animate-slide-up pb-40">
      
      {/* Hero Section */}
      <div className="space-y-8">
        <div className="flex items-center gap-4 animate-fade-in">
             <div className="bg-black text-beige text-[10px] font-bold px-4 py-1.5 rounded-full uppercase tracking-wider">Consultoría Integral</div>
             <span className="text-xs font-bold text-black/40 uppercase tracking-wider">Intervención Profunda</span>
        </div>
        <h1 className="font-display text-5xl md:text-7xl lg:text-8xl tracking-tighter leading-[0.9] text-black">
          Escalados<span className="text-black/20">(2)</span>
        </h1>
        <p className="text-lg md:text-xl text-black/80 leading-relaxed max-w-3xl font-light">
          Para empresas que ya operan y tienen dolores de crecimiento.
          <br/>No es un "arreglo rápido". Es un proyecto de <strong>arquitectura empresarial de 12 meses</strong> donde re-diseñamos tu operación para escalar.
        </p>
      </div>

      {/* TECHNICAL VISUALIZATION (The "Before/After" Explained) */}
      <div className="bg-[#F5F5F0] rounded-[3rem] p-10 md:p-16 border border-black/5">
          <div className="text-center mb-12">
             <h2 className="font-display text-3xl md:text-4xl mb-4">Transformación de Arquitectura</h2>
             <p className="text-black/60">Lo que realmente sucede detrás de escena.</p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12 items-center relative">
              {/* BEFORE */}
              <div className="bg-white p-8 rounded-[2rem] border border-black/5 flex flex-col items-center text-center opacity-60 grayscale">
                  <div className="h-40 w-full flex items-center justify-center mb-6 text-black/30">
                      <ToolIcon name="diagram-messy" className="w-full h-full max-w-[200px]" />
                  </div>
                  <h3 className="font-bold text-sm uppercase tracking-widest mb-2">AS-IS (El Problema)</h3>
                  <p className="text-xs text-black/50">Silos de información. Excel como base de datos. Procesos manuales propensos a error humano. Información perdida en correos.</p>
              </div>

              {/* Arrow */}
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 bg-black text-beige w-12 h-12 rounded-full flex items-center justify-center hidden md:flex">
                 <ArrowRight size={20} />
              </div>

              {/* AFTER */}
              <div className="bg-white p-8 rounded-[2rem] border-2 border-black flex flex-col items-center text-center shadow-2xl relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-full h-2 bg-black"></div>
                  <div className="h-40 w-full flex items-center justify-center mb-6 text-black">
                      <ToolIcon name="diagram-clean" className="w-full h-full max-w-[200px]" />
                  </div>
                  <h3 className="font-bold text-sm uppercase tracking-widest mb-2">TO-BE (La Solución)</h3>
                  <p className="text-xs text-black/60">Base de Datos Central (Postgres/Supabase). Orquestación automática (n8n). Tableros de Control en tiempo real.</p>
              </div>
          </div>
      </div>

      {/* Value Proposition: The SLA Obsession */}
      <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
              <h2 className="font-display text-3xl mb-6">El Mecanismo: <br/>Obsesión por el SLA</h2>
              <p className="text-black/70 leading-relaxed mb-6">
                  A diferencia de consultoras que cobran por "horas de asesoría", nosotros trabajamos sobre objetivos métricos. Identificamos un <strong>SLA (Service Level Agreement)</strong> crítico que esté fallando y nuestro objetivo es reducirlo drásticamente.
              </p>
              <div className="bg-white p-6 rounded-2xl border-l-4 border-black shadow-sm">
                  <p className="text-sm font-bold text-black/40 uppercase tracking-wider mb-2">Ejemplo Real</p>
                  <p className="font-display text-xl text-black mb-1">"Tardamos 48 horas en procesar una orden de compra."</p>
                  <div className="flex items-center gap-2 text-black font-bold mt-2">
                      <Activity size={18}/>
                      <span>Meta: Reducir a 4 horas.</span>
                  </div>
              </div>
          </div>
          
          <div className="bg-white border border-black/10 rounded-[2.5rem] p-10 shadow-xl space-y-6">
             <h3 className="font-display text-2xl mb-4">Roadmap de 12 Meses</h3>
             <div className="space-y-6 relative">
                <div className="absolute left-[19px] top-4 bottom-4 w-0.5 bg-black/5"></div>
                {roadmap.map((step, i) => (
                    <div key={i} className="relative flex gap-6 group">
                        <div className="w-10 h-10 bg-white border-2 border-black rounded-full flex items-center justify-center text-[10px] font-bold shrink-0 z-10 group-hover:bg-black group-hover:text-beige transition-colors">
                            {i + 1}
                        </div>
                        <div>
                            <div className="flex justify-between items-baseline mb-1">
                                <h4 className="font-bold text-lg">{step.title}</h4>
                                <span className="text-[10px] font-bold text-black/40 uppercase">{step.months}</span>
                            </div>
                            <p className="text-sm text-black/60 leading-tight">{step.desc}</p>
                        </div>
                    </div>
                ))}
             </div>
          </div>
      </div>

      {/* Pricing Logic Section */}
      <div className="bg-black text-beige rounded-[3rem] p-10 md:p-20 relative overflow-hidden border border-black">
         <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white/5 rounded-full blur-[100px] -mr-32 -mt-32 pointer-events-none"></div>
         
         <div className="relative z-10">
             <div className="text-center max-w-3xl mx-auto mb-16">
                 <h2 className="font-display text-4xl md:text-5xl mb-6">Modelo de Inversión</h2>
                 <p className="text-beige/70 text-lg font-light">
                    Entendemos que una transformación tecnológica es costosa. Por eso, el costo total del proyecto se divide en 12 mensualidades para facilitar tu flujo de efectivo.
                 </p>
             </div>

             <div className="grid md:grid-cols-2 gap-12 items-stretch">
                 {/* The Cost */}
                 <div className="bg-white/10 backdrop-blur-sm border border-white/10 rounded-[2.5rem] p-10 flex flex-col justify-between">
                     <div>
                        <p className="text-xs font-bold text-beige/40 uppercase tracking-widest mb-4">Inversión Base desde</p>
                        <div className="flex items-baseline gap-2 mb-6">
                            <span className="font-display text-6xl md:text-7xl">$12,000</span>
                            <span className="text-xl text-beige/50">MXN / Mes</span>
                        </div>
                        <p className="text-sm text-beige/70 leading-relaxed mb-8">
                            *Precio de entrada. El costo final depende de la <strong>Variable de Complejidad</strong> (Número de empleados, sistemas a integrar y volumen de datos).
                        </p>
                     </div>
                     <div className="space-y-3 border-t border-white/10 pt-6">
                        <div className="flex items-center gap-3 text-sm"><Check size={16} className="text-beige"/> <span>Diagnóstico Inicial Incluido</span></div>
                        <div className="flex items-center gap-3 text-sm"><Check size={16} className="text-beige"/> <span>Ingeniería de Procesos</span></div>
                        <div className="flex items-center gap-3 text-sm"><Check size={16} className="text-beige"/> <span>Infraestructura Docker</span></div>
                     </div>
                 </div>

                 {/* The ROI Logic */}
                 <div className="bg-beige text-black rounded-[2.5rem] p-10 flex flex-col justify-center">
                     <h3 className="font-display text-3xl mb-4">Estrategia "Open Source Offset"</h3>
                     <p className="text-black/70 leading-relaxed mb-8">
                         ¿Cómo se paga esto solo?
                         <br/><br/>
                         Reemplazamos licencias costosas (SaaS) con tecnología propia. Ese ahorro mensual cubre gran parte de nuestra ingeniería.
                     </p>
                     
                     <div className="bg-white p-6 rounded-2xl shadow-sm border border-black/5">
                        <div className="flex justify-between items-center mb-2">
                            <span className="text-[10px] font-bold uppercase text-black/40">Costo Tradicional (Licencias)</span>
                            <span className="text-[10px] font-bold uppercase text-black">Modelo scAIe</span>
                        </div>
                        <div className="w-full bg-gray-200 h-3 rounded-full overflow-hidden flex">
                            <div className="w-[30%] bg-black/20"></div>
                            <div className="w-[70%] bg-black"></div>
                        </div>
                        <div className="flex justify-between mt-2 text-[9px] font-bold uppercase tracking-wider">
                             <span className="text-black/40">Renta Pasiva</span>
                             <span className="text-black">Ingeniería Activa</span>
                        </div>
                     </div>
                 </div>
             </div>
         </div>
      </div>

    </div>
  );
};