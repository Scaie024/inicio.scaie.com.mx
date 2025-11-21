import React from 'react';
import {
    CheckCircle2,
    ArrowRight,
    ShieldCheck,
    Zap,
    Database,
    Users,
    TrendingUp,
    Rocket,
    Layers,
    Brain,
    Monitor
} from 'lucide-react';

// --- SVGs (NEW: High Quality Flat Art) ---

const EscalaHeroSVG = ({ className }: { className?: string }) => (
    <svg viewBox="0 0 500 400" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Sky & Clouds */}
        <circle cx="400" cy="80" r="40" fill="#FFD54F" opacity="0.2" className="animate-pulse dark:opacity-10" style={{ animationDuration: '4s' }} />
        <g className="animate-float" style={{ animationDuration: '6s' }}>
            <path d="M50 80 Q70 60 90 80 T130 80" className="stroke-gray-300 dark:stroke-white/20" strokeWidth="4" strokeLinecap="round" />
        </g>
        <g className="animate-float" style={{ animationDuration: '8s', animationDelay: '1s' }}>
            <path d="M350 120 Q370 100 390 120 T430 120" className="stroke-gray-300 dark:stroke-white/20" strokeWidth="4" strokeLinecap="round" />
        </g>

        {/* Mountain Base */}
        <path d="M50 350 L250 100 L450 350 H50Z" className="fill-gray-100 stroke-gray-300 dark:fill-zinc-800 dark:stroke-white/10" strokeWidth="2" />
        <path d="M250 100 L300 180 L200 180 L250 100Z" className="fill-white dark:fill-zinc-700" opacity="0.5" />

        {/* The Path (Animated Draw) */}
        <path
            d="M100 350 Q150 300 180 280 T250 220 T320 160 T380 120"
            className="stroke-black dark:stroke-beige animate-draw"
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray="1000"
            strokeDashoffset="1000"
            style={{ animationDuration: '2.5s' }}
        />

        {/* Milestones (Flags) */}
        <g className="animate-fade-in" style={{ animationDelay: '0.5s' }}>
            <line x1="180" y1="280" x2="180" y2="240" className="stroke-black dark:stroke-beige" strokeWidth="2" />
            <path d="M180 240 L210 250 L180 260" fill="#FFCDD2" className="stroke-black dark:stroke-beige dark:fill-red-900/50" strokeWidth="1" />
        </g>

        <g className="animate-fade-in" style={{ animationDelay: '1.5s' }}>
            <line x1="320" y1="160" x2="320" y2="120" className="stroke-black dark:stroke-beige" strokeWidth="2" />
            <path d="M320 120 L350 130 L320 140" fill="#C8E6C9" className="stroke-black dark:stroke-beige dark:fill-green-900/50" strokeWidth="1" />
        </g>

        {/* Summit Flag */}
        <g className="animate-fade-in" style={{ animationDelay: '2.5s' }}>
            <line x1="380" y1="120" x2="380" y2="60" className="stroke-black dark:stroke-beige" strokeWidth="3" />
            <path d="M380 60 L440 80 L380 100" className="fill-black dark:fill-beige" />
            <text x="390" y="90" className="fill-white dark:fill-black" fontSize="10" fontWeight="bold">GOAL</text>
        </g>

        {/* Characters Climbing */}
        <g className="animate-float" style={{ animationDelay: '2s' }}>
            <circle cx="250" cy="220" r="8" className="fill-black dark:fill-beige" />
            <rect x="244" y="228" width="12" height="18" rx="4" className="fill-black dark:fill-beige" />
        </g>
    </svg>
);

const SupportLevelSVG = ({ level, color }: { level: number, color: string }) => {
    if (level === 0) {
        // Level 0: Chat Bubble
        return (
            <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-lg" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="50" cy="50" r="45" fill={color} opacity="0.2" className="dark:opacity-10" />
                <path d="M25 35 H75 V65 H40 L25 75 V35Z" className="fill-white stroke-black dark:fill-zinc-800 dark:stroke-beige" strokeWidth="2" strokeLinejoin="round" />
                <circle cx="40" cy="50" r="3" className="fill-black dark:fill-beige animate-pulse" />
                <circle cx="50" cy="50" r="3" className="fill-black dark:fill-beige animate-pulse" style={{ animationDelay: '0.2s' }} />
                <circle cx="60" cy="50" r="3" className="fill-black dark:fill-beige animate-pulse" style={{ animationDelay: '0.4s' }} />
            </svg>
        );
    } else if (level === 1) {
        // Level 1: Laptop Remote
        return (
            <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-lg" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="50" cy="50" r="45" fill={color} opacity="0.2" className="dark:opacity-10" />
                <rect x="25" y="30" width="50" height="35" rx="4" className="fill-white stroke-black dark:fill-zinc-800 dark:stroke-beige" strokeWidth="2" />
                <path d="M20 65 H80 L85 75 H15 L20 65Z" className="fill-black dark:fill-beige" />
                <path d="M40 47 Q50 40 60 47" className="stroke-black dark:stroke-beige" strokeWidth="2" strokeLinecap="round" />
                <path d="M35 42 Q50 30 65 42" className="stroke-black dark:stroke-beige" strokeWidth="2" strokeLinecap="round" />
            </svg>
        );
    } else {
        // Level 2: Location Pin
        return (
            <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-lg" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="50" cy="50" r="45" fill={color} opacity="0.2" className="dark:opacity-10" />
                <path d="M20 60 L40 70 L60 60 L80 70 V40 L60 30 L40 40 L20 30 V60Z" className="fill-white stroke-black dark:fill-zinc-800 dark:stroke-beige" strokeWidth="2" strokeLinejoin="round" />
                <path d="M50 20 C40 20 32 28 32 38 C32 52 50 65 50 65 C50 65 68 52 68 38 C68 28 60 20 50 20Z" fill="#FF5252" className="stroke-black dark:stroke-beige" strokeWidth="2" />
                <circle cx="50" cy="38" r="5" fill="white" />
            </svg>
        );
    }
};

// --- COMPONENTS ---

const PrincipleCard = ({ title, icon: Icon, children, color, delay }: any) => (
    <div
        className={`
      bg-white dark:bg-zinc-900 p-8 rounded-[2rem] border border-black/5 dark:border-white/10 shadow-sm 
      hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group
      animate-slide-up
    `}
        style={{ animationDelay: delay }}
    >
        <div className={`
      w-14 h-14 rounded-2xl bg-${color}-50 dark:bg-${color}-900/20 flex items-center justify-center mb-6 
      group-hover:scale-110 group-hover:bg-${color}-100 dark:group-hover:bg-${color}-900/30 transition-all duration-300
    `}>
            <Icon size={28} className={`text-black dark:text-beige group-hover:rotate-12 transition-transform duration-300`} />
        </div>
        <h3 className="font-bold text-xl mb-3 group-hover:text-black dark:group-hover:text-beige text-black dark:text-beige transition-colors">{title}</h3>
        <p className="text-sm text-black/60 dark:text-beige/60 leading-relaxed group-hover:text-black/80 dark:group-hover:text-beige/80 transition-colors">{children}</p>
    </div>
);

const RoadmapStep = ({ number, title, months, children, isLast, delay }: any) => (
    <div className="relative flex gap-8 pb-16 last:pb-0 group animate-slide-up" style={{ animationDelay: delay }}>
        {!isLast && (
            <div className="absolute left-[23px] top-12 bottom-0 w-0.5 bg-black/5 dark:bg-white/5 group-hover:bg-black/20 dark:group-hover:bg-white/20 transition-colors duration-500"></div>
        )}

        <div className="flex-shrink-0">
            <div className="
        w-12 h-12 rounded-full bg-white dark:bg-zinc-900 border-2 border-black dark:border-beige text-black dark:text-beige
        flex items-center justify-center font-display text-xl shadow-lg z-10 relative
        group-hover:bg-black group-hover:text-beige dark:group-hover:bg-beige dark:group-hover:text-black transition-all duration-300 group-hover:scale-110
      ">
                {number}
            </div>
        </div>

        <div className="flex-1 pt-1">
            <div className="flex flex-col md:flex-row md:items-center gap-3 mb-4">
                <h3 className="font-display text-2xl group-hover:translate-x-2 transition-transform duration-300 text-black dark:text-beige">{title}</h3>
                <span className="inline-block px-4 py-1.5 bg-black/5 dark:bg-white/5 rounded-full text-xs font-bold uppercase tracking-wider group-hover:bg-black group-hover:text-beige dark:group-hover:bg-beige dark:group-hover:text-black transition-colors text-black dark:text-beige">
                    {months}
                </span>
            </div>
            <div className="
        bg-white dark:bg-zinc-900 p-8 rounded-[2rem] border border-black/5 dark:border-white/10 shadow-sm 
        text-black/70 dark:text-beige/70 leading-relaxed space-y-3
        group-hover:shadow-xl group-hover:border-black/10 dark:group-hover:border-white/20 transition-all duration-300
      ">
                {children}
            </div>
        </div>
    </div>
);

export const ScalingView: React.FC = () => {
    return (
        <div className="max-w-7xl mx-auto py-12 px-6 md:px-12 pb-40 overflow-hidden">

            {/* HERO SECTION */}
            <div className="grid lg:grid-cols-2 gap-12 items-center mb-24 lg:mb-40 relative">
                {/* Background Blur */}
                <div className="absolute -top-20 -left-20 w-64 h-64 lg:w-96 lg:h-96 bg-blue-100 rounded-full blur-[100px] opacity-30 animate-pulse"></div>

                <div className="space-y-8 lg:space-y-10 relative z-10 order-2 lg:order-1">
                    <div className="inline-flex items-center gap-2 bg-black text-beige dark:bg-beige dark:text-black px-4 py-2 lg:px-5 rounded-full text-[10px] lg:text-xs font-bold uppercase tracking-widest animate-fade-in shadow-lg hover:scale-105 transition-transform cursor-default">
                        <Users size={14} /> Acompañamiento 12 Meses
                    </div>

                    <div className="animate-slide-up">
                        <h1 className="font-display text-5xl md:text-7xl lg:text-9xl tracking-tighter leading-[0.9] text-black dark:text-beige mb-4 lg:mb-6">
                            Escala<span className="text-3xl md:text-5xl lg:text-6xl align-top ml-1 opacity-50">2</span>
                        </h1>

                        <h2 className="text-xl md:text-3xl lg:text-4xl font-light leading-tight text-black/80 dark:text-beige/80 max-w-xl">
                            Tu Aliado Estratégico para Escalar con <span className="font-bold relative inline-block">
                                Tecnología Operativa
                                <span className="absolute bottom-1 left-0 w-full h-2 lg:h-3 bg-yellow-200/50 dark:bg-yellow-900/50 -z-10 skew-x-12"></span>
                            </span> que Realmente Funciona.
                        </h2>
                    </div>

                    <p className="text-lg lg:text-xl text-black/60 dark:text-beige/60 leading-relaxed max-w-xl animate-slide-up delay-100">
                        En scAIe no vendemos "inteligencia artificial mágica". Entregamos herramientas que resuelven problemas reales, fáciles de mantener y que generan dinero.
                    </p>

                    <div className="bg-white/60 dark:bg-zinc-900/60 backdrop-blur-md p-6 lg:p-8 rounded-[2rem] border border-black/5 dark:border-white/10 inline-block animate-slide-up delay-200 hover:shadow-lg transition-shadow w-full md:w-auto">
                        <p className="font-bold text-xs uppercase tracking-widest mb-2 text-black/40 dark:text-beige/40">La Fórmula</p>
                        <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4 text-black dark:text-beige">
                            <span className="font-display text-2xl lg:text-3xl">Escala2</span>
                            <ArrowRight className="text-black/30 dark:text-beige/30 hidden md:block" />
                            <span className="text-black/30 dark:text-beige/30 block md:hidden text-center">↓</span>
                            <span className="text-base lg:text-lg font-medium">Escalamos los dos</span>
                        </div>
                        <p className="text-sm text-black/60 dark:text-beige/60 mt-2">scAIe y tú, caminando de la mano hasta que el proceso quede sólido.</p>
                    </div>
                </div>

                <div className="relative flex justify-center lg:justify-end animate-fade-in delay-300 order-1 lg:order-2 mb-8 lg:mb-0">
                    <div className="absolute inset-0 bg-gradient-to-br from-beige via-white to-transparent rounded-full blur-3xl opacity-50"></div>
                    <EscalaHeroSVG className="w-full max-w-xs md:max-w-md lg:max-w-lg relative z-10 drop-shadow-2xl hover:scale-[1.02] transition-transform duration-700" />
                </div>
            </div>

            {/* PRINCIPLES GRID */}
            <div className="mb-40">
                <div className="text-center mb-20 animate-slide-up">
                    <h2 className="font-display text-5xl mb-6 text-black dark:text-beige">Principios No Negociables</h2>
                    <p className="text-xl text-black/60 dark:text-beige/60 max-w-2xl mx-auto font-light">
                        Reglas de oro que garantizan que la tecnología sirva al negocio, y no al revés.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 px-4">
                    <PrincipleCard title="Tecnología Real" icon={ShieldCheck} color="blue" delay="0ms">
                        Nada de humo. Implementamos herramientas probadas que funcionan en el contexto de una pyme mexicana con presupuesto realista.
                    </PrincipleCard>

                    <PrincipleCard title="Impacto vs. Costo" icon={TrendingUp} color="green" delay="100ms">
                        Prioridad absoluta al ROI. Si una solución cara solo ahorra 2 horas al mes, no la usamos. Buscamos el 80/20.
                    </PrincipleCard>

                    <PrincipleCard title="Open Source First" icon={Database} color="purple" delay="200ms">
                        Preferencia total por herramientas libres o de bajo costo (Odoo, n8n, Postgres, Make). Evitamos licencias mensuales infladas.
                    </PrincipleCard>

                    <PrincipleCard title="Simplicidad Radical" icon={Zap} color="yellow" delay="300ms">
                        La herramienta más simple que resuelva el problema es la correcta. Odiamos la complejidad innecesaria.
                    </PrincipleCard>

                    <PrincipleCard title="Cero Dolores" icon={CheckCircle2} color="red" delay="400ms">
                        El objetivo no es "tener IA", es que el proceso deje de ser un problema y empiece a generar dinero.
                    </PrincipleCard>

                    <div className="bg-black dark:bg-zinc-800 text-beige p-8 rounded-[2rem] shadow-xl flex flex-col justify-center items-center text-center animate-slide-up border border-transparent dark:border-white/10" style={{ animationDelay: '500ms' }}>
                        <Brain size={48} className="mb-4 animate-pulse" />
                        <h3 className="font-bold text-xl mb-2">Tu Cerebro Digital</h3>
                        <p className="text-sm text-beige/70">Construimos el sistema operativo de tu empresa.</p>
                    </div>
                </div>
            </div>

            {/* ROADMAP 12 MONTHS */}
            <div className="mb-40 relative">
                {/* Decorative Line */}
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-transparent via-black/5 dark:via-white/5 to-transparent hidden lg:block left-[50%] -translate-x-1/2"></div>

                <div className="bg-[#F9F9F7] dark:bg-zinc-900 rounded-[3rem] p-8 md:p-20 border border-black/5 dark:border-white/10 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-96 h-96 bg-green-100/50 rounded-full blur-[100px] pointer-events-none"></div>

                    <div className="text-center mb-20 relative z-10 animate-slide-up">
                        <div className="inline-block p-3 rounded-2xl bg-white dark:bg-zinc-800 shadow-sm mb-6">
                            <Rocket size={32} className="text-black dark:text-beige" />
                        </div>
                        <h2 className="font-display text-5xl mb-4 text-black dark:text-beige">Roadmap de 12 Meses</h2>
                        <p className="text-xl text-black/60 dark:text-beige/60">Así avanzamos juntos, paso a paso.</p>
                    </div>

                    <div className="max-w-4xl mx-auto relative z-10">
                        <RoadmapStep number="1" title="SLA & AS-IS" months="Mes 1" delay="0ms">
                            <p className="font-medium text-black dark:text-beige">Definimos el dolor crítico.</p>
                            <p className="text-sm">"¿Cotizamos en 48h y el cliente quiere 4h?", "¿Facturamos con errores?". Mapeamos el proceso tal cual sucede hoy (roles, pasos, desperdicios). Entregable: Diagnóstico + Línea Base.</p>
                        </RoadmapStep>

                        <RoadmapStep number="2" title="Quick Wins" months="Meses 2-3" delay="200ms">
                            <p className="font-medium text-black dark:text-beige">Atacamos lo que sangra con soluciones rápidas.</p>
                            <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm mt-3">
                                <li className="flex items-center gap-2"><CheckCircle2 size={14} /> Formularios anti-duplicados</li>
                                <li className="flex items-center gap-2"><CheckCircle2 size={14} /> Excel auto-actualizable</li>
                                <li className="flex items-center gap-2"><CheckCircle2 size={14} /> Automatizaciones Zapier/Make</li>
                                <li className="flex items-center gap-2"><CheckCircle2 size={14} /> Reglas de validación</li>
                            </ul>
                            <p className="mt-4 font-bold text-green-700 dark:text-green-400 bg-green-50 dark:bg-green-900/20 inline-block px-3 py-1 rounded-lg text-xs">Resultado: Mejoras de 20-40% casi sin gasto.</p>
                        </RoadmapStep>

                        <RoadmapStep number="3" title="Despliegue del Stack" months="Meses 4-8" delay="400ms">
                            <p className="font-medium text-black dark:text-beige">Construcción de la arquitectura definitiva.</p>
                            <div className="grid grid-cols-2 gap-4 mt-4">
                                <div className="bg-white dark:bg-zinc-800 p-4 rounded-xl border border-black/5 dark:border-white/10 text-center hover:scale-105 transition-transform">
                                    <Database size={24} className="mx-auto mb-2 text-black dark:text-beige" />
                                    <span className="text-xs font-bold text-black dark:text-beige">PostgreSQL</span>
                                </div>
                                <div className="bg-white dark:bg-zinc-800 p-4 rounded-xl border border-black/5 dark:border-white/10 text-center hover:scale-105 transition-transform">
                                    <Layers size={24} className="mx-auto mb-2 text-black dark:text-beige" />
                                    <span className="text-xs font-bold text-black dark:text-beige">n8n / Make</span>
                                </div>
                                <div className="bg-white dark:bg-zinc-800 p-4 rounded-xl border border-black/5 dark:border-white/10 text-center hover:scale-105 transition-transform">
                                    <Monitor size={24} className="mx-auto mb-2 text-black dark:text-beige" />
                                    <span className="text-xs font-bold text-black dark:text-beige">Dashboards</span>
                                </div>
                                <div className="bg-white dark:bg-zinc-800 p-4 rounded-xl border border-black/5 dark:border-white/10 text-center hover:scale-105 transition-transform">
                                    <ShieldCheck size={24} className="mx-auto mb-2 text-black dark:text-beige" />
                                    <span className="text-xs font-bold text-black dark:text-beige">Seguridad</span>
                                </div>
                            </div>
                        </RoadmapStep>

                        <RoadmapStep number="4" title="Optimización y Transferencia" months="Meses 9-12" isLast={true} delay="600ms">
                            <p className="font-medium text-black dark:text-beige">El objetivo final es tu autonomía.</p>
                            <p className="text-sm">Ajustamos con datos reales. Documentamos todo (manuales, videos). Capacitamos a tu gente para que operen el sistema sin nosotros.</p>
                        </RoadmapStep>
                    </div>
                </div>
            </div>

            {/* SUPPORT LEVELS */}
            <div className="mb-40">
                <div className="text-center mb-20 animate-slide-up">
                    <h2 className="font-display text-5xl mb-6 text-black dark:text-beige">Soporte "Siempre Cerca"</h2>
                    <p className="text-xl text-black/60 dark:text-beige/60">Nuestro único SLA real: El proceso debe quedar funcionando.</p>
                </div>

                <div className="grid md:grid-cols-3 gap-8 text-center px-4">
                    {[
                        { level: 0, title: "Respuesta Inmediata", desc: "Chat/Llamada con agente especializado.", color: "#E3F2FD" },
                        { level: 1, title: "Acceso Remoto", desc: "Entramos a tu servidor y resolvemos en minutos.", color: "#E8F5E9" },
                        { level: 2, title: "Visita Presencial", desc: "Vamos a tu oficina si es estrictamente necesario.", color: "#FFEBEE" }
                    ].map((item, i) => (
                        <div
                            key={i}
                            className="p-10 rounded-[2.5rem] bg-white dark:bg-zinc-900 border border-black/5 dark:border-white/10 shadow-sm hover:shadow-2xl hover:-translate-y-3 transition-all duration-500 group cursor-default"
                        >
                            <div className="w-24 h-24 mx-auto mb-8 transform group-hover:scale-110 transition-transform duration-500">
                                <SupportLevelSVG level={item.level} color={item.color} />
                            </div>
                            <h3 className="font-bold text-2xl mb-3 text-black dark:text-beige">{item.title}</h3>
                            <p className="text-black/60 dark:text-beige/60 leading-relaxed">{item.desc}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* INVESTMENT SECTION */}
            <div className="bg-black dark:bg-zinc-900 text-beige rounded-[2rem] lg:rounded-[3rem] p-8 md:p-16 lg:p-24 relative overflow-hidden border border-black dark:border-white/10 shadow-2xl group">
                {/* Animated Background */}
                <div className="absolute top-0 right-0 w-[400px] lg:w-[800px] h-[400px] lg:h-[800px] bg-white/5 rounded-full blur-[100px] lg:blur-[150px] -mr-20 lg:-mr-60 -mt-20 lg:-mt-60 pointer-events-none animate-pulse" style={{ animationDuration: '8s' }}></div>
                <div className="absolute bottom-0 left-0 w-[300px] lg:w-[600px] h-[300px] lg:h-[600px] bg-blue-900/20 rounded-full blur-[80px] lg:blur-[120px] -ml-20 lg:-ml-40 -mb-20 lg:-mb-40 pointer-events-none"></div>

                <div className="relative z-10 grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                    <div className="space-y-6 lg:space-y-8">
                        <h2 className="font-display text-4xl md:text-5xl lg:text-7xl mb-4 lg:mb-6 leading-none">Inversión<br />Clara</h2>
                        <p className="text-beige/70 text-lg lg:text-xl font-light leading-relaxed">
                            Todo incluido: diagnóstico, desarrollo, implementación, ajustes, capacitación y soporte.
                        </p>
                        <div className="h-px w-20 bg-beige/20"></div>
                        <p className="text-beige/90 text-base lg:text-lg">
                            Dividido en <strong className="text-white">12 mensualidades sin intereses</strong> para cuidar tu flujo de efectivo.
                        </p>

                        <div className="space-y-4 lg:space-y-5 pt-4">
                            <div className="flex items-center gap-4 group/item">
                                <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-full bg-beige/10 flex items-center justify-center group-hover/item:bg-beige group-hover/item:text-black transition-colors"><CheckCircle2 size={20} className="lg:w-6 lg:h-6" /></div>
                                <span className="text-base lg:text-lg">Sin costos ocultos ni licencias sorpresa.</span>
                            </div>
                            <div className="flex items-center gap-4 group/item">
                                <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-full bg-beige/10 flex items-center justify-center group-hover/item:bg-beige group-hover/item:text-black transition-colors"><ShieldCheck size={20} className="lg:w-6 lg:h-6" /></div>
                                <span className="text-base lg:text-lg">Garantía de satisfacción total.</span>
                            </div>
                        </div>
                    </div>

                    <div className="relative">
                        <div className="absolute inset-0 bg-gradient-to-r from-beige/20 to-white/20 blur-2xl transform rotate-6 scale-105 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>

                        <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-[2rem] lg:rounded-[3rem] p-8 lg:p-12 text-center relative overflow-hidden hover:scale-[1.02] transition-transform duration-500">
                            {/* Shimmer Effect */}
                            <div className="absolute inset-0 -translate-x-full group-hover:animate-shimmer bg-gradient-to-r from-transparent via-white/10 to-transparent z-0"></div>

                            <div className="relative z-10">
                                <p className="text-xs font-bold text-beige/60 uppercase tracking-[0.2em] mb-4 lg:mb-6">Proyecto Completo desde</p>
                                <div className="flex items-center justify-center gap-2 lg:gap-3 mb-4">
                                    <span className="font-display text-6xl lg:text-8xl tracking-tighter">$15,000</span>
                                    <span className="text-xl text-beige/50 text-left leading-none font-light">MXN<br />/ Mes</span>
                                </div>
                                <p className="text-[10px] lg:text-xs text-beige/40 mb-8 lg:mb-10">*Precio varía según complejidad del proceso.</p>

                                <button className="w-full py-4 lg:py-5 bg-beige text-black font-bold text-base lg:text-lg rounded-xl lg:rounded-2xl hover:scale-105 hover:shadow-xl hover:bg-white transition-all duration-300 relative overflow-hidden group/btn">
                                    <span className="relative z-10 flex items-center justify-center gap-2">
                                        Agendar Diagnóstico <ArrowRight size={20} className="group-hover/btn:translate-x-1 transition-transform" />
                                    </span>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* FOOTER SUMMARY */}
            <div className="mt-40 text-center max-w-4xl mx-auto">
                <h3 className="font-display text-4xl mb-8 text-black dark:text-beige">En Resumen</h3>
                <p className="text-2xl text-black/70 dark:text-beige/70 leading-relaxed mb-12 font-light">
                    Escala2 no es un curso, no es un software de caja, no es un experimento.
                    Es <strong className="text-black dark:text-beige font-bold">un año completo trabajando juntos</strong> para que tu proceso deje de ser un problema y se convierta en una ventaja competitiva.
                </p>
                <div className="flex flex-wrap justify-center gap-4 md:gap-8 text-sm font-bold uppercase tracking-widest text-black/30 dark:text-beige/30">
                    <span className="hover:text-black dark:hover:text-beige transition-colors cursor-default">Proceso Autónomo</span>
                    <span className="text-black/10 dark:text-beige/10">•</span>
                    <span className="hover:text-black dark:hover:text-beige transition-colors cursor-default">Herramientas Low-Cost</span>
                    <span className="text-black/10 dark:text-beige/10">•</span>
                    <span className="hover:text-black dark:hover:text-beige transition-colors cursor-default">Equipo Capacitado</span>
                    <span className="text-black/10 dark:text-beige/10">•</span>
                    <span className="hover:text-black dark:hover:text-beige transition-colors cursor-default">Crecimiento Real</span>
                </div>
            </div>

        </div>
    );
};