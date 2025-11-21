import React from 'react';
import { ToolIcon } from '../ToolIcons';
import { Shield, ArrowRight, Ticket, Check, Box, Zap, Calendar, CreditCard, FileText, Target, Cpu, HardDrive, Wifi } from 'lucide-react';

export const AgentView: React.FC = () => {
  
  const ctaTypes = [
    {
      icon: Calendar,
      title: "Modo Agenda",
      target: "Servicios Profesionales",
      desc: "El Agente resuelve dudas y gestiona tu calendario para asegurar la cita.",
      example: "Ideal para: Dentistas, Abogados, Clínicas.",
      style: "bg-white text-black border-black/10"
    },
    {
      icon: CreditCard,
      title: "Modo Pagos",
      target: "Comercio Rápido",
      desc: "Entrega fichas técnicas, maneja objeciones y envía links de pago directo (Stripe/MercadoPago).",
      example: "Ideal para: Info-productos, Promociones.",
      style: "bg-black text-beige border-black"
    },
    {
      icon: FileText,
      title: "Modo Calificación",
      target: "Ventas B2B / High-Ticket",
      desc: "Filtra curiosos. Guía al usuario a llenar un formulario para entregar un lead limpio a tu equipo.",
      example: "Ideal para: Inmobiliarias, Seguros, Proyectos.",
      style: "bg-white text-black border-black/10"
    }
  ];

  return (
    <div className="max-w-7xl mx-auto py-12 px-6 md:px-12 space-y-24 animate-slide-up pb-40">
      
      {/* Hero Section */}
      <div className="space-y-8 border-b border-black/10 pb-16">
        <div className="flex items-center gap-4 animate-fade-in">
             <div className="bg-black text-beige text-[10px] font-bold px-4 py-1.5 rounded-full uppercase tracking-wider">Producto Tangible</div>
             <span className="text-xs font-bold text-black/40 uppercase tracking-wider">Propiedad del Cliente</span>
        </div>
        <h1 className="font-display text-5xl md:text-7xl lg:text-8xl tracking-tighter leading-[0.9] text-black">
          Tu Máquina de <br/>
          <span className="text-black/30">Conversión.</span>
        </h1>
        <p className="text-lg md:text-xl text-black/80 leading-relaxed max-w-3xl font-light mt-6">
          Agente+ Suite no es una "asesoría" abstracta. 
          <strong> Es un PRODUCTO.</strong> <br/>
          Al igual que compras una máquina para manufactura, aquí adquieres un activo físico diseñado para recibir tráfico bruto y convertirlo en dinero.
        </p>
      </div>

      {/* SECTION: The Hardware (The Black Box) Visualized */}
      <div className="bg-[#F5F5F0] rounded-[3rem] p-10 border border-black/5">
         <div className="flex flex-col md:flex-row items-center gap-12">
             <div className="flex-1">
                 <h2 className="font-display text-3xl mb-6">"La Caja Negra"</h2>
                 <p className="text-black/70 leading-relaxed mb-8">
                     Te entregamos un servidor físico. No dependes de la nube de otros. Tus datos viven en tu oficina, protegidos y sin costos mensuales de renta de servidor.
                 </p>
                 <div className="space-y-4">
                     <div className="flex items-center gap-4 bg-white p-4 rounded-xl border border-black/5 shadow-sm">
                         <Cpu className="text-black opacity-50"/>
                         <div>
                             <p className="text-[10px] font-bold uppercase tracking-widest">Procesador</p>
                             <p className="font-bold">Intel Alder Lake N95 Quad Core</p>
                         </div>
                     </div>
                     <div className="flex items-center gap-4 bg-white p-4 rounded-xl border border-black/5 shadow-sm">
                         <HardDrive className="text-black opacity-50"/>
                         <div>
                             <p className="text-[10px] font-bold uppercase tracking-widest">Memoria</p>
                             <p className="font-bold">8GB RAM + 256GB SSD M.2</p>
                         </div>
                     </div>
                     <div className="flex items-center gap-4 bg-white p-4 rounded-xl border border-black/5 shadow-sm">
                         <Wifi className="text-black opacity-50"/>
                         <div>
                             <p className="text-[10px] font-bold uppercase tracking-widest">Conectividad</p>
                             <p className="font-bold">WiFi Dual Band + Gigabit LAN</p>
                         </div>
                     </div>
                 </div>
             </div>
             
             {/* The Visual Diagram */}
             <div className="flex-1 w-full flex justify-center">
                 <div className="relative w-full max-w-md aspect-video bg-white rounded-xl shadow-xl border border-black/10 flex items-center justify-center p-8 group">
                     <div className="absolute top-0 left-0 w-full h-1 bg-black opacity-10"></div>
                     <ToolIcon name="hardware-mini-pc" className="w-full h-auto text-black group-hover:scale-105 transition-transform duration-500"/>
                     <div className="absolute bottom-4 right-4 text-[10px] font-mono text-black/30">SC-AIE-HARDWARE-V1</div>
                 </div>
             </div>
         </div>
      </div>

      {/* SECTION 1: THE LOGIC (Flow & CTA) */}
      <div className="space-y-12">
          <div className="flex flex-col md:flex-row justify-between items-end gap-6">
            <h2 className="font-display text-4xl max-w-xl">La Misión: Obsesión por el CTA</h2>
            <p className="text-sm text-black/60 max-w-md text-right">El Agente no charla por charlar. Su programación lo obliga a llevar al usuario al <strong>Call to Action</strong> que tú elijas.</p>
          </div>

          {/* The Flow Visual */}
          <div className="bg-white p-8 rounded-[2.5rem] flex flex-col md:flex-row items-center justify-between gap-8 border border-black/5 shadow-lg">
              <div className="text-center">
                  <div className="w-16 h-16 bg-[#F5F5F0] rounded-2xl flex items-center justify-center shadow-sm mx-auto mb-4 border border-black/5">
                      <Zap size={24} className="text-black"/>
                  </div>
                  <p className="font-bold text-sm uppercase tracking-wider">1. Recepción</p>
                  <p className="text-xs text-black/50 mt-1">WhatsApp, Web, FB</p>
              </div>
              <ArrowRight className="text-black/20 rotate-90 md:rotate-0"/>
              <div className="text-center">
                  <div className="w-16 h-16 bg-black text-beige rounded-2xl flex items-center justify-center shadow-xl mx-auto mb-4 relative">
                      <ToolIcon name="n8n" className="w-8 h-8"/>
                      <div className="absolute -top-2 -right-2 bg-beige text-black text-[8px] px-2 py-0.5 rounded-full font-bold">AI</div>
                  </div>
                  <p className="font-bold text-sm uppercase tracking-wider">2. Entendimiento</p>
                  <p className="text-xs text-black/50 mt-1">Análisis con LLMs</p>
              </div>
              <ArrowRight className="text-black/20 rotate-90 md:rotate-0"/>
              <div className="text-center">
                  <div className="w-16 h-16 bg-white text-black border-2 border-black rounded-2xl flex items-center justify-center shadow-none mx-auto mb-4">
                      <Target size={24}/>
                  </div>
                  <p className="font-bold text-sm uppercase tracking-wider">3. Conversión</p>
                  <p className="text-xs text-black/50 mt-1">Ejecución del CTA</p>
              </div>
          </div>

          {/* CTA Selector Cards - STRICT BEIGE/BLACK */}
          <div className="grid md:grid-cols-3 gap-6">
              {ctaTypes.map((type, i) => (
                  <div key={i} className={`p-8 rounded-[2rem] border ${type.style} hover:shadow-lg transition-shadow flex flex-col`}>
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 shadow-sm ${type.style === 'bg-black text-beige border-black' ? 'bg-white/10' : 'bg-black/5'}`}>
                          <type.icon size={20} className="opacity-100"/>
                      </div>
                      <h3 className="font-display text-xl mb-2">{type.title}</h3>
                      <p className="text-[10px] font-bold uppercase tracking-widest opacity-60 mb-4">{type.target}</p>
                      <p className="text-sm opacity-80 mb-8 leading-relaxed flex-1">{type.desc}</p>
                      <div className={`text-[10px] font-bold inline-block px-3 py-1 rounded-lg border ${type.style === 'bg-black text-beige border-black' ? 'bg-white/10 border-white/10' : 'bg-black/5 border-black/5'}`}>
                          {type.example}
                      </div>
                  </div>
              ))}
          </div>
      </div>

      {/* SECTION 2: THE ASSET (What do I get?) */}
      <div className="bg-black text-beige rounded-[3rem] p-10 md:p-16 relative overflow-hidden border border-black shadow-2xl">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-white/5 rounded-full blur-[100px] -mr-40 -mt-40 pointer-events-none"></div>
          
          <div className="relative z-10 grid lg:grid-cols-2 gap-16">
              <div>
                  <h2 className="font-display text-4xl md:text-5xl mb-6">Paquete Llave en Mano</h2>
                  <p className="text-beige/70 text-lg font-light mb-10">
                      No necesitas configurar nada. La caja llega, se conecta a la luz y al internet, y empieza a trabajar.
                  </p>
                  
                  <div className="space-y-8">
                      {/* Deliverable 1 */}
                      <div className="flex gap-6 group">
                          <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center shrink-0 group-hover:bg-white group-hover:text-black transition-colors border border-white/10">
                              <Box size={20}/>
                          </div>
                          <div>
                              <h3 className="font-bold text-lg mb-1">1. El Hub Físico</h3>
                              <p className="text-sm text-beige/60 leading-relaxed">
                                  Mini PC configurada (Win 11 Pro). Soberanía total.
                              </p>
                          </div>
                      </div>

                      {/* Deliverable 2 */}
                      <div className="flex gap-6 group">
                          <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center shrink-0 group-hover:bg-white group-hover:text-black transition-colors border border-white/10">
                              <ToolIcon name="n8n" className="w-6 h-6"/>
                          </div>
                          <div>
                              <h3 className="font-bold text-lg mb-1">2. Suite de Software</h3>
                              <p className="text-sm text-beige/60 leading-relaxed">
                                  <strong>n8n</strong> (Cerebro), <strong>Chatwoot</strong> (Omnicanalidad) y <strong>Twenty</strong> (CRM). Todo local.
                              </p>
                          </div>
                      </div>

                      {/* Deliverable 3 */}
                      <div className="flex gap-6 group">
                          <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center shrink-0 group-hover:bg-white group-hover:text-black transition-colors border border-white/10">
                              <Ticket size={20}/>
                          </div>
                          <div>
                              <h3 className="font-bold text-lg mb-1">3. Garantía de Éxito</h3>
                              <p className="text-sm text-beige/60 leading-relaxed">
                                  Manual de operación + <strong>10 Tickets de Soporte</strong> para ajustes finos post-entrega.
                              </p>
                          </div>
                      </div>
                  </div>
              </div>

              {/* Pricing Card */}
              <div className="flex items-center justify-center">
                  <div className="bg-beige text-black p-10 rounded-[2.5rem] w-full max-w-md shadow-[0_0_50px_rgba(255,255,255,0.1)] relative overflow-hidden">
                      
                      <p className="text-xs font-bold uppercase tracking-widest text-black/40 mb-4">Inversión Única</p>
                      <div className="flex items-baseline gap-2 mb-2">
                          <span className="font-display text-6xl tracking-tighter">$15,000</span>
                          <span className="font-bold text-black/40">MXN</span>
                      </div>
                      <p className="text-xs text-black/60 mb-8 font-medium">Hardware incluido + Envío a todo México</p>

                      <div className="space-y-3 border-t border-black/10 pt-6 mb-8">
                          <div className="flex items-center justify-between text-sm">
                              <span className="text-black/70">Hardware Mini PC</span>
                              <Check size={16} className="text-black"/>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                              <span className="text-black/70">Agente Entrenado</span>
                              <Check size={16} className="text-black"/>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                              <span className="text-black/70">1 Año de Garantía</span>
                              <Check size={16} className="text-black"/>
                          </div>
                      </div>

                      <button className="w-full bg-black text-beige font-bold py-4 rounded-xl hover:scale-[1.02] transition-transform shadow-xl">
                          Ordenar Mi Agente
                      </button>
                      
                      <div className="mt-6 pt-4 border-t border-black/5 text-center">
                           <p className="text-[10px] uppercase tracking-widest font-bold text-black/40 mb-1">Opción BYOD</p>
                           <p className="text-xs text-black/60 leading-tight">
                               ¿Ya tienes servidor (Win11/8GB)?<br/>
                               Solo software + Configuración: <span className="font-bold text-black underline decoration-black/30">$12,000 MXN</span>
                           </p>
                      </div>
                  </div>
              </div>
          </div>
      </div>

    </div>
  );
};