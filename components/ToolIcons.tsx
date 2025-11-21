import React from 'react';

interface ToolIconProps {
  name: string;
  className?: string;
}

export const ToolIcon: React.FC<ToolIconProps> = ({ name, className = "w-12 h-12" }) => {
  const normalizedName = name.toLowerCase();

  switch (normalizedName) {
    // ==============================================
    // BRANDING
    // ==============================================
    case 'scaie-logo':
      return (
        <svg viewBox="0 0 200 60" fill="currentColor" className={className} aria-label="scAIe Logo">
          <text x="0" y="48" fontFamily="'Archivo Black', sans-serif" fontSize="52" letterSpacing="-3" fill="currentColor">
            scAIe
          </text>
          <circle cx="160" cy="38" r="6" fill="currentColor" className="animate-pulse"/>
        </svg>
      );

    case 'scai-avatar':
      return (
         <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={className}>
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"/>
            <path d="M12 6v2"/>
            <path d="M12 16v2"/>
            <path d="M8 12h8"/>
            <circle cx="12" cy="12" r="2" fill="currentColor"/>
            <path d="M16 8l-1.5 1.5"/>
            <path d="M8 16l1.5-1.5"/>
            <path d="M8 8l1.5 1.5"/>
            <path d="M16 16l-1.5-1.5"/>
         </svg>
      );

    // ==============================================
    // DIAGRAMS (Custom Ad-Hoc SVGs)
    // ==============================================
    
    case 'diagram-messy':
      // Represents: Excel sheets, Emails, Phone calls interacting chaotically
      return (
        <svg viewBox="0 0 200 150" fill="none" stroke="currentColor" strokeWidth="2" className={className}>
            {/* Excel Files scattered */}
            <rect x="20" y="20" width="40" height="50" rx="4" fill="currentColor" fillOpacity="0.1"/>
            <path d="M30 35h20M30 45h20M30 55h10" strokeOpacity="0.5"/>
            
            <rect x="140" y="80" width="40" height="50" rx="4" fill="currentColor" fillOpacity="0.1"/>
            <path d="M150 95h20M150 105h20M150 115h10" strokeOpacity="0.5"/>

            {/* Email Envelope */}
            <rect x="80" y="10" width="50" height="35" rx="2" stroke="currentColor"/>
            <path d="M80 10l25 20 25-20"/>

            {/* Chaotic Lines connecting them */}
            <path d="M60 45 C 90 45, 70 25, 80 25" strokeDasharray="4 4"/>
            <path d="M105 45 C 105 80, 140 60, 140 90" strokeDasharray="4 4"/>
            <path d="M50 70 C 60 110, 120 110, 140 100" strokeDasharray="4 4"/>
            
            <circle cx="100" cy="75" r="15" fill="currentColor" fillOpacity="0.2"/>
            <path d="M95 70l10 10M105 70l-10 10" stroke="currentColor"/>
        </svg>
      );

    case 'diagram-clean':
      // Represents: Central DB Hub with organized inputs/outputs
      return (
        <svg viewBox="0 0 200 150" fill="none" stroke="currentColor" strokeWidth="2" className={className}>
            {/* Central HUB (Database) */}
            <ellipse cx="100" cy="120" rx="40" ry="15" fill="currentColor"/>
            <path d="M60 80v40c0 8 18 15 40 15s40-7 40-15V80" fill="currentColor" fillOpacity="0.2"/>
            <ellipse cx="100" cy="80" rx="40" ry="15" fill="currentColor" fillOpacity="0.1" stroke="currentColor"/>

            {/* Inputs Flowing In */}
            <path d="M40 30 Q 40 80 70 85" markerEnd="url(#arrow)"/>
            <rect x="20" y="10" width="30" height="30" rx="4" stroke="currentColor"/>
            <text x="25" y="30" fontSize="10" fill="currentColor" stroke="none">API</text>

            <path d="M100 30 Q 100 60 100 65" markerEnd="url(#arrow)"/>
            <rect x="85" y="10" width="30" height="30" rx="4" stroke="currentColor"/>
            <text x="90" y="30" fontSize="10" fill="currentColor" stroke="none">ERP</text>

            <path d="M160 30 Q 160 80 130 85" markerEnd="url(#arrow)"/>
            <rect x="150" y="10" width="30" height="30" rx="4" stroke="currentColor"/>
            <text x="155" y="30" fontSize="10" fill="currentColor" stroke="none">WEB</text>
        </svg>
      );

    case 'hardware-mini-pc':
       return (
         <svg viewBox="0 0 200 120" fill="none" stroke="currentColor" strokeWidth="2" className={className}>
             {/* The Box */}
             <rect x="40" y="30" width="120" height="60" rx="4" fill="currentColor" fillOpacity="0.05"/>
             
             {/* Ports */}
             <rect x="50" y="50" width="20" height="10" rx="1" fill="currentColor"/>
             <rect x="80" y="50" width="20" height="10" rx="1" fill="currentColor"/>
             <circle cx="120" cy="55" r="4" fill="currentColor"/>
             <circle cx="140" cy="55" r="4" stroke="currentColor"/>

             {/* Antennas */}
             <path d="M45 30 L 45 10" />
             <path d="M155 30 L 155 10" />

             {/* Status Light */}
             <circle cx="150" cy="40" r="2" fill="#22c55e" stroke="none"/>
         </svg>
       );

    // ==============================================
    // TECH STACK (Real Logos)
    // ==============================================
    
    case 'n8n':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
          <path d="M12.8 2.6c-1-1.2-2.8-1.2-3.8 0l-1.5 1.8c-.8.9-2.2.9-3 0C3.3 3.4 1.8 4.6 2 6.3c.1 1.5 1.4 2.6 2.9 2.5 1.2-.1 2.2.8 2.2 2s-1 2.1-2.2 2c-1.5-.1-2.8 1-2.9 2.5-.2 1.7 1.3 2.9 2.5 1.9.8-.9 2.2-.9 3 0l1.5 1.8c1 1.2 2.8 1.2 3.8 0l1.5-1.8c.8-.9 2.2-.9 3 0 1.2 1 2.7-.2 2.5-1.9-.1-1.5-1.4-2.6-2.9-2.5-1.2.1-2.2-.8-2.2-2s1-2.1 2.2-2c1.5.1 2.8-1 2.9-2.5.2-1.7-1.3-2.9-2.5-1.9-.8.9-2.2.9-3 0l-1.5-1.8z" fill="#FF6D5A"/>
          <path d="M10 10h4v4h-4z" fill="white"/>
        </svg>
      );

    case 'chatwoot':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
          <path d="M12 2C6.48 2 2 6.48 2 12c0 1.85.5 3.58 1.37 5.08L2 22l5.07-1.32A9.94 9.94 0 0012 22c5.52 0 10-4.48 10-10S17.52 2 12 2zm0 16c-2.43 0-4.58-1.32-5.76-3.28-.27-.45-.14-1.04.31-1.33.46-.29 1.06-.16 1.34.3.82 1.34 2.28 2.25 3.97 2.25 2.56 0 4.64-2.08 4.64-4.64 0-2.56-2.08-4.64-4.64-4.64-2.56 0-4.64 2.08-4.64 4.64 0 .16.02.32.04.48.04.53-.34 1-.87 1.04-.54.04-1.01-.37-1.04-.9 0-.19-.03-.39-.03-.59C5.35 8.33 8.33 5.35 12 5.35S18.65 8.33 18.65 12 15.67 18 12 18z" fill="#1F93FF"/>
        </svg>
      );

    case 'twenty':
      return (
         <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
            <rect x="2" y="2" width="9" height="9" rx="2" fill="currentColor"/>
            <rect x="13" y="2" width="9" height="9" rx="2" fill="currentColor" opacity="0.3"/>
            <rect x="2" y="13" width="9" height="9" rx="2" fill="currentColor" opacity="0.3"/>
            <path d="M13 13h9v9h-9z" fill="currentColor"/>
         </svg>
      );

    case 'supabase':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={className}>
          <path d="M21.362 9.354H12.72v-8.05L2.638 14.646h8.642v8.05l10.082-13.342z" fill="#3ECF8E" stroke="none"/>
        </svg>
      );

    case 'docker':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
          <path d="M13.76 7.06h-2.7v1.65h2.7V7.06zM9.9 7.06H7.2v1.65h2.7V7.06zm-3.84 0H3.35v1.65h2.7V7.06zm7.7 2.57h-2.7v1.66h2.7V9.63zm-3.85 0H7.2v1.66h2.7V9.63zm-3.85 0H3.35v1.66h2.7V9.63zm11.56-2.57h-2.7v1.65h2.7V7.06zm-3.85 5.14v-1.65H13.76v1.65h.06c.1 1.88 1.27 3.48 2.9 4.3.65 1.83 2.38 3.14 4.4 3.14 2.6 0 4.7-2.1 4.7-4.7 0-2.2-1.5-4.04-3.55-4.56v-.17h-2.7V9.63h-2.7v1.66H13.76zm3.85 0h2.7v1.65h-2.7v-1.65zm-7.7 0H7.2v1.65h2.7v-1.65zm-3.85 0H3.35v1.65h2.7v-1.65z" fill="#2496ED"/>
        </svg>
      );

    case 'metabase':
        return (
            <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
                <circle cx="12" cy="12" r="10" fill="#509EE3" opacity="0.2"/>
                <path d="M12 7v6l4 3" stroke="#509EE3" strokeWidth="2" strokeLinecap="round"/>
            </svg>
        );

    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}>
           <rect x="3" y="3" width="18" height="18" rx="2"/>
           <path d="M12 8v8M8 12h8"/>
        </svg>
      );
  }
};