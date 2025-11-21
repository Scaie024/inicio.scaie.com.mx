import React from 'react';
import { Linkedin, ArrowUpRight, Users, Brain, HeartHandshake, Code2, TrendingUp, Sparkles } from 'lucide-react';

// --- IMPROVED CHARACTER AVATARS (Flat Art Style) ---

const AvatarArturo = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 200 200" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="100" cy="100" r="90" fill="#E3F2FD" /> {/* Light Pastel Blue */}

    {/* Hair Back */}
    <path d="M60 70C60 40 80 20 100 20C120 20 140 40 140 70V100H60V70Z" fill="#2C3E50" />

    {/* Face Shape */}
    <path d="M65 75C65 45 135 45 135 75V125C135 155 115 170 100 170C85 170 65 155 65 125V75Z" fill="#FFDFC4" />
    <path d="M65 75V90H135V75C135 45 65 45 65 75Z" fill="#FFDFC4" /> {/* Forehead fix */}

    {/* Hair Front */}
    <path d="M140 60C140 60 120 20 100 20C80 20 60 50 60 75V90L70 60C80 40 120 40 140 60Z" fill="#2C3E50" />

    {/* Glasses */}
    <g transform="translate(0, 5)">
      <circle cx="82" cy="90" r="12" fill="rgba(255,255,255,0.4)" stroke="#333" strokeWidth="2" />
      <circle cx="118" cy="90" r="12" fill="rgba(255,255,255,0.4)" stroke="#333" strokeWidth="2" />
      <line x1="94" y1="90" x2="106" y2="90" stroke="#333" strokeWidth="2" />
      <line x1="60" y1="85" x2="70" y2="90" stroke="#333" strokeWidth="2" /> {/* Arms */}
      <line x1="130" y1="90" x2="140" y2="85" stroke="#333" strokeWidth="2" />
    </g>

    {/* Eyes (behind glasses) */}
    <circle cx="82" cy="95" r="2" fill="#333" />
    <circle cx="118" cy="95" r="2" fill="#333" />

    {/* Smile */}
    <path d="M88 135Q100 140 112 135" stroke="#333" strokeWidth="1.5" strokeLinecap="round" fill="none" />

    {/* Shirt */}
    <path d="M40 200C40 160 70 155 100 155C130 155 160 160 160 200" fill="#34495E" />
    <path d="M100 155L100 200" stroke="#2C3E50" strokeWidth="1" />
    <path d="M85 155L100 180L115 155" fill="#FFFFFF" /> {/* Collar */}
  </svg>
);

const AvatarMarypaz = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 200 200" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="100" cy="100" r="90" fill="#F3E5F5" /> {/* Light Pastel Purple */}

    {/* Hair Back (Long) */}
    <path d="M50 80C50 30 150 30 150 80V170C150 180 130 180 130 170V140H70V170C70 180 50 180 50 170V80Z" fill="#5D4037" />

    {/* Face */}
    <path d="M68 80C68 50 132 50 132 80V125C132 150 110 165 100 165C90 165 68 150 68 125V80Z" fill="#FFDFC4" />

    {/* Hair Front/Bangs */}
    <path d="M132 100C132 100 132 50 100 50C68 50 68 100 68 100C68 100 80 60 100 60C120 60 132 100 132 100Z" fill="#5D4037" />

    {/* Eyes */}
    <circle cx="85" cy="100" r="2.5" fill="#333" />
    <circle cx="115" cy="100" r="2.5" fill="#333" />

    {/* Blush */}
    <circle cx="75" cy="115" r="4" fill="#FFB7B2" opacity="0.6" />
    <circle cx="125" cy="115" r="4" fill="#FFB7B2" opacity="0.6" />

    {/* Smile */}
    <path d="M90 135Q100 142 110 135" stroke="#333" strokeWidth="1.5" strokeLinecap="round" fill="none" />

    {/* Shirt */}
    <path d="M45 200C45 170 75 165 100 165C125 165 155 170 155 200" fill="#FFFFFF" />
    <path d="M100 165L100 185" stroke="#DDD" strokeWidth="1" />
  </svg>
);

const AvatarLeonardo = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 200 200" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="100" cy="100" r="90" fill="#FFF3E0" /> {/* Light Pastel Orange */}

    {/* Face */}
    <path d="M65 80C65 50 135 50 135 80V125C135 155 115 165 100 165C85 165 65 155 65 125V80Z" fill="#E0AC69" /> {/* Tan Skin */}

    {/* Hair */}
    <path d="M60 75C60 40 80 25 100 25C120 25 140 40 140 75V90H60V75Z" fill="#1A1A1A" />
    <path d="M140 75V60C140 60 120 30 100 30C80 30 60 60 60 60V75H140Z" fill="#1A1A1A" />

    {/* Beard/Stubble (Optional, adds detail) */}
    <path d="M65 120C65 145 85 165 100 165C115 165 135 145 135 120V110H65V120Z" fill="#000000" opacity="0.1" />

    {/* Eyes */}
    <circle cx="82" cy="95" r="2.5" fill="#333" />
    <circle cx="118" cy="95" r="2.5" fill="#333" />

    {/* Smile */}
    <path d="M88 135Q100 140 112 135" stroke="#333" strokeWidth="1.5" strokeLinecap="round" fill="none" />

    {/* Shirt */}
    <path d="M40 200C40 165 70 160 100 160C130 160 160 165 160 200" fill="#2C3E50" />
    <path d="M100 160L100 200" stroke="#1A252F" strokeWidth="1" />
    <rect x="92" y="160" width="16" height="40" fill="#95A5A6" /> {/* Tie */}
  </svg>
);

const AvatarAriel = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 200 200" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="100" cy="100" r="90" fill="#E8F5E9" /> {/* Light Pastel Green */}

    {/* Hair Back (Bob Cut) */}
    <path d="M60 80C60 40 140 40 140 80V140C140 150 130 150 120 140H80C70 150 60 150 60 140V80Z" fill="#212121" />

    {/* Face */}
    <path d="M68 80C68 50 132 50 132 80V125C132 150 110 165 100 165C90 165 68 150 68 125V80Z" fill="#FFDFC4" />

    {/* Hair Front/Side Sweep */}
    <path d="M60 80C60 50 100 40 140 80V100C140 100 120 60 100 60C80 60 60 100 60 100V80Z" fill="#212121" />

    {/* Eyes */}
    <circle cx="85" cy="100" r="2.5" fill="#333" />
    <circle cx="115" cy="100" r="2.5" fill="#333" />

    {/* Smile */}
    <path d="M90 135Q100 140 110 135" stroke="#333" strokeWidth="1.5" strokeLinecap="round" fill="none" />

    {/* Earrings (Detail) */}
    <circle cx="62" cy="115" r="3" fill="#FFD700" />
    <circle cx="138" cy="115" r="3" fill="#FFD700" />

    {/* Shirt/Blazer */}
    <path d="M45 200C45 170 75 165 100 165C125 165 155 170 155 200" fill="#263238" /> {/* Dark Blazer */}
    <path d="M100 165L85 200H115L100 165Z" fill="#FFFFFF" /> {/* White inner shirt */}
  </svg>
);

export const TeamView: React.FC = () => {

  const team = [
    {
      id: "arturo",
      name: "Arturo Pinzón",
      role: "Cofundador & CTO",
      linkedin: "https://www.linkedin.com/in/arturo-pinzon-047b38185/",
      component: AvatarArturo,
      icon: Brain,
      tag: "Visión Tecnológica",
      desc: "Visión tecnológica e innovadora sin límites. Arturo es el cerebro detrás de la arquitectura de todas nuestras soluciones de IA local-first y cloud-ready. Con más de 12 años implementando sistemas de inteligencia artificial en pymes y despachos, define las estrategias técnicas que permiten que una empresa mediana tenga agentes inteligentes, automatizaciones robustas y bases de conocimiento privadas sin depender de proveedores externos caros. Él asegura que la tecnología sea potente, pero sobre todo práctica, segura y escalable con los recursos reales del cliente."
    },
    {
      id: "marypaz",
      name: "Marypaz Santín",
      role: "Cofundadora & VP Comercial",
      linkedin: null, // Mitzy (Marypaz) no tiene LinkedIn
      component: AvatarMarypaz,
      icon: HeartHandshake,
      tag: "Relaciones Humanas",
      desc: "Experta en relaciones humanas y estrategia comercial. Con una trayectoria directiva en el sector de telecomunicaciones y ventas B2B, Marypaz entiende perfectamente cómo piensan y deciden los dueños y directores de pymes mexicanas. Es la responsable de traducir necesidades del cliente en soluciones concretas que generen retorno rápido. Su fortaleza: hacer que la adopción de IA sea natural para los equipos, eliminando resistencias y logrando que las personas amen usar las herramientas que implementamos."
    },
    {
      id: "leonardo",
      name: "Leonardo Escobar",
      role: "Cofundador & COO",
      linkedin: "https://www.linkedin.com/in/leonardo-escobar-/",
      component: AvatarLeonardo,
      icon: Code2,
      tag: "Operaciones & Procesos",
      desc: "Especialista en operaciones, procesos y metodologías. Leonardo es el guardián del Framework OPT y el responsable de que cada proyecto tenga una base organizacional y de procesos impecable antes de tocar tecnología. Con experiencia dirigiendo operaciones en firmas de servicios profesionales, detecta ineficiencias en minutos y las convierte en oportunidades de automatización real. Gracias a él, nuestros clientes logran reducciones de tiempo del 30-50 % incluso antes de encender el primer agente de IA."
    },
    {
      id: "ariel",
      name: "Ariel Martínez",
      role: "Cofundador & CFO",
      linkedin: "https://www.linkedin.com/in/ariel-martinez-cfo/",
      component: AvatarAriel,
      icon: TrendingUp,
      tag: "Visión Financiera",
      desc: "Visión financiera y contable implacable. Ariel garantiza que cada proyecto sea económicamente viable y rentable desde el mes 1. Experto en finanzas corporativas y contabilidad para pymes, modela el ROI de cada implementación, optimiza costos de herramientas y estructura los entregables para que la inversión en IA se pague sola rápidamente. Es quien hace que la innovación tecnológica sea accesible: “Si no genera más de lo que cuesta, no lo implementamos”."
    }
  ];

  return (
    <div className="max-w-7xl mx-auto py-12 px-6 md:px-12 animate-slide-up pb-40">

      {/* HERO SECTION */}
      <div className="mb-24 text-center">
        <div className="inline-flex items-center gap-2 bg-black text-beige dark:bg-beige dark:text-black px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest shadow-lg mb-8">
          <Users size={12} /> Nuestro Equipo
        </div>

        <h1 className="font-display text-4xl md:text-6xl tracking-tighter leading-tight text-black dark:text-beige mb-8 max-w-4xl mx-auto">
          Personas scAIe: <br />
          <span className="text-black/40 dark:text-beige/40">El Equipo Humano Detrás de la Transformación Real</span>
        </h1>

        <div className="max-w-3xl mx-auto bg-white dark:bg-zinc-900 rounded-[2.5rem] p-8 md:p-12 border border-black/10 dark:border-white/10 shadow-sm text-left">
          <h3 className="font-bold text-lg mb-4 flex items-center gap-2 text-black dark:text-beige">
            <Sparkles size={18} className="text-black dark:text-beige" />
            Convicción Absoluta
          </h3>
          <p className="text-lg text-black/80 dark:text-beige/80 leading-relaxed mb-6">
            La IA nunca va a sustituir a las personas. La IA está aquí para potenciarlas, para que cada profesional haga más, mejor y con mayor impacto, usando los recursos que realmente tiene a su alcance (sin necesidad de presupuestos millonarios ni equipos de datos).
          </p>
          <p className="text-sm text-black/60 dark:text-beige/60 leading-relaxed">
            Por eso nuestro equipo está formado por cuatro personas apasionadas que combinan experiencia técnica profunda con conocimiento real del mundo empresarial mexicano. No somos consultores de escritorio ni vendedores de humo: implementamos, medimos resultados y nos ensuciamos las manos junto a ti hasta que la solución funcione y genere dinero.
          </p>
        </div>
      </div>

      {/* TEAM GRID */}
      <div className="grid md:grid-cols-2 gap-8">
        {team.map((member) => (
          <div key={member.id} className="group bg-white dark:bg-zinc-900 border border-black/10 dark:border-white/10 rounded-[3rem] overflow-hidden hover:shadow-xl transition-all duration-500 hover:-translate-y-1 flex flex-col">

            {/* Header / Avatar */}
            <div className="bg-beige/30 dark:bg-white/5 h-64 relative flex items-center justify-center overflow-hidden border-b border-black/5 dark:border-white/5 group-hover:bg-beige/50 dark:group-hover:bg-white/10 transition-colors">
              <div className="transform group-hover:scale-110 transition-transform duration-700">
                <member.component className="w-48 h-48 drop-shadow-xl" />
              </div>

              {/* Floating Tag */}
              <div className="absolute top-6 right-6 bg-white/80 dark:bg-black/80 backdrop-blur-sm px-3 py-1 rounded-full border border-black/5 dark:border-white/10 text-[10px] font-bold uppercase tracking-widest flex items-center gap-2 text-black dark:text-beige">
                <member.icon size={12} /> {member.tag}
              </div>
            </div>

            {/* Content */}
            <div className="p-8 md:p-10 flex-1 flex flex-col">
              <div className="mb-6">
                <h3 className="font-display text-3xl text-black dark:text-beige mb-1">{member.name}</h3>
                <p className="text-xs font-bold text-black/40 dark:text-beige/40 uppercase tracking-widest">{member.role}</p>
              </div>

              <p className="text-sm text-black/70 dark:text-beige/70 leading-relaxed mb-8 font-light flex-1">
                {member.desc}
              </p>

              {/* LinkedIn Button (Conditional) */}
              {member.linkedin ? (
                <a
                  href={member.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-3 w-full p-4 border border-black/10 dark:border-white/10 rounded-2xl hover:bg-black hover:text-beige dark:hover:bg-beige dark:hover:text-black hover:border-black dark:hover:border-beige transition-all group/btn bg-white dark:bg-black/20 mt-auto text-black dark:text-beige"
                >
                  <Linkedin size={18} />
                  <span className="text-xs font-bold uppercase tracking-wide">Conectar</span>
                  <ArrowUpRight size={14} className="opacity-50 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
                </a>
              ) : (
                <div className="w-full p-4 border border-black/5 dark:border-white/5 rounded-2xl bg-black/5 dark:bg-white/5 text-black/30 dark:text-beige/30 flex items-center justify-center gap-2 cursor-not-allowed mt-auto">
                  <span className="text-xs font-bold uppercase tracking-wide">Contacto Directo</span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* FOOTER QUOTE */}
      <div className="mt-24 text-center">
        <h2 className="font-display text-3xl md:text-5xl mb-6 text-black dark:text-beige">
          Nosotros no vendemos IA.<br />
          <span className="text-black/40 dark:text-beige/40">Empoderamos personas.</span>
        </h2>
        <p className="text-black/60 dark:text-beige/60 max-w-xl mx-auto">
          En scAIe creemos que la verdadera transformación no está en la herramienta, sino en las personas que la usan.
        </p>
      </div>

    </div>
  );
};