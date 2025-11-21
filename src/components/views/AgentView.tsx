import React, { useState } from 'react';
import {
    Bot,
    Cpu,
    Zap,
    ShieldCheck,
    MessageSquare,
    Database,
    Globe,
    Server,
    CheckCircle2,
    ArrowRight,
    Lock,
    Terminal,
    Layers,
    HardDrive,
    Wifi,
    Users,
    BrainCircuit,
    MonitorPlay,
    Calendar,
    CreditCard,
    ChevronDown,
    ChevronUp,
    Code,
    Settings,
    Cloud,
    Sparkles,
    TrendingUp
} from 'lucide-react';

// --- SVGs (High Quality Flat Art) ---

// Enhanced SVG showing AI Workflow: Input → AI Brain → Output
const AgentHeroSVG = ({ className }: { className?: string }) => (
    <svg viewBox="0 0 600 400" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
            <linearGradient id="brain-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#3B82F6" />
                <stop offset="100%" stopColor="#1E40AF" />
            </linearGradient>
            <linearGradient id="data-flow" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#3B82F6" stopOpacity="0" />
                <stop offset="50%" stopColor="#3B82F6" stopOpacity="1" />
                <stop offset="100%" stopColor="#3B82F6" stopOpacity="0" />
            </linearGradient>
        </defs>

        {/* Background Glow */}
        <circle cx="300" cy="200" r="150" fill="#3B82F6" opacity="0.05" className="animate-pulse" style={{ animationDuration: '3s' }} />

        {/* LEFT: Input Sources (WhatsApp, Web, Email) */}
        <g transform="translate(60, 120)">
            <text x="40" y="-10" fontSize="12" fontWeight="bold" fill="#666" textAnchor="middle">ENTRADA</text>

            {/* WhatsApp */}
            <g transform="translate(0, 0)">
                <rect x="0" y="0" width="80" height="60" rx="8" fill="#25D366" opacity="0.1" stroke="#25D366" strokeWidth="2" />
                <circle cx="40" cy="30" r="12" fill="#25D366" />
                <path d="M35 30 L38 33 L45 26" stroke="white" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                <text x="40" y="55" fontSize="9" fill="#25D366" fontWeight="bold" textAnchor="middle">WhatsApp</text>
            </g>

            {/* Web Chat */}
            <g transform="translate(0, 80)">
                <rect x="0" y="0" width="80" height="60" rx="8" fill="#3B82F6" opacity="0.1" stroke="#3B82F6" strokeWidth="2" />
                <rect x="25" y="15" width="30" height="20" rx="3" fill="none" stroke="#3B82F6" strokeWidth="2" />
                <path d="M30 25 L35 30 L40 25" fill="none" stroke="#3B82F6" strokeWidth="1.5" strokeLinecap="round" />
                <text x="40" y="55" fontSize="9" fill="#3B82F6" fontWeight="bold" textAnchor="middle">Web</text>
            </g>

            {/* Email */}
            <g transform="translate(0, 160)">
                <rect x="0" y="0" width="80" height="60" rx="8" fill="#9333EA" opacity="0.1" stroke="#9333EA" strokeWidth="2" />
                <rect x="20" y="20" width="40" height="25" rx="3" fill="none" stroke="#9333EA" strokeWidth="2" />
                <path d="M20 20 L40 35 L60 20" fill="none" stroke="#9333EA" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <text x="40" y="55" fontSize="9" fill="#9333EA" fontWeight="bold" textAnchor="middle">Email</text>
            </g>
        </g>

        {/* Animated Data Flow Lines (Left to Center) */}
        <g opacity="0.6">
            <path d="M150 150 L220 180" stroke="url(#data-flow)" strokeWidth="3" strokeDasharray="8 4" className="animate-pulse" style={{ animationDuration: '2s' }} />
            <path d="M150 230 L220 205" stroke="url(#data-flow)" strokeWidth="3" strokeDasharray="8 4" className="animate-pulse" style={{ animationDuration: '2s', animationDelay: '0.3s' }} />
            <path d="M150 310 L220 230" stroke="url(#data-flow)" strokeWidth="3" strokeDasharray="8 4" className="animate-pulse" style={{ animationDuration: '2s', animationDelay: '0.6s' }} />
        </g>

        {/* CENTER: AI Brain (Processing) */}
        <g transform="translate(300, 200)">
            <text x="0" y="-90" fontSize="12" fontWeight="bold" fill="#666" textAnchor="middle">PROCESAMIENTO IA</text>

            {/* Main Brain Circle */}
            <circle cx="0" cy="0" r="80" fill="url(#brain-gradient)" opacity="0.9" />
            <circle cx="0" cy="0" r="78" stroke="white" strokeWidth="2" opacity="0.3" />

            {/* Brain Icon */}
            <path d="M-30 -10 Q-30 -35 -10 -35 Q0 -40 10 -35 Q30 -35 30 -10 Q35 10 20 20 Q10 30 0 25 Q-10 30 -20 20 Q-35 10 -30 -10"
                fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" opacity="0.9" />
            <path d="M-15 -15 Q-10 -10 -5 -15" stroke="white" strokeWidth="2" strokeLinecap="round" opacity="0.7" />
            <path d="M5 -15 Q10 -10 15 -15" stroke="white" strokeWidth="2" strokeLinecap="round" opacity="0.7" />
            <path d="M-20 5 Q-10 10 0 5 Q10 10 20 5" stroke="white" strokeWidth="2" strokeLinecap="round" opacity="0.7" />

            {/* Processing particles */}
            <circle cx="-25" cy="0" r="3" fill="white" className="animate-ping" style={{ animationDuration: '2s' }} />
            <circle cx="25" cy="0" r="3" fill="white" className="animate-ping" style={{ animationDuration: '2s', animationDelay: '0.5s' }} />

            {/* Rotating ring to show active processing */}
            <circle cx="0" cy="0" r="65" stroke="white" strokeWidth="2" strokeDasharray="10 15" opacity="0.4" fill="none" className="animate-spin-slow" style={{ transformOrigin: '300px 200px' }} />

            <text x="0" y="55" fontSize="10" fill="white" fontWeight="bold" textAnchor="middle">RAG + Gemini</text>
        </g>

        {/* Animated Data Flow Lines (Center to Right) */}
        <g opacity="0.6">
            <path d="M380 180 L450 150" stroke="url(#data-flow)" strokeWidth="3" strokeDasharray="8 4" className="animate-pulse" style={{ animationDuration: '2s' }} />
            <path d="M380 205 L450 230" stroke="url(#data-flow)" strokeWidth="3" strokeDasharray="8 4" className="animate-pulse" style={{ animationDuration: '2s', animationDelay: '0.3s' }} />
            <path d="M380 230 L450 310" stroke="url(#data-flow)" strokeWidth="3" strokeDasharray="8 4" className="animate-pulse" style={{ animationDuration: '2s', animationDelay: '0.6s' }} />
        </g>

        {/* RIGHT: Output Actions */}
        <g transform="translate(460, 120)">
            <text x="40" y="-10" fontSize="12" fontWeight="bold" fill="#666" textAnchor="middle">SALIDA</text>

            {/* Smart Response */}
            <g transform="translate(0, 0)">
                <rect x="0" y="0" width="80" height="60" rx="8" fill="#10B981" opacity="0.1" stroke="#10B981" strokeWidth="2" />
                <rect x="20" y="18" width="40" height="4" rx="2" fill="#10B981" />
                <rect x="20" y="26" width="35" height="4" rx="2" fill="#10B981" opacity="0.6" />
                <rect x="20" y="34" width="38" height="4" rx="2" fill="#10B981" opacity="0.4" />
                <text x="40" y="55" fontSize="9" fill="#10B981" fontWeight="bold" textAnchor="middle">Respuesta</text>
            </g>

            {/* Calendar Booking */}
            <g transform="translate(0, 80)">
                <rect x="0" y="0" width="80" height="60" rx="8" fill="#F59E0B" opacity="0.1" stroke="#F59E0B" strokeWidth="2" />
                <rect x="23" y="18" width="34" height="24" rx="3" fill="none" stroke="#F59E0B" strokeWidth="2" />
                <line x1="30" y1="15" x2="30" y2="21" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" />
                <line x1="50" y1="15" x2="50" y2="21" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" />
                <line x1="28" y1="28" x2="33" y2="33" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" />
                <text x="40" y="55" fontSize="9" fill="#F59E0B" fontWeight="bold" textAnchor="middle">Agenda</text>
            </g>

            {/* Payment */}
            <g transform="translate(0, 160)">
                <rect x="0" y="0" width="80" height="60" rx="8" fill="#EF4444" opacity="0.1" stroke="#EF4444" strokeWidth="2" />
                <rect x="20" y="20" width="40" height="26" rx="3" fill="none" stroke="#EF4444" strokeWidth="2" />
                <rect x="24" y="24" width="10" height="8" rx="1" fill="#EF4444" opacity="0.3" />
                <line x1="26" y1="36" x2="54" y2="36" stroke="#EF4444" strokeWidth="2" />
                <text x="40" y="55" fontSize="9" fill="#EF4444" fontWeight="bold" textAnchor="middle">Pago</text>
            </g>
        </g>

        {/* Labels for workflow */}
        <text x="300" y="390" fontSize="11" fill="#999" textAnchor="middle" fontStyle="italic">Flujo Automatizado 24/7</text>
    </svg>
);

// Enhanced SVG showing Mini PC as Central Hub with connections
const HardwareSVG = ({ className }: { className?: string }) => (
    <svg viewBox="0 0 400 250" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
            <linearGradient id="pc-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#1E293B" />
                <stop offset="100%" stopColor="#0F172A" />
            </linearGradient>
            <radialGradient id="glow" cx="50%" cy="50%">
                <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.3" />
                <stop offset="100%" stopColor="#3B82F6" stopOpacity="0" />
            </radialGradient>
        </defs>

        {/* Center Glow */}
        <circle cx="200" cy="125" r="80" fill="url(#glow)" className="animate-pulse" style={{ animationDuration: '3s' }} />

        {/* CENTER: Mini PC */}
        <g transform="translate(150, 75)">
            {/* Shadow */}
            <ellipse cx="50" cy="90" rx="45" ry="6" fill="#000" opacity="0.15" />

            {/* PC Body with 3D effect */}
            <rect x="10" y="10" width="80" height="60" rx="8" fill="url(#pc-gradient)" stroke="#000" strokeWidth="1.5" />
            <rect x="12" y="12" width="76" height="56" rx="6" fill="#1E293B" opacity="0.3" />

            {/* Front Details */}
            <line x1="20" y1="25" x2="35" y2="25" stroke="#3B82F6" strokeWidth="2" strokeLinecap="round" opacity="0.5" />

            {/* Ports */}
            <rect x="20" y="35" width="6" height="4" rx="1" fill="#334155" />
            <rect x="28" y="35" width="6" height="4" rx="1" fill="#334155" />
            <rect x="36" y="35" width="8" height="5" rx="1" fill="#3B82F6" opacity="0.6" />

            {/* Vents */}
            {[0, 4, 8, 12].map((offset) => (
                <line key={offset} x1={60 + offset} y1="25" x2={60 + offset} y2="55" stroke="#334155" strokeWidth="1" opacity="0.4" />
            ))}

            {/* Power LED */}
            <circle cx="70" cy="60" r="2" fill="#22C55E" className="animate-pulse" style={{ animationDuration: '2s' }}>
                <animate attributeName="opacity" values="0.4;1;0.4" dur="2s" repeatCount="indefinite" />
            </circle>

            {/* Label */}
            <text x="50" y="85" fontSize="8" fill="#666" fontWeight="bold" textAnchor="middle">Intel N95 • 8GB • 256GB</text>
        </g>

        {/* Connection Lines with Animated Flow */}
        <g opacity="0.5">
            {/* To Docker */}
            <path d="M190 95 L80 50" stroke="#3B82F6" strokeWidth="2" strokeDasharray="6 4" className="animate-pulse" style={{ animationDuration: '2s' }} />
            {/* To n8n */}
            <path d="M210 95 L320 50" stroke="#10B981" strokeWidth="2" strokeDasharray="6 4" className="animate-pulse" style={{ animationDuration: '2s', animationDelay: '0.5s' }} />
            {/* To Chatwoot */}
            <path d="M190 135 L80 180" stroke="#F59E0B" strokeWidth="2" strokeDasharray="6 4" className="animate-pulse" style={{ animationDuration: '2s', animationDelay: '1s' }} />
            {/* To Cloud */}
            <path d="M210 135 L320 180" stroke="#A855F7" strokeWidth="2" strokeDasharray="6 4" className="animate-pulse" style={{ animationDuration: '2s', animationDelay: '1.5s' }} />
        </g>

        {/* TOP LEFT: Docker */}
        <g transform="translate(20, 30)">
            <rect x="0" y="0" width="60" height="40" rx="6" fill="#3B82F6" opacity="0.1" stroke="#3B82F6" strokeWidth="2" />
            <rect x="10" y="10" width="12" height="12" rx="1" fill="none" stroke="#3B82F6" strokeWidth="1.5" />
            <rect x="25" y="10" width="12" height="12" rx="1" fill="none" stroke="#3B82F6" strokeWidth="1.5" />
            <rect x="38" y="10" width="12" height="12" rx="1" fill="none" stroke="#3B82F6" strokeWidth="1.5" />
            <text x="30" y="34" fontSize="7" fill="#3B82F6" fontWeight="bold" textAnchor="middle">Docker</text>
        </g>

        {/* TOP RIGHT: n8n Automation */}
        <g transform="translate(320, 30)">
            <rect x="0" y="0" width="60" height="40" rx="6" fill="#10B981" opacity="0.1" stroke="#10B981" strokeWidth="2" />
            <circle cx="30" cy="16" r="5" fill="none" stroke="#10B981" strokeWidth="1.5" />
            <path d="M20 20 L30 16 L40 20" fill="none" stroke="#10B981" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M25 20 L25 24 L35 24 L35 20" fill="none" stroke="#10B981" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <text x="30" y="34" fontSize="7" fill="#10B981" fontWeight="bold" textAnchor="middle">n8n</text>
        </g>

        {/* BOTTOM LEFT: Chatwoot */}
        <g transform="translate(20, 160)">
            <rect x="0" y="0" width="60" height="40" rx="6" fill="#F59E0B" opacity="0.1" stroke="#F59E0B" strokeWidth="2" />
            <rect x="12" y="10" width="36" height="20" rx="3" fill="none" stroke="#F59E0B" strokeWidth="1.5" />
            <circle cx="20" cy="18" r="1.5" fill="#F59E0B" />
            <circle cx="27" cy="18" r="1.5" fill="#F59E0B" />
            <circle cx="34" cy="18" r="1.5" fill="#F59E0B" />
            <text x="30" y="38" fontSize="7" fill="#F59E0B" fontWeight="bold" textAnchor="middle">Chatwoot</text>
        </g>

        {/* BOTTOM RIGHT: Cloud (Supabase/Cloudflare) */}
        <g transform="translate(320, 160)">
            <rect x="0" y="0" width="60" height="40" rx="6" fill="#A855F7" opacity="0.1" stroke="#A855F7" strokeWidth="2" />
            <path d="M20 20 Q15 15 20 12 Q25 10 30 12 Q35 15 30 20 Q32 22 30 24 Q25 26 20 24 Q18 22 20 20"
                fill="none" stroke="#A855F7" strokeWidth="1.5" />
            <path d="M38 18 Q35 14 38 12 Q42 11 45 13 Q48 16 44 20" fill="none" stroke="#A855F7" strokeWidth="1.5" />
            <text x="30" y="38" fontSize="7" fill="#A855F7" fontWeight="bold" textAnchor="middle">Cloud</text>
        </g>

        {/* Data flow particles */}
        <circle cx="135" cy="72" r="2" fill="#3B82F6" className="animate-ping" style={{ animationDuration: '2s' }} />
        <circle cx="265" cy="72" r="2" fill="#10B981" className="animate-ping" style={{ animationDuration: '2s', animationDelay: '0.5s' }} />
        <circle cx="135" cy="158" r="2" fill="#F59E0B" className="animate-ping" style={{ animationDuration: '2s', animationDelay: '1s' }} />
        <circle cx="265" cy="158" r="2" fill="#A855F7" className="animate-ping" style={{ animationDuration: '2s', animationDelay: '1.5s' }} />

        {/* Title */}
        <text x="200" y="240" fontSize="10" fill="#888" textAnchor="middle" fontStyle="italic">Arquitectura Local Integrada</text>
    </svg>
);

// --- COMPONENTS ---

interface SoftwareCardProps {
    title: string;
    icon: any;
    description: string;
    details: string;
}

const SoftwareCard: React.FC<SoftwareCardProps> = ({ title, icon: Icon, description, details }) => {
    const [isExpanded, setIsExpanded] = useState(false);

    return (
        <div className="bg-gray-50 dark:bg-white/5 p-4 rounded-xl border border-gray-100 dark:border-white/10 hover:border-blue-200 dark:hover:border-blue-400 transition-all">
            <div
                className="flex items-start gap-3 cursor-pointer"
                onClick={() => setIsExpanded(!isExpanded)}
            >
                <Icon size={20} className="text-blue-500 mt-1 flex-shrink-0" />
                <div className="flex-1">
                    <div className="flex items-center justify-between">
                        <h4 className="font-bold text-black dark:text-beige text-sm">{title}</h4>
                        {isExpanded ? <ChevronUp size={16} className="dark:text-beige" /> : <ChevronDown size={16} className="dark:text-beige" />}
                    </div>
                    <p className="text-xs text-black/60 dark:text-beige/60 mt-1">{description}</p>
                    {isExpanded && (
                        <p className="text-xs text-black/70 dark:text-beige/70 mt-3 pt-3 border-t border-gray-200 dark:border-white/10 leading-relaxed">
                            {details}
                        </p>
                    )}
                </div>
            </div>
        </div>
    );
};

export const AgentView: React.FC = () => {
    return (
        <div className="max-w-7xl mx-auto py-12 px-6 md:px-12 pb-40 overflow-hidden">

            {/* HERO SECTION */}
            <div className="grid lg:grid-cols-2 gap-12 items-center mb-24 lg:mb-40 relative">
                {/* Background Blur */}
                <div className="absolute -top-20 -right-20 w-64 h-64 lg:w-96 lg:h-96 bg-blue-100 rounded-full blur-[100px] opacity-30 animate-pulse"></div>

                <div className="space-y-8 lg:space-y-10 relative z-10 order-2 lg:order-1">
                    <div className="inline-flex items-center gap-2 bg-black text-beige dark:bg-beige dark:text-black px-4 py-2 lg:px-5 rounded-full text-[10px] lg:text-xs font-bold uppercase tracking-widest animate-fade-in shadow-lg hover:scale-105 transition-transform cursor-default">
                        <Bot size={14} /> Agente+
                    </div>

                    <div className="animate-slide-up">
                        <h1 className="font-display text-5xl md:text-7xl lg:text-8xl tracking-tighter leading-[0.9] text-black dark:text-beige mb-4 lg:mb-6">
                            Tu Agente de IA <br /><span className="text-black/30 dark:text-beige/30">Local y Eficiente.</span>
                        </h1>

                        <h2 className="text-xl md:text-2xl lg:text-3xl font-light leading-tight text-black/80 dark:text-beige/80 max-w-xl">
                            Automatizaciones sin grandes inversiones. Tecnología real que genera impacto inmediato.
                        </h2>
                    </div>

                    <p className="text-lg lg:text-xl text-black/60 dark:text-beige/60 leading-relaxed max-w-xl animate-slide-up delay-100">
                        Un producto accesible y listo para usar que te entrega un agente inteligente corriendo en hardware propio, con una arquitectura de operación casi a costo cero.
                    </p>

                    <div className="flex flex-wrap gap-4 animate-slide-up delay-200">
                        <div className="px-5 py-3 bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 rounded-xl text-sm font-bold border border-blue-100 dark:border-blue-900/30 flex items-center gap-2">
                            <Globe size={18} /> Open Source
                        </div>
                        <div className="px-5 py-3 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-300 rounded-xl text-sm font-bold border border-green-100 dark:border-green-900/30 flex items-center gap-2">
                            <ShieldCheck size={18} /> 100% Privado
                        </div>
                        <div className="px-5 py-3 bg-purple-50 dark:bg-purple-900/20 text-purple-700 dark:text-purple-300 rounded-xl text-sm font-bold border border-purple-100 dark:border-purple-900/30 flex items-center gap-2">
                            <Sparkles size={18} /> Costo Cero
                        </div>
                    </div>
                </div>

                <div className="relative flex justify-center lg:justify-end animate-fade-in delay-300 order-1 lg:order-2 mb-8 lg:mb-0">
                    <AgentHeroSVG className="w-full max-w-xs md:max-w-md lg:max-w-lg relative z-10 drop-shadow-2xl hover:scale-[1.02] transition-transform duration-700" />
                </div>
            </div>

            {/* WHAT IS AGENTE+ */}
            <div className="mb-40 animate-slide-up">
                <div className="bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-900/10 dark:to-purple-900/10 rounded-[3rem] p-8 md:p-16 border border-blue-100 dark:border-blue-900/20 max-w-6xl mx-auto">
                    <h2 className="font-display text-4xl md:text-5xl mb-6 text-center text-black dark:text-beige">¿Qué es Agente+?</h2>
                    <p className="text-lg text-black/70 dark:text-beige/70 leading-relaxed mb-8 text-center max-w-4xl mx-auto">
                        Ideal para emprendedores individuales, startups o pymes que necesitan un agente de IA básico pero potente para manejar interacciones diarias sin depender de suscripciones caras o nubes complejas.
                    </p>

                    <div className="grid md:grid-cols-2 gap-6">
                        <div className="bg-white dark:bg-white/5 p-6 rounded-2xl shadow-sm border border-black/5 dark:border-white/10">
                            <h3 className="font-bold mb-3 flex items-center gap-2 text-lg text-black dark:text-beige"><BrainCircuit size={22} className="text-blue-500" /> Respuestas Inteligentes</h3>
                            <p className="text-sm text-black/60 dark:text-beige/60 leading-relaxed">
                                Contesta dudas operativas usando RAG (Retrieval-Augmented Generation) basado en tu conocimiento interno. Respuestas precisas 24/7.
                            </p>
                        </div>
                        <div className="bg-white dark:bg-white/5 p-6 rounded-2xl shadow-sm border border-black/5 dark:border-white/10">
                            <h3 className="font-bold mb-3 flex items-center gap-2 text-lg text-black dark:text-beige"><Zap size={22} className="text-purple-500" /> Acciones Automatizadas</h3>
                            <p className="text-sm text-black/60 dark:text-beige/60 leading-relaxed">
                                Enseña productos, lleva a un CTA (agendar llamada), procesa cobros vía Stripe. Todo automatizado e inteligente.
                            </p>
                        </div>
                        <div className="bg-white dark:bg-white/5 p-6 rounded-2xl shadow-sm border border-black/5 dark:border-white/10">
                            <h3 className="font-bold mb-3 flex items-center gap-2 text-lg text-black dark:text-beige"><Calendar size={22} className="text-green-500" /> Integración Total</h3>
                            <p className="text-sm text-black/60 dark:text-beige/60 leading-relaxed">
                                WhatsApp, Telegram, web forms - todos tus canales en un solo lugar. Gestión centralizada con Chatwoot.
                            </p>
                        </div>
                        <div className="bg-white dark:bg-white/5 p-6 rounded-2xl shadow-sm border border-black/5 dark:border-white/10">
                            <h3 className="font-bold mb-3 flex items-center gap-2 text-lg text-black dark:text-beige"><Lock size={22} className="text-orange-500" /> Control Total</h3>
                            <p className="text-sm text-black/60 dark:text-beige/60 leading-relaxed">
                                Todo local en tu hardware. Sin dependencias de vendors caros. Tus datos permanecen privados y bajo tu control.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* HARDWARE & SOFTWARE SECTION */}
            <div className="mb-40">
                <div className="text-center mb-20 animate-slide-up">
                    <h2 className="font-display text-5xl mb-6 text-black dark:text-beige">Componentes Incluidos</h2>
                    <p className="text-xl text-black/60 dark:text-beige/60 max-w-2xl mx-auto font-light">
                        Por un pago único de <span className="font-bold text-black dark:text-beige">$15,000 MXN</span>, recibes hardware y software listos para operar.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-8 mb-16">
                    {/* Hardware Card */}
                    <div className="bg-black dark:bg-zinc-900 text-beige p-10 rounded-[2.5rem] shadow-2xl relative overflow-hidden group border border-transparent dark:border-white/10">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/20 rounded-full blur-3xl -mr-20 -mt-20 opacity-50 group-hover:opacity-100 transition-opacity"></div>

                        <div className="relative z-10">
                            <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mb-8">
                                <Cpu size={32} className="text-white" />
                            </div>
                            <h3 className="font-display text-3xl mb-4">Hardware Dedicado</h3>
                            <p className="text-beige/70 leading-relaxed mb-8">
                                Una mini PC compacta y eficiente para correr todo localmente sin problemas.
                            </p>

                            <HardwareSVG className="w-full h-48 mb-8" />

                            <ul className="space-y-4">
                                <li className="flex items-center gap-3 text-sm font-medium">
                                    <Cpu size={16} className="text-blue-400" />
                                    <span>Intel Alder Lake N95 Quad Core</span>
                                </li>
                                <li className="flex items-center gap-3 text-sm font-medium">
                                    <HardDrive size={16} className="text-blue-400" />
                                    <span>8GB RAM + 256GB SSD M.2</span>
                                </li>
                                <li className="flex items-center gap-3 text-sm font-medium">
                                    <Wifi size={16} className="text-blue-400" />
                                    <span>WiFi Dual Band + Gigabit LAN</span>
                                </li>
                            </ul>

                            <div className="mt-8 p-4 bg-white/5 rounded-xl border border-white/10">
                                <p className="text-xs text-beige/60 mb-2">¿Tienes tu propio hardware?</p>
                                <p className="text-sm font-bold text-white">Descuento de $3,000 MXN</p>
                                <p className="text-xs text-beige/60 mt-1">Total: $12,000 MXN (aplican specs mínimas)</p>
                            </div>
                        </div>
                    </div>

                    {/* Software Card */}
                    <div className="bg-white dark:bg-zinc-900 p-10 rounded-[2.5rem] border border-black/5 dark:border-white/10 shadow-xl relative overflow-hidden group">
                        <div className="absolute bottom-0 left-0 w-64 h-64 bg-yellow-100 dark:bg-yellow-900/20 rounded-full blur-3xl -ml-20 -mb-20 opacity-50 group-hover:opacity-100 transition-opacity"></div>

                        <div className="relative z-10">
                            <div className="w-16 h-16 bg-black/5 dark:bg-white/5 rounded-2xl flex items-center justify-center mb-8">
                                <Code size={32} className="text-black dark:text-beige" />
                            </div>
                            <h3 className="font-display text-3xl mb-4 text-black dark:text-beige">Software Preinstalado</h3>
                            <p className="text-black/60 dark:text-beige/60 leading-relaxed mb-8">
                                Stack Open Source configurado para operar a costo cero o muy bajo.
                            </p>

                            <div className="space-y-3 max-h-[500px] overflow-y-auto pr-2">
                                <SoftwareCard
                                    title="Docker & VS Code"
                                    icon={Terminal}
                                    description="Contenedores seguros y editor de código"
                                    details="Docker ejecuta contenedores aislados para gestión sin conflictos. VS Code permite ediciones rápidas para ajustes menores y aprendizaje."
                                />
                                <SoftwareCard
                                    title="n8n (Automatización)"
                                    icon={Zap}
                                    description="Alternativa open-source a Zapier"
                                    details="Conecta apps y crea procesos automatizados sin código. Permite integrar servicios de manera visual y eficiente para automatizar tareas repetitivas."
                                />
                                <SoftwareCard
                                    title="Chatwoot (Engagement)"
                                    icon={MessageSquare}
                                    description="Gestión centralizada de conversaciones"
                                    details="Plataforma open-source similar a Intercom que centraliza WhatsApp, Web, Email y más. Include ticketing y bots básicos."
                                />
                                <SoftwareCard
                                    title="Twenty (CRM)"
                                    icon={Users}
                                    description="Gestión moderna de leads"
                                    details="CRM open-source alternativo a Salesforce. Se entrega básico para que aprendas a configurarlo: filtros, vistas kanban, campos personalizados."
                                />
                                <SoftwareCard
                                    title="Supabase & Redis"
                                    icon={Database}
                                    description="Base de datos y caching"
                                    details="Supabase (alternativa a Firebase) para DB serverless. Redis para caching en memoria. Usamos free tiers ingeniosamente gestionados."
                                />
                                <SoftwareCard
                                    title="Gemini IA"
                                    icon={Sparkles}
                                    description="Motor de inteligencia"
                                    details="LLM de Google con $300 USD de crédito free. Configurado con RAG para respuestas contextuales basadas en tus datos."
                                />
                                <SoftwareCard
                                    title="Cloudflare"
                                    icon={Cloud}
                                    description="Enrutamiento seguro"
                                    details="Red global CDN para rendimiento, seguridad y protección DDoS. Tu agente accesible desde cualquier lugar con alta disponibilidad."
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* HOW IT WORKS */}
            <div className="mb-40">
                <div className="text-center mb-20 animate-slide-up">
                    <h2 className="font-display text-5xl mb-6 text-black dark:text-beige">Cómo Funciona en tu Día a Día</h2>
                    <p className="text-xl text-black/60 dark:text-beige/60 max-w-2xl mx-auto font-light">
                        Una vez entregado, el agente opera de forma autónoma con transparencia total.
                    </p>
                </div>

                <div className="grid md:grid-cols-4 gap-6">
                    {[
                        {
                            title: "Recepción",
                            desc: "Integra WhatsApp, Telegram o Web vía Chatwoot.",
                            icon: MessageSquare,
                            bg: "bg-blue-50",
                            text: "text-blue-600"
                        },
                        {
                            title: "Procesamiento",
                            desc: "RAG con Gemini para respuestas precisas usando tus datos.",
                            icon: BrainCircuit,
                            bg: "bg-purple-50",
                            text: "text-purple-600"
                        },
                        {
                            title: "Acciones",
                            desc: "Agendar citas, cobrar o mostrar productos vía n8n.",
                            icon: Zap,
                            bg: "bg-yellow-50",
                            text: "text-yellow-600"
                        },
                        {
                            title: "Monitoreo",
                            desc: "Logs locales y dashboards básicos en Twenty/Chatwoot.",
                            icon: MonitorPlay,
                            bg: "bg-green-50",
                            text: "text-green-600"
                        }
                    ].map((step, i) => (
                        <div key={i} className="bg-white dark:bg-zinc-900 p-6 rounded-[2rem] border border-black/5 dark:border-white/10 shadow-sm hover:shadow-lg transition-all text-center group">
                            <div className={`w-12 h-12 mx-auto mb-4 rounded-full ${step.bg} dark:bg-white/10 flex items-center justify-center group-hover:scale-110 transition-transform`}>
                                <step.icon size={24} className={step.text} />
                            </div>
                            <h3 className="font-bold text-lg mb-2 text-black dark:text-beige">{step.title}</h3>
                            <p className="text-sm text-black/60 dark:text-beige/60">{step.desc}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* SUPPORT */}
            <div className="mb-40">
                <div className="bg-gradient-to-br from-green-50 to-blue-50 dark:from-green-900/10 dark:to-blue-900/10 rounded-[3rem] p-8 md:p-16 border border-green-100 dark:border-green-900/20">
                    <div className="text-center mb-12">
                        <h2 className="font-display text-4xl md:text-5xl mb-4 text-black dark:text-beige">Soporte Post-Venta</h2>
                        <p className="text-lg text-black/60 dark:text-beige/60">Siempre contigo, sin importar el desafío.</p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-6">
                        <div className="bg-white dark:bg-zinc-900 p-6 rounded-2xl shadow-sm text-center border border-transparent dark:border-white/10">
                            <div className="w-16 h-16 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
                                <CheckCircle2 size={32} className="text-green-600 dark:text-green-400" />
                            </div>
                            <h3 className="font-bold text-lg mb-2 text-black dark:text-beige">10 Tickets Gratis</h3>
                            <p className="text-sm text-black/60 dark:text-beige/60">Para ajustes o resolución de issues en los primeros meses de uso.</p>
                        </div>
                        <div className="bg-white dark:bg-zinc-900 p-6 rounded-2xl shadow-sm text-center border border-transparent dark:border-white/10">
                            <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
                                <Bot size={32} className="text-blue-600 dark:text-blue-400" />
                            </div>
                            <h3 className="font-bold text-lg mb-2 text-black dark:text-beige">Agente de Soporte</h3>
                            <p className="text-sm text-black/60 dark:text-beige/60">Bot en GCP (free tier) vía Telegram. Responde 24/7 sobre operación y optimización.</p>
                        </div>
                        <div className="bg-white dark:bg-zinc-900 p-6 rounded-2xl shadow-sm text-center border border-transparent dark:border-white/10">
                            <div className="w-16 h-16 bg-purple-100 dark:bg-purple-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
                                <Settings size={32} className="text-purple-600 dark:text-purple-400" />
                            </div>
                            <h3 className="font-bold text-lg mb-2 text-black dark:text-beige">Tickets Adicionales</h3>
                            <p className="text-sm text-black/60 dark:text-beige/60">$700 MXN c/u post los 10 gratis. Niveles de atención remota o presencial disponibles.</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* BENEFITS */}
            <div className="mb-40">
                <div className="text-center mb-16">
                    <h2 className="font-display text-5xl mb-6 text-black dark:text-beige">Beneficios Clave</h2>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {[
                        { icon: TrendingUp, title: "Bajo Costo de Entrada", desc: "Inicia con IA por $15k MXN sin suscripciones mensuales." },
                        { icon: Sparkles, title: "Operación a Costo Cero", desc: "Priorizamos open-source y free tiers ingeniosamente gestionados." },
                        { icon: Lock, title: "Privacidad Total", desc: "Todo local en tu hardware, sin dependencias de vendors caros." },
                        { icon: Zap, title: "Impacto Inmediato", desc: "Automatiza atención 24/7 y convierte leads en ventas reales." },
                        { icon: TrendingUp, title: "Escalabilidad Simple", desc: "Empieza pequeño y crece integrando más herramientas según necesites." },
                        { icon: Globe, title: "Para Emprendedores", desc: "Diseñado para presupuestos mexicanos con máxima eficiencia." }
                    ].map((benefit, i) => (
                        <div key={i} className="bg-white dark:bg-zinc-900 p-6 rounded-2xl border border-black/5 dark:border-white/10 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all">
                            <benefit.icon size={28} className="text-blue-500 mb-4" />
                            <h3 className="font-bold text-lg mb-2 text-black dark:text-beige">{benefit.title}</h3>
                            <p className="text-sm text-black/60 dark:text-beige/60">{benefit.desc}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* PRICING CTA */}
            <div className="bg-black dark:bg-zinc-900 text-beige p-8 md:p-16 lg:p-24 rounded-[2rem] lg:rounded-[3rem] relative overflow-hidden border border-black dark:border-white/10 shadow-2xl group">
                <div className="absolute top-0 right-0 w-[400px] lg:w-[800px] h-[400px] lg:h-[800px] bg-white/5 rounded-full blur-[100px] lg:blur-[150px] -mr-20 lg:-mr-60 -mt-20 lg:-mt-60 pointer-events-none animate-pulse" style={{ animationDuration: '8s' }}></div>

                <div className="relative z-10 grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                    <div className="space-y-6 lg:space-y-8">
                        <h2 className="font-display text-4xl md:text-5xl lg:text-7xl mb-4 lg:mb-6 leading-none">Inversión<br />Única</h2>
                        <p className="text-beige/70 text-lg lg:text-xl font-light leading-relaxed">
                            Pago único. Sin suscripciones mensuales obligatorias. Todo incluido.
                        </p>
                        <div className="h-px w-20 bg-beige/20"></div>

                        <div className="space-y-4 lg:space-y-5 pt-4">
                            <div className="flex items-center gap-4 group/item">
                                <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-full bg-beige/10 flex items-center justify-center group-hover/item:bg-beige group-hover/item:text-black transition-colors"><CheckCircle2 size={20} className="lg:w-6 lg:h-6" /></div>
                                <span className="text-base lg:text-lg">Hardware Incluido (Mini PC)</span>
                            </div>
                            <div className="flex items-center gap-4 group/item">
                                <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-full bg-beige/10 flex items-center justify-center group-hover/item:bg-beige group-hover/item:text-black transition-colors"><CheckCircle2 size={20} className="lg:w-6 lg:h-6" /></div>
                                <span className="text-base lg:text-lg">Stack Completo Open Source</span>
                            </div>
                            <div className="flex items-center gap-4 group/item">
                                <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-full bg-beige/10 flex items-center justify-center group-hover/item:bg-beige group-hover/item:text-black transition-colors"><CheckCircle2 size={20} className="lg:w-6 lg:h-6" /></div>
                                <span className="text-base lg:text-lg">Configuración Llave en Mano</span>
                            </div>
                            <div className="flex items-center gap-4 group/item">
                                <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-full bg-beige/10 flex items-center justify-center group-hover/item:bg-beige group-hover/item:text-black transition-colors"><CheckCircle2 size={20} className="lg:w-6 lg:h-6" /></div>
                                <span className="text-base lg:text-lg">10 Tickets de Soporte Gratis</span>
                            </div>
                            <div className="flex items-center gap-4 group/item">
                                <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-full bg-beige/10 flex items-center justify-center group-hover/item:bg-beige group-hover/item:text-black transition-colors"><CheckCircle2 size={20} className="lg:w-6 lg:h-6" /></div>
                                <span className="text-base lg:text-lg">Agente de Soporte 24/7</span>
                            </div>
                        </div>

                        <p className="text-xs text-beige/40 mt-4">
                            *Descuento de $3,000 MXN si usas tu propio hardware o nube.
                        </p>
                    </div>

                    <div className="relative">
                        <div className="absolute inset-0 bg-gradient-to-r from-beige/20 to-white/20 blur-2xl transform rotate-6 scale-105 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>

                        <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-[2rem] lg:rounded-[3rem] p-8 lg:p-12 text-center relative overflow-hidden hover:scale-[1.02] transition-transform duration-500">
                            <div className="relative z-10">
                                <p className="text-xs font-bold text-beige/60 uppercase tracking-[0.2em] mb-4 lg:mb-6">Paquete Completo</p>
                                <div className="flex items-center justify-center gap-2 lg:gap-3 mb-4">
                                    <span className="font-display text-6xl lg:text-8xl tracking-tighter">$15k</span>
                                    <span className="text-xl text-beige/50 text-left leading-none font-light">MXN<br />+ IVA</span>
                                </div>
                                <p className="text-[10px] lg:text-xs text-beige/40 mb-8 lg:mb-10">Costo operativo casi cero (Open Source)</p>

                                <button className="w-full py-4 lg:py-5 bg-beige text-black font-bold text-base lg:text-lg rounded-xl lg:rounded-2xl hover:scale-105 hover:shadow-xl hover:bg-white transition-all duration-300 relative overflow-hidden group/btn">
                                    <span className="relative z-10 flex items-center justify-center gap-2">
                                        Solicitar Agente+ <ArrowRight size={20} className="group-hover/btn:translate-x-1 transition-transform" />
                                    </span>
                                </button>

                                <p className="text-xs text-beige/50 mt-4">Assessment inicial incluido</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    );
};
