import React, { useState } from 'react';
import {
    TrendingUp,
    ArrowRight,
    CheckCircle2,
    X,
    ShoppingBag,
    FileText,
    Stethoscope,
    GraduationCap,
    Factory,
    Megaphone,
    Monitor,
    Truck,
    Hotel,
    PenTool,
    Zap,
    Quote,
    Star
} from 'lucide-react';

// --- TYPES ---
interface CaseStudy {
    id: number;
    industry: string;
    icon: any;
    client: string;
    size: string;
    product: string;
    highlight: string; // The "star" result for the card
    before: {
        problem: string;
        metric: string;
        desc: string;
    };
    solution: {
        title: string;
        desc: string;
        stack: string[];
    };
    today: {
        result: string;
        metric: string;
        desc: string;
    };
    testimonial: {
        quote: string;
        author: string;
    };
}

export const SuccessCasesView: React.FC = () => {
    const [selectedCase, setSelectedCase] = useState<CaseStudy | null>(null);

    const cases: CaseStudy[] = [
        {
            id: 1,
            industry: "E-commerce",
            icon: ShoppingBag,
            client: "Tienda de Ropa Online",
            size: "48 personas",
            product: "Agente +",
            highlight: "Recuperé la inversión en 38 días",
            before: {
                problem: "Saturación y Abandono",
                metric: "38 min respuesta",
                desc: "320 mensajes diarios en WhatsApp/IG. 34% abandono de carrito. 3 personas full-time solo contestando."
            },
            solution: {
                title: "Agente + Mini PC Intel N95",
                desc: "Chatwoot + WhatsApp API + IG. n8n con 18 workflows (stock, envío, tallas). RAG Gemini 1.5 Flash + Supabase (720 FAQs). Redis caching. Twenty CRM.",
                stack: ["Chatwoot", "n8n", "Gemini 1.5", "Supabase", "Redis", "Twenty"]
            },
            today: {
                result: "Ventas Automáticas",
                metric: "47 seg respuesta",
                desc: "96% consultas automáticas. Abandono bajó al 11%. +28% ticket promedio por up-selling."
            },
            testimonial: {
                quote: "Recuperé la inversión del Agente + en 38 días. Hoy mis vendedoras cierran en lugar de contestar ‘¿ya llegó mi paquete?’.",
                author: "Dueño de Tienda"
            }
        },
        {
            id: 2,
            industry: "Finanzas",
            icon: FileText,
            client: "Despacho Contable",
            size: "21 contadores + 6 admin",
            product: "Workshop + Prompt Library",
            highlight: "Capacidad aumentó 42%",
            before: {
                problem: "Cuello de Botella en Revisiones",
                metric: "9.2h/cliente",
                desc: "Conciliación mensual lenta. Errores humanos 11-14%. Juniors no entregaban sin revisión senior."
            },
            solution: {
                title: "Workshop + Repositorio Privado",
                desc: "57 prompts validados (IVA, ISR, CFDI). Script Google Sheets (SAT -> Borrador). Flujo Gemini -> Contabilidad. Bot Slack RAG LISR.",
                stack: ["Prompts", "Google Sheets", "Gemini", "Slack Bot", "RAG"]
            },
            today: {
                result: "Eficiencia Extrema",
                metric: "1.4h/cliente",
                desc: "Errores <1.8%. Juniors entregan 70% sin revisión. Ahorro anual proyectado: $1,840,000 MXN."
            },
            testimonial: {
                quote: "Lo que más me sorprendió es que los contadores senior ahora tienen tiempo de vender servicios de consultoría fiscal en lugar de estar corrigiendo Excel.",
                author: "Socio Director"
            }
        },
        {
            id: 3,
            industry: "Salud",
            icon: Stethoscope,
            client: "Clínica Médica",
            size: "15 empleados",
            product: "Escala2 Completo",
            highlight: "+$1.95M MXN Ingresos Anuales",
            before: {
                problem: "Pérdida por No-Shows",
                metric: "38% No-Shows",
                desc: "Recepcionista saturada (180 llamadas/día). Ingresos perdidos ~$180,000 MXN mensuales por citas vacías."
            },
            solution: {
                title: "Transformación 12 Meses",
                desc: "Diagnóstico OPT. Quick wins (SMS/WA). Agente médico WA + Calendar + Supabase. Dashboard Metabase.",
                stack: ["Agente Médico", "Google Calendar", "Supabase", "Metabase"]
            },
            today: {
                result: "Clínica Autónoma",
                metric: "6% No-Shows",
                desc: "87% citas agendadas auto. Recepcionista ahora coordina y hace up-selling. +$1,950,000 MXN recuperados.",

            },
            testimonial: {
                quote: "Pasé de tener miedo a la tecnología a que mi clínica funcione aunque yo no esté.",
                author: "Doctora Dueña"
            }
        },
        {
            id: 4,
            industry: "EdTech",
            icon: GraduationCap,
            client: "Plataforma de Cursos",
            size: "32 profesores",
            product: "Workshop + Seguimiento",
            highlight: "Ingresos +340%",
            before: {
                problem: "Producción de Cursos Lenta",
                metric: "4.5h prep/clase",
                desc: "Calificación media 7.6/10. Solo 2 cursos nuevos al año. Profesores saturados."
            },
            solution: {
                title: "Ecosistema de Contenido IA",
                desc: "85 prompts educativos. Flujo: PDF -> Gemini -> Quiz -> Gamma (slides) -> HeyGen (video). Canal de actualizaciones.",
                stack: ["Gamma", "HeyGen", "Gemini", "Prompts"]
            },
            today: {
                result: "Fábrica de Cursos",
                metric: "42 min/clase",
                desc: "Calificación 9.5/10. 11 cursos nuevos en 10 meses. Profesores compiten por lanzar más.",
            },
            testimonial: {
                quote: "Mis profesores ahora compiten por quién lanza más cursos, no por quién tiene menos clases.",
                author: "CEO"
            }
        },
        {
            id: 5,
            industry: "Manufactura",
            icon: Factory,
            client: "Fábrica de Alimentos",
            size: "41 personas",
            product: "Agente + Industrial",
            highlight: "Ahorro $620k MXN/año",
            before: {
                problem: "Desperdicio y Errores",
                metric: "21.8% Desperdicio",
                desc: "Inventario manual en Excel. Errores de stock del 18%. Descontrol en insumos."
            },
            solution: {
                title: "IoT + Agente Industrial",
                desc: "Mini PC reforzada + UPS. 4 balanzas Modbus. Supabase + Redis real-time. Agente Telegram stock crítico + Orden compra auto.",
                stack: ["IoT Modbus", "Supabase", "Redis", "Telegram", "Dashboard"]
            },
            today: {
                result: "Control Total",
                metric: "3.7% Desperdicio",
                desc: "Ahorro $620,000 MXN en harina/azúcar. Errores stock 0.9%. Gerente solo confirma órdenes.",
            },
            testimonial: {
                quote: "Por primera vez en 15 años sé exactamente cuánto tengo de cada ingrediente a las 8:00 am.",
                author: "Gerente de Producción"
            }
        },
        {
            id: 6,
            industry: "Marketing",
            icon: Megaphone,
            client: "Agencia Digital",
            size: "19 personas",
            product: "Workshop + Repositorio",
            highlight: "Ingresos +218%",
            before: {
                problem: "Propuestas Lentas",
                metric: "5.2h/propuesta",
                desc: "Tasa de cierre 26%. Juniors solo investigaban, no hacían propuestas. Cuello de botella creativo."
            },
            solution: {
                title: "Flujo Creativo IA",
                desc: "63 prompts (estrategia, copy, medios). Flujo Notion + Gemini -> Propuesta 90% lista. Revisión humana del 10% final.",
                stack: ["Notion", "Gemini", "Prompts", "Estrategia"]
            },
            today: {
                result: "Escalabilidad",
                metric: "52 min/propuesta",
                desc: "Tasa de cierre 54%. Juniors lideran cuentas de $300k. Agencia creció 218% en 14 meses.",
            },
            testimonial: {
                quote: "La IA no me quitó creatividad, me quitó lo aburrido.",
                author: "Director Creativo"
            }
        },
        {
            id: 7,
            industry: "Retail",
            icon: Monitor,
            client: "Tienda Electrónicos",
            size: "14 personas",
            product: "Escala2",
            highlight: "Sello 'Mejor Vendedor' ML",
            before: {
                problem: "Quejas y Devoluciones",
                metric: "28h Respuesta",
                desc: "Reseñas 3.7 estrellas. Devoluciones mal gestionadas (22%). Soporte lento."
            },
            solution: {
                title: "RMA Automatizado",
                desc: "Proceso RMA mapeado. Agente con acceso a ML, Shopify. Reembolsos auto Stripe. Dashboard satisfacción.",
                stack: ["MercadoLibre API", "Shopify", "Stripe", "Agente RMA"]
            },
            today: {
                result: "Excelencia en Servicio",
                metric: "3.8 min Respuesta",
                desc: "Reseñas 4.9 estrellas. Devoluciones bien gestionadas 98%. Recompra +41%.",
            },
            testimonial: {
                quote: "Mercado Libre nos dio sello ‘Mejor vendedor’ gracias al tiempo de respuesta.",
                author: "Dueño"
            }
        },
        {
            id: 8,
            industry: "Logística",
            icon: Truck,
            client: "Empresa de Paquetería",
            size: "35 conductores",
            product: "Agente +",
            highlight: "0 Accidentes en 9 Meses",
            before: {
                problem: "Riesgo y Saturación",
                metric: "200 llamadas/día",
                desc: "Clientes preguntando ubicación. Conductores contestando al manejar -> accidentes y multas."
            },
            solution: {
                title: "Logística Conectada",
                desc: "GPS flotilla integrado. Redis ubicación real-time. Respuesta auto WA con mapa y ETA exacta.",
                stack: ["GPS", "Redis", "WhatsApp API", "Mapas"]
            },
            today: {
                result: "Seguridad y Ventas",
                metric: "Llamadas ↓81%",
                desc: "0 accidentes. Ganaron contrato con e-commerce grande por 'mejor experiencia de entrega'.",
            },
            testimonial: {
                quote: "Ganaron contrato con empresa de e-commerce grande por “mejor experiencia de entrega”",
                author: "Resultado Clave"
            }
        },
        {
            id: 9,
            industry: "Hospitality",
            icon: Hotel,
            client: "Hotel Boutique",
            size: "22 personas",
            product: "Escala2",
            highlight: "Ocupación 91%",
            before: {
                problem: "Comisiones Altas",
                metric: "25% Comisiones",
                desc: "75% reservas por Booking/Expedia. Ocupación media 66%. Dependencia de terceros."
            },
            solution: {
                title: "Motor de Reservas Directo",
                desc: "Agente multicanal (Web, WA, IG, FB). Motor reservas Stripe. RAG preferencias huéspedes. Upselling auto.",
                stack: ["Stripe", "RAG", "Omnicanal", "Upselling"]
            },
            today: {
                result: "Rentabilidad Máxima",
                metric: "68% Directas",
                desc: "Ocupación subió a 91%. +44% ingreso por upselling (cenas, tours).",
            },
            testimonial: {
                quote: "Por primera vez gano más dinero durmiendo que despierto.",
                author: "Gerente"
            }
        },
        {
            id: 10,
            industry: "Arquitectura",
            icon: PenTool,
            client: "Firma de Arquitectos",
            size: "16 personas",
            product: "Workshop + Seguimiento",
            highlight: "Facturación +56%",
            before: {
                problem: "Burocracia Técnica",
                metric: "7-9h memoria",
                desc: "Propuestas tardaban 8-12 días. Perdían concursos por falta de tiempo."
            },
            solution: {
                title: "Arquitectura Generativa",
                desc: "72 prompts (memorias, áreas, honorarios, normas). Integración AutoCAD -> Datos -> IA. Canal novedades.",
                stack: ["AutoCAD", "Prompts", "IA Análisis"]
            },
            today: {
                result: "Velocidad Competitiva",
                metric: "38 min memoria",
                desc: "Propuestas en 36-48h. Ganaron 5 concursos públicos. Facturación +56%.",
            },
            testimonial: {
                quote: "Entregamos más rápido que firmas tres veces más grandes… y con menos estrés.",
                author: "Socio Principal"
            }
        }
    ];

    return (
        <div className="max-w-7xl mx-auto py-12 px-6 md:px-12 animate-slide-up pb-40">

            {/* HEADER */}
            <div className="mb-20 border-b border-black/10 dark:border-white/10 pb-12 text-center md:text-left">
                <div className="inline-flex items-center gap-2 bg-black dark:bg-beige text-beige dark:text-black px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest mb-6 animate-fade-in">
                    <TrendingUp size={12} /> Resultados Reales, Medibles y Repetibles
                </div>
                <h1 className="font-display text-5xl md:text-7xl mb-6 tracking-tighter text-black dark:text-beige">
                    Casos de Éxito <br /><span className="text-black/30 dark:text-beige/30">scAIe.</span>
                </h1>
                <p className="text-xl text-black/80 dark:text-beige/80 max-w-3xl leading-relaxed font-light">
                    Estos no son inventos. Son clientes que ya pagan menos horas extras, cierran más ventas y duermen tranquilos porque sus procesos funcionan solos.
                </p>
            </div>

            {/* GRID */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {cases.map((c) => (
                    <div
                        key={c.id}
                        onClick={() => setSelectedCase(c)}
                        className="group bg-white dark:bg-zinc-900 border border-black/10 dark:border-white/10 rounded-[2rem] p-8 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer flex flex-col justify-between h-full relative overflow-hidden"
                    >
                        {/* Hover Gradient */}
                        <div className="absolute inset-0 bg-gradient-to-br from-transparent to-black/5 dark:to-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>

                        <div>
                            <div className="flex justify-between items-start mb-6">
                                <div className="w-12 h-12 bg-[#F5F5F0] dark:bg-white/10 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                                    <c.icon size={24} className="text-black dark:text-beige" />
                                </div>
                                <span className={`text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider border text-center max-w-[50%] leading-tight flex items-center ${c.product.includes('Agente') ? 'bg-blue-50 text-blue-600 border-blue-100 dark:bg-blue-900/20 dark:text-blue-300 dark:border-blue-800' : c.product.includes('Escala') ? 'bg-purple-50 text-purple-600 border-purple-100 dark:bg-purple-900/20 dark:text-purple-300 dark:border-purple-800' : 'bg-yellow-50 text-yellow-600 border-yellow-100 dark:bg-yellow-900/20 dark:text-yellow-300 dark:border-yellow-800'}`}>
                                    {c.product}
                                </span>
                            </div>

                            <h3 className="font-display text-2xl mb-2 leading-tight text-black dark:text-beige">{c.client}</h3>
                            <p className="text-xs text-black/40 dark:text-beige/40 font-bold uppercase tracking-widest mb-6">{c.size}</p>

                            <div className="space-y-4 mb-8">
                                <div className="flex items-start gap-3 text-sm text-black/60 dark:text-beige/60 bg-red-50 dark:bg-red-900/10 p-3 rounded-lg border border-red-100 dark:border-red-900/20">
                                    <X size={16} className="text-red-400 mt-0.5 shrink-0" />
                                    <span className="line-clamp-2 leading-snug"><strong className="text-red-900 dark:text-red-300 block text-xs uppercase mb-1">Antes</strong>{c.before.problem}</span>
                                </div>
                                <div className="flex items-start gap-3 text-sm font-medium text-black dark:text-beige bg-green-50 dark:bg-green-900/10 p-3 rounded-lg border border-green-100 dark:border-green-900/20">
                                    <CheckCircle2 size={16} className="text-green-500 mt-0.5 shrink-0" />
                                    <span className="leading-snug"><strong className="text-green-900 dark:text-green-300 block text-xs uppercase mb-1">Resultado</strong>{c.highlight}</span>
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-black/40 dark:text-beige/40 group-hover:text-black dark:group-hover:text-beige transition-colors mt-auto pt-6 border-t border-black/5 dark:border-white/5">
                            Ver Detalles y Métricas <ArrowRight size={14} />
                        </div>
                    </div>
                ))}
            </div>

            {/* MODAL */}
            {selectedCase && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8">
                    <div className="absolute inset-0 bg-black/60 backdrop-blur-sm animate-fade-in" onClick={() => setSelectedCase(null)}></div>
                    <div className="bg-[#F5F5F0] dark:bg-zinc-900 w-full max-w-6xl max-h-[95vh] overflow-y-auto rounded-[2.5rem] shadow-2xl relative z-10 animate-slide-up flex flex-col border border-black/5 dark:border-white/10">

                        {/* Modal Header */}
                        <div className="p-8 md:p-10 border-b border-black/10 dark:border-white/10 flex justify-between items-start bg-white dark:bg-zinc-900 sticky top-0 z-20">
                            <div>
                                <div className="flex items-center gap-3 mb-3">
                                    <selectedCase.icon size={24} className="text-black/60 dark:text-beige/60" />
                                    <span className="text-xs font-bold uppercase tracking-widest text-black/40 dark:text-beige/40">{selectedCase.industry} • {selectedCase.size}</span>
                                </div>
                                <h2 className="font-display text-3xl md:text-5xl mb-3 text-black dark:text-beige">{selectedCase.client}</h2>
                                <span className={`inline-block text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider border ${selectedCase.product.includes('Agente') ? 'bg-blue-50 text-blue-600 border-blue-100 dark:bg-blue-900/20 dark:text-blue-300 dark:border-blue-800' : selectedCase.product.includes('Escala') ? 'bg-purple-50 text-purple-600 border-purple-100 dark:bg-purple-900/20 dark:text-purple-300 dark:border-purple-800' : 'bg-yellow-50 text-yellow-600 border-yellow-100 dark:bg-yellow-900/20 dark:text-yellow-300 dark:border-yellow-800'}`}>
                                    Solución Implementada: {selectedCase.product}
                                </span>
                            </div>
                            <button onClick={() => setSelectedCase(null)} className="p-3 hover:bg-black/5 dark:hover:bg-white/10 rounded-full transition-colors text-black dark:text-beige">
                                <X size={28} />
                            </button>
                        </div>

                        {/* Modal Body */}
                        <div className="p-8 md:p-12">

                            {/* Top Section: Before vs After Metrics */}
                            <div className="grid md:grid-cols-2 gap-8 mb-12">
                                {/* Before */}
                                <div className="bg-white dark:bg-zinc-800 p-8 rounded-3xl border border-red-100 dark:border-red-900/20 shadow-sm relative overflow-hidden">
                                    <div className="absolute top-0 right-0 bg-red-50 dark:bg-red-900/20 px-4 py-2 rounded-bl-2xl text-red-600 dark:text-red-400 text-xs font-bold uppercase tracking-widest">Antes</div>
                                    <div className="text-4xl font-display text-black/20 dark:text-beige/20 mb-4 line-through decoration-red-400 decoration-2">{selectedCase.before.metric}</div>
                                    <h4 className="font-bold text-xl mb-3 text-red-900 dark:text-red-300">{selectedCase.before.problem}</h4>
                                    <p className="text-black/60 dark:text-beige/60 leading-relaxed">{selectedCase.before.desc}</p>
                                </div>

                                {/* After */}
                                <div className="bg-black dark:bg-beige text-beige dark:text-black p-8 rounded-3xl shadow-lg relative overflow-hidden">
                                    <div className="absolute top-0 right-0 bg-green-500/20 px-4 py-2 rounded-bl-2xl text-green-400 dark:text-green-600 text-xs font-bold uppercase tracking-widest">Después</div>
                                    <div className="text-5xl font-display text-green-400 dark:text-green-600 mb-4">{selectedCase.today.metric}</div>
                                    <h4 className="font-bold text-xl mb-3 text-white dark:text-black">{selectedCase.today.result}</h4>
                                    <p className="text-beige/70 dark:text-black/70 leading-relaxed">{selectedCase.today.desc}</p>
                                </div>
                            </div>

                            {/* Middle Section: Solution & Stack */}
                            <div className="grid md:grid-cols-3 gap-8 mb-12">
                                <div className="md:col-span-2 bg-white dark:bg-zinc-800 p-8 rounded-3xl border border-blue-100 dark:border-blue-900/20 shadow-sm ring-1 ring-blue-50 dark:ring-blue-900/10">
                                    <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400 mb-4">
                                        <Zap size={24} />
                                        <h3 className="font-bold text-sm uppercase tracking-widest">La Solución Técnica</h3>
                                    </div>
                                    <h4 className="font-display text-2xl mb-4 text-blue-900 dark:text-blue-300">{selectedCase.solution.title}</h4>
                                    <p className="text-black/70 dark:text-beige/70 leading-relaxed text-lg mb-6">{selectedCase.solution.desc}</p>

                                    <div>
                                        <p className="text-[10px] font-bold uppercase tracking-widest text-black/40 dark:text-beige/40 mb-3">Stack Tecnológico</p>
                                        <div className="flex flex-wrap gap-2">
                                            {selectedCase.solution.stack.map((tech, i) => (
                                                <span key={i} className="text-xs font-bold px-3 py-1.5 rounded-lg bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 border border-blue-100 dark:border-blue-800">
                                                    {tech}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                {/* Testimonial */}
                                <div className="bg-[#E8E8E3] dark:bg-zinc-800 p-8 rounded-3xl flex flex-col justify-center relative">
                                    <Quote className="absolute top-8 left-8 text-black/5 dark:text-beige/5 w-16 h-16" />
                                    <div className="relative z-10">
                                        <div className="flex gap-1 mb-4">
                                            {[1, 2, 3, 4, 5].map(i => <Star key={i} size={16} className="fill-yellow-500 text-yellow-500" />)}
                                        </div>
                                        <p className="font-display text-xl leading-tight mb-6 text-black/80 dark:text-beige/80">"{selectedCase.testimonial.quote}"</p>
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-full bg-black/10 dark:bg-white/10 flex items-center justify-center font-bold text-black/50 dark:text-beige/50">
                                                {selectedCase.testimonial.author.charAt(0)}
                                            </div>
                                            <div>
                                                <p className="text-sm font-bold text-black dark:text-beige">{selectedCase.testimonial.author}</p>
                                                <p className="text-xs text-black/50 dark:text-beige/50 uppercase tracking-wider">Cliente Verificado</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                        </div>

                    </div>
                </div>
            )}

        </div>
    );
};
