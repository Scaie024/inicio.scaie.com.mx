import React, { useState } from 'react';
import { useTheme } from './hooks/useTheme';
import { View } from './types';
import { Layout } from './components/Layout';
import { Sidebar } from './components/Sidebar';
import { Chat } from './components/Chat';
import { MethodologyView } from './components/views/MethodologyView';
import { TeamView } from './components/views/TeamView';
import { ScalingView } from './components/views/ScalingView';
import { AgentView } from './components/views/AgentView';
import { WorkshopView } from './components/views/WorkshopView';
import { SuccessCasesView } from './components/views/SuccessCasesView';
import { X, Shield } from 'lucide-react';

function App() {
    const [currentView, setCurrentView] = useState<View>(View.Chat);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    // Custom Hooks
    const { isDark, toggleTheme } = useTheme();
    const [isLegalOpen, setIsLegalOpen] = useState(false);

    const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

    const handleWhatsApp = () => {
        window.open('https://wa.me/5215512345678', '_blank');
    };

    return (
        <div className="min-h-screen transition-colors duration-300">
            <Layout>
                <Sidebar
                    currentView={currentView}
                    onChangeView={setCurrentView}
                    isMobileMenuOpen={isMobileMenuOpen}
                    toggleMobileMenu={toggleMobileMenu}
                    onOpenLegal={() => setIsLegalOpen(true)}
                    isDarkMode={isDark}
                    toggleTheme={toggleTheme}
                    onWhatsApp={handleWhatsApp}
                />

                <div className="md:ml-[280px] min-h-[100dvh] flex flex-col">
                    {currentView === View.Chat && <Chat onChangeView={setCurrentView} />}
                    {currentView === View.Methodology && <MethodologyView />}
                    {currentView === View.Team && <TeamView />}
                    {currentView === View.Scaling && <ScalingView />}
                    {currentView === View.Agent && <AgentView />}
                    {currentView === View.Workshop && <WorkshopView />}
                    {currentView === View.Success && <SuccessCasesView />}
                </div>
            </Layout>

            {/* Legal Modal */}
            {isLegalOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                    <div className="absolute inset-0 bg-black/60 backdrop-blur-sm animate-fade-in" onClick={() => setIsLegalOpen(false)}></div>
                    <div className="bg-white dark:bg-black border border-black/10 dark:border-white/10 w-full max-w-2xl max-h-[80vh] overflow-y-auto rounded-[2rem] shadow-2xl relative z-10 animate-slide-up flex flex-col">
                        <div className="p-8 border-b border-black/5 dark:border-white/5 flex justify-between items-center sticky top-0 bg-white dark:bg-black z-20">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-black/5 dark:bg-white/10 rounded-full flex items-center justify-center">
                                    <Shield size={20} className="text-black dark:text-white" />
                                </div>
                                <h2 className="font-display text-2xl text-black dark:text-white">Legal & Privacidad</h2>
                            </div>
                            <button onClick={() => setIsLegalOpen(false)} className="p-2 hover:bg-black/5 dark:hover:bg-white/10 rounded-full transition-colors text-black dark:text-white">
                                <X size={24} />
                            </button>
                        </div>
                        <div className="p-8 space-y-6 text-black/80 dark:text-white/80">
                            <section>
                                <h3 className="font-bold text-lg text-black dark:text-white mb-2">1. Propiedad Intelectual</h3>
                                <p className="text-sm leading-relaxed">Todo el contenido, diseño y código fuente de este sitio web es propiedad exclusiva de scAIe. Queda prohibida su reproducción total o parcial sin autorización expresa.</p>
                            </section>
                            <section>
                                <h3 className="font-bold text-lg text-black dark:text-white mb-2">2. Protección de Datos</h3>
                                <p className="text-sm leading-relaxed">Los datos recolectados a través del chat y formularios se utilizan únicamente para fines de contacto y mejora del servicio. No compartimos información con terceros.</p>
                            </section>
                            <section>
                                <h3 className="font-bold text-lg text-black dark:text-white mb-2">3. Limitación de Responsabilidad</h3>
                                <p className="text-sm leading-relaxed">scAIe no se hace responsable por el mal uso de la información presentada en este sitio. Los resultados de los casos de éxito son reales pero pueden variar según cada cliente.</p>
                            </section>
                            <div className="pt-6 border-t border-black/5 dark:border-white/5 text-center">
                                <p className="text-xs opacity-50">Última actualización: Noviembre 2025</p>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default App;
