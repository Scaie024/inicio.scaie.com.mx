import React from 'react';
import { View } from '../types';
import { Zap, Bot, Calendar, Award, Menu, X, Shield, Sun, Moon, MessageCircle, GitMerge, Users } from 'lucide-react';
import { ToolIcon } from './ToolIcons';

interface SidebarProps {
  currentView: View;
  onChangeView: (view: View) => void;
  isMobileMenuOpen: boolean;
  toggleMobileMenu: () => void;
  onOpenLegal: () => void;
  isDarkMode: boolean;
  toggleTheme: () => void;
  onWhatsApp: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentView,
  onChangeView,
  isMobileMenuOpen,
  toggleMobileMenu,
  onOpenLegal,
  isDarkMode,
  toggleTheme,
  onWhatsApp
}) => {

  const menuItems = [
    { id: View.Chat, label: 'Inicio', icon: MessageCircle },
    { id: View.Methodology, label: 'Metodología OPT', icon: GitMerge },
    { id: View.Team, label: 'Personas scAIe', icon: Users },
  ];

  const productItems = [
    { id: View.Scaling, label: 'Escala²', icon: Zap },
    { id: View.Agent, label: 'Agente+ Suite', icon: Bot },
    { id: View.Workshop, label: 'Workshop IA', icon: Calendar },
    { id: View.Success, label: 'Casos de Uso', icon: Award },
  ];

  const handleNavClick = (view: View) => {
    onChangeView(view);
    if (isMobileMenuOpen) toggleMobileMenu();
  };

  return (
    <>
      {/* Mobile Header Trigger */}
      <div className="md:hidden fixed top-0 left-0 right-0 h-16 bg-beige/95 dark:bg-black/95 backdrop-blur-md flex items-center justify-between px-6 z-50 border-b border-black/5 dark:border-white/5 transition-all">
        <button onClick={() => handleNavClick(View.Chat)} className="text-black dark:text-white w-24">
          <ToolIcon name="scaie-logo" className="w-full h-auto text-black dark:text-white" />
        </button>
        <button onClick={toggleMobileMenu} className="text-black dark:text-white hover:bg-black/5 dark:hover:bg-white/10 p-2 rounded-full transition-colors">
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Sidebar Container */}
      <div className={`
        fixed top-0 left-0 h-full bg-black dark:bg-white/5 text-beige dark:text-beige w-[280px] flex flex-col z-40 transition-transform duration-500 cubic-bezier(0.32, 0.72, 0, 1)
        ${isMobileMenuOpen ? 'translate-x-0 shadow-[0_0_40px_rgba(0,0,0,0.5)]' : '-translate-x-full'}
        md:translate-x-0 md:block md:shadow-none md:rounded-r-[3rem] overflow-hidden border-r border-white/5 dark:border-white/10
      `}>

        {/* Logo Area */}
        <div className="p-8 pt-24 md:pt-10 mb-2 flex flex-col items-start shrink-0">
          <button onClick={() => handleNavClick(View.Chat)} className="w-32 hover:opacity-80 transition-opacity text-beige dark:text-beige mb-4">
            <ToolIcon name="scaie-logo" className="w-full h-auto" />
          </button>
        </div>

        {/* Navigation Items (Scrollable) */}
        <div className="flex-1 overflow-y-auto px-4 space-y-8 no-scrollbar pb-8">

          {/* Main Menu */}
          <div className="space-y-1">
            <div className="px-4 mb-3 text-[9px] font-bold text-beige/30 dark:text-beige/30 uppercase tracking-[0.2em]">Explorar</div>
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentView === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`
                    w-full flex items-center gap-3 px-5 py-3.5 text-sm rounded-[1.5rem] transition-all duration-300 group relative
                    ${isActive ? 'bg-beige text-black font-bold shadow-[0_0_20px_rgba(255,255,255,0.1)] translate-x-1' : 'text-beige/60 dark:text-beige/60 hover:bg-white/5 hover:text-beige dark:hover:text-beige hover:translate-x-1'}
                  `}
                >
                  <Icon size={18} strokeWidth={isActive ? 2.5 : 1.5} className={isActive ? "text-black" : "group-hover:text-beige dark:group-hover:text-beige transition-colors"} />
                  <span className="truncate tracking-tight">{item.label}</span>
                  {isActive && <div className="absolute right-4 w-1.5 h-1.5 bg-black rounded-full animate-pulse"></div>}
                </button>
              );
            })}
          </div>

          {/* Products Menu */}
          <div className="space-y-1">
            <div className="px-4 mb-3 text-[9px] font-bold text-beige/30 dark:text-beige/30 uppercase tracking-[0.2em]">Soluciones</div>
            {productItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentView === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`
                    w-full flex items-center gap-3 px-5 py-3.5 text-sm rounded-[1.5rem] transition-all duration-300 group relative
                    ${isActive ? 'bg-beige text-black font-bold shadow-[0_0_20px_rgba(255,255,255,0.1)] translate-x-1' : 'text-beige/60 dark:text-beige/60 hover:bg-white/5 hover:text-beige dark:hover:text-beige hover:translate-x-1'}
                  `}
                >
                  <Icon size={18} strokeWidth={isActive ? 2.5 : 1.5} className={isActive ? "text-black" : "group-hover:text-beige dark:group-hover:text-beige transition-colors"} />
                  <span className="truncate tracking-tight">{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Spacer to push footer to absolute bottom */}
        <div className="mt-auto bg-black dark:bg-transparent z-20">

          {/* Legal & Privacy Link - Sitting above utilities */}
          <div className="px-6 pb-4 flex justify-center border-t border-white/5 dark:border-white/10 pt-4">
            <button
              onClick={onOpenLegal}
              className="flex items-center gap-2 px-4 py-2 text-[10px] font-medium rounded-full text-beige/30 dark:text-beige/30 hover:text-beige dark:hover:text-beige hover:bg-white/5 transition-all w-full justify-center"
            >
              <Shield size={12} />
              <span>Legal & Privacidad</span>
            </button>
          </div>

          {/* Bottom Actions Area */}
          <div className="p-6 pt-2 space-y-3">
            {/* Action Grid */}
            <div className="grid grid-cols-[auto_1fr] gap-3">
              {/* Theme Toggle */}
              <button
                onClick={toggleTheme}
                className="flex items-center justify-center w-14 h-14 bg-white/5 hover:bg-white/10 text-beige dark:text-beige rounded-2xl transition-all border border-white/5 dark:border-white/10"
                title={isDarkMode ? "Modo Día" : "Modo Noche"}
              >
                {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
              </button>

              {/* WhatsApp Main Call to Action */}
              <button
                onClick={onWhatsApp}
                className="h-14 flex flex-col items-center justify-center bg-[#25D366] hover:bg-[#20bd5a] text-white rounded-2xl transition-all hover:shadow-[0_0_30px_rgba(37,211,102,0.2)] active:scale-95 border border-[#25D366]/50 group"
              >
                <div className="flex items-center gap-2">
                  <MessageCircle size={20} fill="currentColor" className="text-white" />
                  <span className="text-sm font-bold tracking-wide">Contactar</span>
                </div>
                <span className="text-[9px] opacity-80">Respuesta rápida</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Overlay for mobile */}
      {
        isMobileMenuOpen && (
          <div
            className="md:hidden fixed inset-0 bg-black/60 backdrop-blur-md z-30 animate-fade-in"
            onClick={toggleMobileMenu}
          />
        )
      }
    </>
  );
};