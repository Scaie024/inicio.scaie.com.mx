import React, { useState } from 'react';
import {
    Calendar,
    Users,
    Video,
    BookOpen,
    CheckCircle2,
    ArrowRight,
    BrainCircuit,
    Target,
    Briefcase,
    TrendingUp,
    Zap,
    Sparkles,
    Award,
    FileText,
    Lightbulb,
    BarChart,
    MessageSquare,
    Clock,
    ChevronDown,
    ChevronUp,
    Star,
    Rocket
} from 'lucide-react';

// --- SVGs (High Quality Flat Art) ---

// Enhanced SVG showing the transformation from Junior to Senior with AI as the enabler
const WorkshopHeroSVG = ({ className }: { className?: string }) => (
    <svg viewBox="0 0 600 300" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
            <linearGradient id="progress-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#94A3B8" stopOpacity="0.2" />
                <stop offset="50%" stopColor="#3B82F6" stopOpacity="0.2" />
                <stop offset="100%" stopColor="#F59E0B" stopOpacity="0.2" />
            </linearGradient>
            <linearGradient id="beam-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#3B82F6" stopOpacity="0" />
                <stop offset="50%" stopColor="#A855F7" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
            </linearGradient>
        </defs>

        {/* Background Path indicating growth */}
        <path d="M50 250 Q 300 250 550 150" stroke="url(#progress-gradient)" strokeWidth="40" strokeLinecap="round" />

        {/* LEFT SIDE: JUNIOR / MANUAL WORK */}
        <g transform="translate(80, 200)">
            <text x="0" y="-60" fontSize="12" fontWeight="bold" fill="#64748B" textAnchor="middle">JUNIOR</text>
            <text x="0" y="-45" fontSize="10" fill="#94A3B8" textAnchor="middle">Trabajo Manual</text>

            {/* Character */}
            <circle cx="0" cy="0" r="25" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="2" />
            <path d="M-12 10 Q0 20 12 10" stroke="#94A3B8" strokeWidth="2" fill="none" strokeLinecap="round" />
            <circle cx="-8" cy="-5" r="2" fill="#94A3B8" />
            <circle cx="8" cy="-5" r="2" fill="#94A3B8" />

            {/* Slow gears icon */}
            <g transform="translate(-35, -20)">
                <circle cx="0" cy="0" r="8" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="2 2" className="animate-spin-slow" style={{ animationDuration: '10s' }} />
            </g>

            {/* Stack of papers (manual tasks) */}
            <rect x="30" y="-10" width="20" height="25" rx="2" fill="white" stroke="#94A3B8" strokeWidth="1.5" />
            <rect x="32" y="-12" width="20" height="25" rx="2" fill="white" stroke="#94A3B8" strokeWidth="1.5" />
            <rect x="34" y="-14" width="20" height="25" rx="2" fill="white" stroke="#94A3B8" strokeWidth="1.5" />
        </g>

        {/* CENTER: AI ENABLER (The Catalyst) */}
        <g transform="translate(300, 180)">
            <text x="0" y="-90" fontSize="14" fontWeight="bold" fill="#A855F7" textAnchor="middle">IA = HABILITADOR</text>

            {/* Central Energy Core */}
            <circle cx="0" cy="0" r="50" fill="#A855F7" opacity="0.1" className="animate-pulse" />
            <circle cx="0" cy="0" r="40" stroke="#A855F7" strokeWidth="2" strokeDasharray="4 4" className="animate-spin-slow" />

            {/* AI Brain Icon */}
            <path d="M-20 -10 Q-20 -25 0 -25 Q20 -25 20 -10 Q25 5 10 15 Q0 20 -10 15 Q-25 5 -20 -10"
                fill="url(#beam-gradient)" stroke="#A855F7" strokeWidth="2" />

            {/* Acceleration Beams */}
            <path d="M-60 0 L-30 0" stroke="#A855F7" strokeWidth="2" markerEnd="url(#arrow)" className="animate-pulse" />
            <path d="M30 0 L60 0" stroke="#A855F7" strokeWidth="2" markerEnd="url(#arrow)" className="animate-pulse" />

            {/* Particles being transformed */}
            <circle cx="-40" cy="0" r="3" fill="#94A3B8" className="animate-ping" style={{ animationDuration: '2s' }} />
            <circle cx="40" cy="0" r="3" fill="#F59E0B" className="animate-ping" style={{ animationDuration: '2s', animationDelay: '0.5s' }} />
        </g>

        {/* RIGHT SIDE: SENIOR / STRATEGIC */}
        <g transform="translate(520, 120)">
            <text x="0" y="-60" fontSize="12" fontWeight="bold" fill="#F59E0B" textAnchor="middle">SENIOR</text>
            <text x="0" y="-45" fontSize="10" fill="#D97706" textAnchor="middle">Estrategia + Velocidad</text>

            {/* Character with Aura */}
            <circle cx="0" cy="0" r="30" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="3" />
            <circle cx="0" cy="0" r="35" stroke="#F59E0B" strokeWidth="1" strokeDasharray="4 4" opacity="0.5" className="animate-spin-slow" />

            {/* Confident Face */}
            <path d="M-15 10 Q0 25 15 10" stroke="#F59E0B" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            <circle cx="-10" cy="-5" r="2.5" fill="#F59E0B" />
            <circle cx="10" cy="-5" r="2.5" fill="#F59E0B" />

            {/* Strategic Output (Charts/Rocket) */}
            <g transform="translate(40, -20)">
                <rect x="0" y="0" width="30" height="20" rx="2" fill="white" stroke="#F59E0B" strokeWidth="1.5" />
                <path d="M5 15 L10 10 L15 12 L25 5" stroke="#10B981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <circle cx="25" cy="5" r="2" fill="#10B981" />
            </g>

            {/* Rocket taking off */}
            <g transform="translate(-50, -30)" className="animate-float">
                <path d="M10 0 Q15 10 20 20 H0 Q5 10 10 0" fill="#EF4444" />
                <path d="M10 20 V 25" stroke="#F59E0B" strokeWidth="2" />
            </g>
        </g>

        {/* Connecting Flow Line */}
        <path d="M110 200 C 200 200, 250 180, 300 180 C 350 180, 400 120, 490 120"
            stroke="url(#beam-gradient)" strokeWidth="3" strokeDasharray="10 5" fill="none" className="animate-pulse" />

        {/* Bottom Label */}
        <text x="300" y="280" fontSize="12" fill="#666" textAnchor="middle" fontStyle="italic">
            La IA elimina la brecha técnica y potencia tu rol
        </text>
    </svg>
);

// Enhanced SVG showing organized prompt library with categories
const PromptLibrarySVG = ({ className }: { className?: string }) => (
    <svg viewBox="0 0 280 180" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
            <linearGradient id="folder-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#A855F7" stopOpacity="0.2" />
                <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.1" />
            </linearGradient>
        </defs>

        {/* Background glow */}
        <circle cx="140" cy="90" r="80" fill="#A855F7" opacity="0.05" className="animate-pulse" style={{ animationDuration: '3s' }} />

        {/* Main Container - Library */}
        <rect x="30" y="20" width="220" height="140" rx="12" fill="white" stroke="#E0E0E0" strokeWidth="2" />
        <rect x="35" y="25" width="210" height="130" rx="10" fill="url(#folder-gradient)" />

        {/* Folder Tabs representing categories */}
        {/* Marketing Folder */}
        <g transform="translate(45, 40)">
            <rect x="0" y="0" width="60" height="35" rx="4" fill="#3B82F6" opacity="0.15" stroke="#3B82F6" strokeWidth="1.5" />
            <rect x="2" y="2" width="56" height="8" rx="2" fill="#3B82F6" opacity="0.3" />
            <text x="30" y="23" fontSize="8" fill="#1E40AF" fontWeight="bold" textAnchor="middle">Marketing</text>
            <path d="M15 12 L20 17 L25 12" stroke="#3B82F6" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </g>

        {/* Ventas Folder */}
        <g transform="translate(115, 40)">
            <rect x="0" y="0" width="60" height="35" rx="4" fill="#10B981" opacity="0.15" stroke="#10B981" strokeWidth="1.5" />
            <rect x="2" y="2" width="56" height="8" rx="2" fill="#10B981" opacity="0.3" />
            <text x="30" y="23" fontSize="8" fill="#047857" fontWeight="bold" textAnchor="middle">Ventas</text>
            <circle cx="25" cy="15" r="1" fill="#10B981" />
            <rect x="20" y="10" width="10" height="8" rx="1" fill="none" stroke="#10B981" strokeWidth="1" />
        </g>

        {/* Soporte Folder */}
        <g transform="translate(185, 40)">
            <rect x="0" y="0" width="50" height="35" rx="4" fill="#F59E0B" opacity="0.15" stroke="#F59E0B" strokeWidth="1.5" />
            <rect x="2" y="2" width="46" height="8" rx="2" fill="#F59E0B" opacity="0.3" />
            <text x="25" y="23" fontSize="8" fill="#D97706" fontWeight="bold" textAnchor="middle">Soporte</text>
            <circle cx="20" cy="14" r="1" fill="#F59E0B" />
            <circle cx="25" cy="14" r="1" fill="#F59E0B" />
            <circle cx="30" cy="14" r="1" fill="#F59E0B" />
        </g>

        {/* Prompt Cards/Documents */}
        <g transform="translate(50, 85)">
            {/* Card stack effect */}
            <rect x="3" y="3" width="170" height="50" rx="6" fill="#CBD5E1" opacity="0.3" />
            <rect x="2" y="2" width="170" height="50" rx="6" fill="#E2E8F0" opacity="0.5" />
            <rect x="0" y="0" width="170" height="50" rx="6" fill="white" stroke="#94A3B8" strokeWidth="1.5" />

            {/* Prompt icon + text */}
            <circle cx="15" cy="15" r="6" fill="#A855F7" opacity="0.2" />
            <path d="M12 15 L15 18 L18 12" stroke="#A855F7" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />

            {/* Prompt lines */}
            <rect x="28" y="11" width="50" height="3" rx="1.5" fill="#3B82F6" opacity="0.6" />
            <rect x="28" y="18" width="70" height="3" rx="1.5" fill="#3B82F6" opacity="0.4" />
            <rect x="28" y="25" width="80" height="3" rx="1.5" fill="#3B82F6" opacity="0.3" />

            {/* Tags */}
            <rect x="28" y="35" width="25" height="8" rx="4" fill="#10B981" opacity="0.2" stroke="#10B981" strokeWidth="1" />
            <text x="40" y="41" fontSize="6" fill="#10B981" fontWeight="bold" textAnchor="middle">Email</text>

            <rect x="57" y="35" width="30" height="8" rx="4" fill="#F59E0B" opacity="0.2" stroke="#F59E0B" strokeWidth="1" />
            <text x="72" y="41" fontSize="6" fill="#F59E0B" fontWeight="bold" textAnchor="middle">Análisis</text>

            {/* Counter badge */}
            <circle cx="155" cy="25" r="12" fill="#A855F7" />
            <text x="155" y="29" fontSize="10" fill="white" fontWeight="bold" textAnchor="middle">50+</text>
        </g>

        {/*Magic sparkles */}
        <g className="animate-float" style={{ animationDuration: '3s' }}>
            <path d="M35 60 L38 50 L41 60 L51 63 L41 66 L38 76 L35 66 L25 63 Z" fill="#FBBF24" opacity="0.8" />
            <circle cx="38" cy="63" r="1.5" fill="#FFF" opacity="0.8" />
        </g>

        <g className="animate-float" style={{ animationDuration: '3s', animationDelay: '1s' }}>
            <path d="M255 55 L257 48 L259 55 L266 57 L259 59 L257 66 L255 59 L248 57 Z" fill="#3B82F6" opacity="0.6" />
            <circle cx="257" cy="57" r="1" fill="#FFF" opacity="0.8" />
        </g>

        {/* Bottom label */}
        <text x="140" y="170" fontSize="9" fill="#888" textAnchor="middle" fontWeight="medium">Plantillas Listas por Rol y Giro</text>
    </svg>
);

// --- COMPONENTS ---

interface ModuleCardProps {
    number: string;
    title: string;
    icon: any;
    children: React.ReactNode;
    delay: string;
}

const ModuleCard: React.FC<ModuleCardProps> = ({ number, title, icon: Icon, children, delay }) => {
    const [isExpanded, setIsExpanded] = useState(false);

    return (
        <div className="relative flex gap-8 pb-16 last:pb-0 group animate-slide-up" style={{ animationDelay: delay }}>
            <div className="absolute left-[23px] top-12 bottom-0 w-0.5 bg-black/5 dark:bg-white/10 group-hover:bg-black/20 dark:group-hover:bg-white/30 transition-colors duration-500 last:hidden"></div>

            <div className="flex-shrink-0">
                <div className="
                    w-12 h-12 rounded-full bg-white dark:bg-black border-2 border-black dark:border-beige text-black dark:text-beige
                    flex items-center justify-center font-display text-xl shadow-lg z-10 relative
                    group-hover:bg-black dark:group-hover:bg-beige group-hover:text-beige dark:group-hover:text-black transition-all duration-300 group-hover:scale-110
                ">
                    {number}
                </div>
            </div>

            <div className="flex-1 pt-1">
                <div
                    className="flex items-center gap-3 mb-4 cursor-pointer"
                    onClick={() => setIsExpanded(!isExpanded)}
                >
                    <h3 className="font-display text-2xl group-hover:translate-x-2 transition-transform duration-300 text-black dark:text-beige">{title}</h3>
                    <Icon size={20} className="text-black/40 dark:text-beige/40" />
                    {isExpanded ? <ChevronUp size={20} className="ml-auto text-black dark:text-beige" /> : <ChevronDown size={20} className="ml-auto text-black dark:text-beige" />}
                </div>
                <div className={`
                    bg-white dark:bg-zinc-900 p-8 rounded-[2rem] border border-black/5 dark:border-white/10 shadow-sm 
                    text-black/70 dark:text-beige/70 leading-relaxed
                    group-hover:shadow-xl group-hover:border-black/10 dark:group-hover:border-white/20 transition-all duration-300
                    ${isExpanded ? 'space-y-4' : ''}
                `}>
                    {children}
                </div>
            </div>
        </div>
    );
};

interface LearningCardProps {
    title: string;
    description: string;
    benefit: string;
    icon: any;
    color: string;
}

const LearningCard: React.FC<LearningCardProps> = ({ title, description, benefit, icon: Icon, color }) => {
    const colorClasses: Record<string, { bg: string, text: string, border: string }> = {
        blue: { bg: 'bg-blue-50 dark:bg-blue-900/20', text: 'text-blue-600 dark:text-blue-400', border: 'border-blue-200 dark:border-blue-900/30' },
        purple: { bg: 'bg-purple-50 dark:bg-purple-900/20', text: 'text-purple-600 dark:text-purple-400', border: 'border-purple-200 dark:border-purple-900/30' },
        green: { bg: 'bg-green-50 dark:bg-green-900/20', text: 'text-green-600 dark:text-green-400', border: 'border-green-200 dark:border-green-900/30' },
        orange: { bg: 'bg-orange-50 dark:bg-orange-900/20', text: 'text-orange-600 dark:text-orange-400', border: 'border-orange-200 dark:border-orange-900/30' },
    };

    const colors = colorClasses[color] || colorClasses.blue;

    return (
        <div className="bg-white dark:bg-zinc-900 p-6 rounded-2xl border border-black/5 dark:border-white/10 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all group">
            <div className={`w-12 h-12 ${colors.bg} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                <Icon size={24} className={colors.text} />
            </div>
            <h3 className="font-bold text-lg mb-2 text-black dark:text-beige">{title}</h3>
            <p className="text-sm text-black/60 dark:text-beige/60 mb-3">{description}</p>
            <div className={`pt-3 border-t ${colors.border}`}>
                <p className="text-xs font-medium text-black/70 dark:text-beige/70">{benefit}</p>
            </div>
        </div>
    );
};

export const WorkshopView: React.FC = () => {
    return (
        <div className="max-w-7xl mx-auto py-12 px-6 md:px-12 pb-40 overflow-hidden">

            {/* HERO SECTION */}
            <div className="grid lg:grid-cols-2 gap-12 items-center mb-24 lg:mb-40 relative">
                {/* Background Blur */}
                <div className="absolute -top-20 -left-20 w-64 h-64 lg:w-96 lg:h-96 bg-purple-100 rounded-full blur-[100px] opacity-30 animate-pulse"></div>

                <div className="space-y-8 lg:space-y-10 relative z-10 order-2 lg:order-1">
                    <div className="inline-flex items-center gap-2 bg-black text-beige dark:bg-beige dark:text-black px-4 py-2 lg:px-5 rounded-full text-[10px] lg:text-xs font-bold uppercase tracking-widest animate-fade-in shadow-lg hover:scale-105 transition-transform cursor-default">
                        <Calendar size={14} /> Workshop IA
                    </div>

                    <div className="animate-slide-up">
                        <h1 className="font-display text-5xl md:text-7xl lg:text-8xl tracking-tighter leading-[0.9] text-black dark:text-beige mb-4 lg:mb-6">
                            Sé Más Eficiente <br /><span className="text-black/30 dark:text-beige/30">con IA.</span>
                        </h1>

                        <h2 className="text-xl md:text-2xl lg:text-3xl font-light leading-tight text-black/80 dark:text-beige/80 max-w-xl">
                            Transforma tu mentalidad: de "la IA me reemplaza" a <span className="font-bold relative inline-block">
                                "la IA me hace imparable"
                                <span className="absolute bottom-1 left-0 w-full h-2 lg:h-3 bg-purple-200/50 dark:bg-purple-500/30 -z-10 skew-x-12"></span>
                            </span>.
                        </h2>
                    </div>

                    <p className="text-lg lg:text-xl text-black/60 dark:text-beige/60 leading-relaxed max-w-xl animate-slide-up delay-100">
                        La IA no es un lujo. Es tu aliada diaria para ser más profesional, eficiente y estratégico, sin importar tu rol o experiencia.
                    </p>

                    <div className="flex flex-wrap gap-4 animate-slide-up delay-200">
                        <div className="flex items-center gap-2 px-4 py-2 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-300 rounded-xl text-sm font-bold border border-green-100 dark:border-green-900/30">
                            <CheckCircle2 size={16} /> 100% Práctico
                        </div>
                        <div className="flex items-center gap-2 px-4 py-2 bg-purple-50 dark:bg-purple-900/20 text-purple-700 dark:text-purple-300 rounded-xl text-sm font-bold border border-purple-100 dark:border-purple-900/30">
                            <Rocket size={16} /> Resultados Inmediatos
                        </div>
                        <div className="flex items-center gap-2 px-4 py-2 bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 rounded-xl text-sm font-bold border border-blue-100 dark:border-blue-900/30">
                            <Users size={16} /> Para Todos los Roles
                        </div>
                    </div>
                </div>

                <div className="relative flex justify-center lg:justify-end animate-fade-in delay-300 order-1 lg:order-2 mb-8 lg:mb-0">
                    <WorkshopHeroSVG className="w-full max-w-xs md:max-w-md lg:max-w-lg relative z-10 drop-shadow-2xl hover:scale-[1.02] transition-transform duration-700" />
                </div>
            </div>

            {/* TRANSFORMACIÓN */}
            <div className="mb-40">
                <div className="bg-gradient-to-br from-purple-50 via-blue-50 to-green-50 dark:from-purple-900/10 dark:via-blue-900/10 dark:to-green-900/10 rounded-[3rem] p-8 md:p-16 border border-purple-100 dark:border-purple-900/20 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-purple-200 dark:bg-purple-900/30 rounded-full blur-[120px] opacity-30"></div>

                    <div className="relative z-10">
                        <h2 className="font-display text-4xl md:text-5xl mb-6 text-center text-black dark:text-beige">La Verdadera Transformación</h2>
                        <p className="text-lg text-black/70 dark:text-beige/70 leading-relaxed mb-12 text-center max-w-4xl mx-auto">
                            En scAIe creemos que la verdadera transformación empieza en la mente: pasar de ver la IA como algo "complejo" o "para expertos" a reconocerla como un socio que multiplica tus capacidades.
                        </p>

                        <div className="grid md:grid-cols-3 gap-6">
                            <div className="bg-white dark:bg-zinc-900 p-6 rounded-2xl shadow-sm text-center border border-purple-100 dark:border-purple-900/30">
                                <div className="w-16 h-16 bg-purple-100 dark:bg-purple-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <Lightbulb size={32} className="text-purple-600 dark:text-purple-400" />
                                </div>
                                <h3 className="font-bold text-lg mb-2 text-black dark:text-beige">Cambia la Mentalidad</h3>
                                <p className="text-sm text-black/60 dark:text-beige/60">De ver la IA como amenaza a verla como tu mejor aliada para crecer profesionalmente.</p>
                            </div>
                            <div className="bg-white dark:bg-zinc-900 p-6 rounded-2xl shadow-sm text-center border border-blue-100 dark:border-blue-900/30">
                                <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <TrendingUp size={32} className="text-blue-600 dark:text-blue-400" />
                                </div>
                                <h3 className="font-bold text-lg mb-2 text-black dark:text-beige">Elimina Brechas</h3>
                                <p className="text-sm text-black/60 dark:text-beige/60">Juniors analizan como seniors. Seniors innovan como visionarios. Todos crecen.</p>
                            </div>
                            <div className="bg-white dark:bg-zinc-900 p-6 rounded-2xl shadow-sm text-center border border-green-100 dark:border-green-900/30">
                                <div className="w-16 h-16 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <Sparkles size={32} className="text-green-600 dark:text-green-400" />
                                </div>
                                <h3 className="font-bold text-lg mb-2 text-black dark:text-beige">Herramientas Gratis</h3>
                                <p className="text-sm text-black/60 dark:text-beige/60">Usa IA gratuita para generar contenido, resumir info y tomar decisiones informadas.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* OBJETIVO SECTION */}
            <div className="mb-40">
                <div className="text-center mb-16">
                    <h2 className="font-display text-5xl mb-6 text-black dark:text-beige">Objetivo del Workshop</h2>
                    <p className="text-xl text-black/60 dark:text-beige/60 max-w-3xl mx-auto leading-relaxed">
                        Hacer que cada persona –desde operativos hasta directivos– vea la IA como un aliado accesible que multiplica sus capacidades diarias.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <LearningCard
                        icon={Zap}
                        title="Eficiencia sin Costos"
                        description="Mejorar procesos cotidianos con IA free"
                        benefit="Libera tiempo para tareas de alto valor y potencia todos los roles"
                        color="blue"
                    />
                    <LearningCard
                        icon={TrendingUp}
                        title="Eliminar Brechas"
                        description="Juniors más profesionales, seniors más innovadores"
                        benefit="Todos se vuelven más eficientes con análisis y creatividad mejorados"
                        color="purple"
                    />
                    <LearningCard
                        icon={BrainCircuit}
                        title="IA como Aliada"
                        description="Integrar IA en el día a día de forma natural"
                        benefit="Genera contenido, resume documentos y apoya decisiones clave"
                        color="green"
                    />
                    <LearningCard
                        icon={Rocket}
                        title="Cultura de Crecimiento"
                        description="Mentalidad ágil y multiplicador humano"
                        benefit="Organización más ordenada, innovadora y escalable"
                        color="orange"
                    />
                </div>
            </div>

            {/* METHODOLOGY SECTION */}
            <div className="mb-40 relative">
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-transparent via-black/5 dark:via-white/10 to-transparent hidden lg:block left-[50%] -translate-x-1/2"></div>

                <div className="bg-white dark:bg-zinc-900 rounded-[3rem] p-8 md:p-20 border border-black/5 dark:border-white/10 relative overflow-hidden shadow-xl">
                    <div className="text-center mb-20 relative z-10 animate-slide-up">
                        <div className="inline-block p-3 rounded-2xl bg-black text-white dark:bg-beige dark:text-black shadow-sm mb-6">
                            <Target size={32} />
                        </div>
                        <h2 className="font-display text-5xl mb-4 text-black dark:text-beige">Metodología</h2>
                        <p className="text-xl text-black/60 dark:text-beige/60">Enfocada en tu realidad empresarial. Click para expandir cada fase.</p>
                    </div>

                    <div className="max-w-4xl mx-auto relative z-10">
                        <ModuleCard number="1" title="Assessment Previo" icon={CheckCircle2} delay="0ms">
                            <p className="font-medium text-black dark:text-beige mb-3">Personalizado y Gratuito</p>
                            <div className="space-y-3 text-sm">
                                <p>📊 Analizamos el giro de tu empresa, roles involucrados y desafíos diarios (ej. carga administrativa, decisiones basadas en datos dispersos).</p>
                                <p>🎯 Identificamos oportunidades específicas: herramientas IA gratuitas adaptadas a tu industria, para que cada recomendación sea relevante y accionable.</p>
                                <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-xl mt-4 border border-blue-100 dark:border-blue-900/30">
                                    <p className="text-xs font-bold text-blue-900 dark:text-blue-200 mb-1">Resultado del Assessment:</p>
                                    <p className="text-xs text-blue-800 dark:text-blue-300">Casos de uso específicos para tu giro + herramientas recomendadas + plan de implementación inmediata.</p>
                                </div>
                            </div>
                        </ModuleCard>

                        <ModuleCard number="2" title="Workshop Interactivo" icon={Video} delay="200ms">
                            <p className="font-medium text-black dark:text-beige mb-3">2 a 4 Horas de Práctica Intensiva</p>
                            <div className="space-y-4 text-sm">
                                <div>
                                    <p className="font-bold text-black dark:text-beige mb-2">✨ Explicamos cómo la IA es un aliado accesible:</p>
                                    <ul className="ml-4 space-y-1">
                                        <li>• Demos prácticas de generación de contenido (ej. prompts para informes creativos)</li>
                                        <li>• Resúmenes inteligentes de documentos largos</li>
                                        <li>• Apoyo en decisiones (ej. análisis de opciones con datos reales)</li>
                                    </ul>
                                </div>
                                <div>
                                    <p className="font-bold text-black dark:text-beige mb-2">🎯 Casos adaptados a tu giro:</p>
                                    <p>Desde retail hasta servicios profesionales, mostrando cómo IA gratis resuelve problemas cotidianos específicos de tu industria.</p>
                                </div>
                                <div>
                                    <p className="font-bold text-black dark:text-beige mb-2">👥 Actividades hands-on:</p>
                                    <p>Cada participante configura herramientas en vivo, transformando su mentalidad de "no sé" a "puedo hacerlo ya".</p>
                                </div>
                                <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-xl mt-4 border border-green-100 dark:border-green-900/30">
                                    <p className="text-xs font-bold text-green-900 dark:text-green-200 mb-1">Énfasis en todos los roles:</p>
                                    <p className="text-xs text-green-800 dark:text-green-300">Operativos resumiendo emails, gerentes generando estrategias, juniors elevando su profesionalismo.</p>
                                </div>
                            </div>
                        </ModuleCard>

                        <ModuleCard number="3" title="Kit de Implementación" icon={BookOpen} delay="400ms">
                            <p className="font-medium text-black dark:text-beige mb-3">Para uso inmediato post-workshop</p>
                            <div className="grid md:grid-cols-2 gap-4 text-sm">
                                <div className="bg-purple-50 dark:bg-purple-900/20 p-4 rounded-xl border border-purple-100 dark:border-purple-900/30">
                                    <FileText size={20} className="text-purple-600 dark:text-purple-400 mb-2" />
                                    <p className="font-bold text-black dark:text-beige mb-1">Repositorio Completo</p>
                                    <p className="text-xs">Herramientas gratuitas, prompts personalizados y flujos por rol/giro empresarial.</p>
                                </div>
                                <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-xl border border-blue-100 dark:border-blue-900/30">
                                    <Video size={20} className="text-blue-600 dark:text-blue-400 mb-2" />
                                    <p className="font-bold text-black dark:text-beige mb-1">Grabación + Materiales</p>
                                    <p className="text-xs">Video de la sesión y recursos descargables para reforzar la nueva mentalidad en el equipo.</p>
                                </div>
                            </div>
                        </ModuleCard>
                    </div>
                </div>
            </div>

            {/* LEARNINGS & APPLICATIONS GRID */}
            <div className="mb-40">
                <div className="text-center mb-20 animate-slide-up">
                    <h2 className="font-display text-5xl mb-6 text-black dark:text-beige">Aprendizajes Clave</h2>
                    <p className="text-xl text-black/60 dark:text-beige/60 max-w-2xl mx-auto font-light">
                        IA como aliada para todos: desde generación de contenido hasta toma de decisiones.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-8 mb-16">
                    {/* Key Learnings */}
                    <div className="bg-black dark:bg-zinc-900 text-beige p-10 rounded-[2.5rem] shadow-2xl border border-transparent dark:border-white/10">
                        <h3 className="font-display text-3xl mb-8 flex items-center gap-3"><BrainCircuit /> Competencias IA</h3>
                        <div className="space-y-6">
                            <div className="border-b border-white/10 pb-4">
                                <div className="flex items-center gap-2 mb-2">
                                    <FileText size={18} className="text-blue-400" />
                                    <h4 className="font-bold text-white">Generación de Contenido</h4>
                                </div>
                                <p className="text-sm text-beige/70">Crear textos, ideas y materiales profesionales rápidamente.</p>
                                <p className="text-xs text-beige/50 mt-2">→ Juniors generan reportes senior-level; todos ahorran horas en redacción diaria.</p>
                            </div>
                            <div className="border-b border-white/10 pb-4">
                                <div className="flex items-center gap-2 mb-2">
                                    <BookOpen size={18} className="text-green-400" />
                                    <h4 className="font-bold text-white">Resúmenes Inteligentes</h4>
                                </div>
                                <p className="text-sm text-beige/70">Condensar información compleja para decisiones rápidas.</p>
                                <p className="text-xs text-beige/50 mt-2">→ Elimina sobrecarga informativa; apoya tomas de decisiones en reuniones o análisis.</p>
                            </div>
                            <div className="border-b border-white/10 pb-4">
                                <div className="flex items-center gap-2 mb-2">
                                    <BarChart size={18} className="text-purple-400" />
                                    <h4 className="font-bold text-white">Apoyo en Decisiones</h4>
                                </div>
                                <p className="text-sm text-beige/70">Analizar opciones y escenarios con IA gratuita.</p>
                                <p className="text-xs text-beige/50 mt-2">→ Transforma mentalidad: de intuición a data-driven, potenciando a todos los roles.</p>
                            </div>
                            <div>
                                <div className="flex items-center gap-2 mb-2">
                                    <Award size={18} className="text-yellow-400" />
                                    <h4 className="font-bold text-white">Profesionalismo Elevado</h4>
                                </div>
                                <p className="text-sm text-beige/70">Usar IA para tareas operativas y estratégicas.</p>
                                <p className="text-xs text-beige/50 mt-2">→ Borra brecha jr-sr: todos se vuelven más eficientes, ordenados y escalables.</p>
                            </div>
                        </div>
                    </div>

                    {/* Applications */}
                    <div className="bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 p-10 rounded-[2.5rem] border border-blue-100 dark:border-blue-900/30">
                        <h3 className="font-display text-3xl mb-8 flex items-center gap-3 text-black dark:text-beige"><Briefcase /> Aplicaciones por Área</h3>
                        <div className="space-y-4">
                            {[
                                { area: "Administración", use: "Agendas inteligentes, resumir correos y documentos para decisiones diarias.", icon: FileText },
                                { area: "Finanzas", use: "Resumir reportes financieros, generar proyecciones básicas y analizar gastos.", icon: BarChart },
                                { area: "Ventas / CRM", use: "Crear propuestas personalizadas, resumir interacciones y priorizar leads.", icon: TrendingUp },
                                { area: "Soporte", use: "Generar respuestas rápidas, resumir tickets y decidir soluciones.", icon: MessageSquare },
                                { area: "Dirección", use: "Resumir informes ejecutivos, generar estrategias y apoyar decisiones con insights.", icon: Target }
                            ].map((item, i) => (
                                <div key={i} className="flex items-start gap-4 p-4 bg-white dark:bg-black rounded-xl shadow-sm border border-blue-100 dark:border-white/10 hover:shadow-md transition-all">
                                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 text-white flex items-center justify-center font-bold text-sm flex-shrink-0">
                                        <item.icon size={18} />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-black dark:text-beige text-sm mb-1">{item.area}</h4>
                                        <p className="text-xs text-black/60 dark:text-beige/60">{item.use}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* TARGET AUDIENCE & CTA */}
            <div className="bg-black dark:bg-zinc-900 text-beige rounded-[2rem] lg:rounded-[3rem] p-8 md:p-16 lg:p-24 relative overflow-hidden border border-black dark:border-white/10 shadow-2xl group">
                {/* Animated Background */}
                <div className="absolute top-0 right-0 w-[400px] lg:w-[800px] h-[400px] lg:h-[800px] bg-white/5 rounded-full blur-[100px] lg:blur-[150px] -mr-20 lg:-mr-60 -mt-20 lg:-mt-60 pointer-events-none animate-pulse" style={{ animationDuration: '8s' }}></div>

                <div className="relative z-10 grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                    <div className="space-y-6 lg:space-y-8">
                        <h2 className="font-display text-4xl md:text-5xl lg:text-7xl mb-4 lg:mb-6 leading-none">¿Para Quién<br />Es Este Workshop?</h2>

                        <div className="space-y-4">
                            <div className="flex items-start gap-3">
                                <CheckCircle2 className="mt-1 flex-shrink-0 text-white" size={24} />
                                <div>
                                    <p className="text-lg text-white font-medium mb-1">Empresas en Transformación</p>
                                    <p className="text-sm text-beige/70">Que quieran transformar la mentalidad de su equipo hacia la IA como aliada estratégica.</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-3">
                                <CheckCircle2 className="mt-1 flex-shrink-0 text-white" size={24} />
                                <div>
                                    <p className="text-lg text-white font-medium mb-1">Equipos Diversos</p>
                                    <p className="text-sm text-beige/70">Con roles variados (operativos, gerentes, jrs, srs) que usan herramientas básicas como Excel o email.</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-3">
                                <CheckCircle2 className="mt-1 flex-shrink-0 text-white" size={24} />
                                <div>
                                    <p className="text-lg text-white font-medium mb-1">Líderes Eficientes</p>
                                    <p className="text-sm text-beige/70">Que buscan eficiencia diaria sin inversiones grandes, potenciando a todas las personas en la organización.</p>
                                </div>
                            </div>
                        </div>

                        <div className="pt-6 border-t border-white/10">
                            <div className="flex items-center gap-3 mb-2">
                                <Clock size={20} className="text-white" />
                                <p className="text-sm font-medium text-white">Duración: 2-4 horas</p>
                            </div>
                            <div className="flex items-center gap-3">
                                <Star size={20} className="text-white" />
                                <p className="text-sm font-medium text-white">100% práctico con resultados inmediatos</p>
                            </div>
                        </div>
                    </div>

                    <div className="relative">
                        <div className="absolute inset-0 bg-gradient-to-r from-beige/20 to-white/20 blur-2xl transform rotate-6 scale-105 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>

                        <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-[2rem] lg:rounded-[3rem] p-8 lg:p-12 relative overflow-hidden hover:scale-[1.02] transition-transform duration-500">
                            <div className="relative z-10">
                                <div className="text-center mb-8">
                                    <PromptLibrarySVG className="w-32 h-24 mx-auto mb-6" />
                                    <p className="text-xs font-bold text-beige/60 uppercase tracking-[0.2em] mb-2">Incluido en el Workshop</p>
                                    <p className="text-2xl font-display text-white mb-2">Biblioteca de Prompts</p>
                                    <p className="text-sm text-beige/70">Plantillas listas para usar en tu día a día</p>
                                </div>

                                <div className="space-y-3 mb-8">
                                    <div className="flex items-center gap-2 text-sm">
                                        <CheckCircle2 size={16} className="text-green-400 flex-shrink-0" />
                                        <span>Assessment personalizado gratuito</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-sm">
                                        <CheckCircle2 size={16} className="text-green-400 flex-shrink-0" />
                                        <span>Kit de implementación completo</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-sm">
                                        <CheckCircle2 size={16} className="text-green-400 flex-shrink-0" />
                                        <span>Grabación y materiales descargables</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-sm">
                                        <CheckCircle2 size={16} className="text-green-400 flex-shrink-0" />
                                        <span>Casos adaptados a tu giro</span>
                                    </div>
                                </div>

                                <button className="w-full py-4 lg:py-5 bg-beige text-black font-bold text-base lg:text-lg rounded-xl lg:rounded-2xl hover:scale-105 hover:shadow-xl hover:bg-white transition-all duration-300 relative overflow-hidden group/btn">
                                    <span className="relative z-10 flex items-center justify-center gap-2">
                                        Agendar Workshop <ArrowRight size={20} className="group-hover/btn:translate-x-1 transition-transform" />
                                    </span>
                                </button>

                                <p className="text-xs text-beige/50 mt-4 text-center">Transformamos equipos completos en 1 sesión</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    );
};
