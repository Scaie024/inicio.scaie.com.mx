import React, { useState, useRef, useEffect } from 'react';
import { ArrowUp, Sparkles, Zap, Bot, Calendar, LayoutGrid } from 'lucide-react';
import { Message, View } from '../types';
import { CHATWOOT_INBOX_ID } from '../constants';
import { ToolIcon } from './ToolIcons';

interface ChatProps {
  onChangeView: (view: View) => void;
}

export const Chat: React.FC<ChatProps> = ({ onChangeView }) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [userName, setUserName] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [tempName, setTempName] = useState('');
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Simulation of Chatwoot response logic
  const sendMessageToChatwoot = async (text: string) => {
    setTimeout(() => {
      let response = ``;
      const lower = text.toLowerCase();

      // Basic Routing Logic
      if (!userName) response = "Hola. "; else response = "";

      if (lower.includes('escalado') || lower.includes('12')) {
        response += "Para temas de consultoría a largo plazo, te recomiendo visitar la sección de 'Escalados(2)'. Ahí encontrarás nuestra calculadora de ROI.";
      } else if (lower.includes('agente') || lower.includes('costo') || lower.includes('suite')) {
        response += "Nuestra suite Agente+ es una solución de pago único ($15k) que se instala en tu servidor. Te invito a ver el diagrama de arquitectura en la sección 'Agente+ Suite'.";
      } else if (lower.includes('workshop') || lower.includes('curso')) {
        response += "El Workshop cuesta $5k y dura 2 horas. Puedes ver el temario completo en la sección 'Workshop IA'.";
      } else {
        response += "Entendido. Soy scAI, tu agente consultivo. Mi función es orientarte sobre nuestros servicios de automatización. ¿Te gustaría agendar una llamada de diagnóstico?";
      }

      setMessages(prev => [...prev, {
        id: Date.now().toString(),
        role: 'assistant',
        text: response,
        timestamp: Date.now()
      }]);
      setIsTyping(false);
    }, 1500);
  };

  useEffect(() => {
    const storedName = localStorage.getItem('scAIe_username');
    if (storedName) setUserName(storedName);
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 200)}px`;
    }
  }, [inputValue]);

  const handleSendMessage = (text: string) => {
    if (!text.trim()) return;

    if (!userName) {
      localStorage.setItem('pending_message', text);
      setIsModalOpen(true);
      return;
    }

    const newMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      text: text,
      timestamp: Date.now()
    };
    setMessages(prev => [...prev, newMessage]);
    setInputValue('');
    setIsTyping(true);

    sendMessageToChatwoot(text);
  };

  const handleModalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (tempName.trim() && acceptedTerms) {
      const name = tempName.trim();
      setUserName(name);
      localStorage.setItem('scAIe_username', name);
      setIsModalOpen(false);

      const pending = localStorage.getItem('pending_message');
      if (pending) {
        handleSendMessage(pending);
        localStorage.removeItem('pending_message');
      } else {
        setMessages([{
          id: Date.now().toString(),
          role: 'assistant',
          text: `Listo, ${name}. Soy scAI, tu consultor virtual. Pregúntame lo que necesites sobre nuestros productos.`,
          timestamp: Date.now()
        }]);
      }
    }
  };

  const suggestions = [
    { icon: Zap, text: "Calcula mi Retorno de Inversión", view: View.Scaling },
    { icon: Bot, text: "Ver Arquitectura del Agente", view: View.Agent },
    { icon: Calendar, text: "¿Qué incluye el Workshop?", view: View.Workshop },
    { icon: LayoutGrid, text: "Ejemplos de casos reales", view: View.Success }
  ];

  return (
    <div className="flex flex-col h-full relative bg-beige text-black transition-colors duration-500">

      {/* Scrollable Message Area */}
      <div className="flex-1 overflow-y-auto pb-48 px-6 md:px-0 no-scrollbar flex flex-col">

        {messages.length === 0 ? (
          // === WELCOME / EMPTY STATE ===
          <div className="flex-1 flex flex-col items-center justify-center animate-fade-in min-h-[600px] p-6">

            {/* scAI Identity */}
            <div className="relative mb-10 group">
              <div className="w-24 h-24 bg-black text-beige rounded-[2.5rem] flex items-center justify-center shadow-2xl transform group-hover:rotate-6 transition-transform duration-500 ease-out border-4 border-beige">
                <ToolIcon name="scai-avatar" className="w-12 h-12 animate-pulse" />
              </div>
              <div className="absolute -bottom-3 -right-3 bg-white text-black text-[10px] font-bold px-3 py-1 rounded-full border border-black shadow-md">
                En Línea
              </div>
            </div>

            <h1 className="text-3xl md:text-6xl font-display mb-6 text-center tracking-tighter leading-none text-black">
              Hola, soy <span className="text-black/50">scAI.</span>
            </h1>

            <div className="max-w-lg text-center space-y-4 mb-16">
              <p className="text-lg md:text-xl leading-relaxed font-light text-black/80">
                Soy el agente oficial de <span className="font-display font-bold">scAIe</span>.
                Estoy aquí para explicarte cómo nuestra consultoría y productos Open Source pueden automatizar tu empresa.
              </p>
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-3xl px-2">
              {suggestions.map((s, i) => (
                <button
                  key={i}
                  onClick={() => {
                    if (s.text.includes("Calcula") || s.text.includes("Ver") || s.text.includes("Ejemplos") || s.text.includes("Qué")) {
                      onChangeView(s.view as View);
                    } else {
                      handleSendMessage(s.text);
                    }
                  }}
                  className="flex items-center gap-5 p-6 bg-white/50 backdrop-blur-sm border border-black/5 rounded-[2rem] hover:border-black hover:bg-white hover:shadow-xl transition-all duration-300 text-sm font-medium text-left group hover:-translate-y-1"
                >
                  <div className="bg-beige p-3 rounded-2xl group-hover:bg-black group-hover:text-beige transition-colors shadow-inner">
                    <s.icon size={20} />
                  </div>
                  <span className="text-black/80 group-hover:text-black text-base tracking-tight">{s.text}</span>
                </button>
              ))}
            </div>
          </div>
        ) : (
          // === MESSAGE HISTORY ===
          <div className="max-w-3xl mx-auto w-full pt-10 space-y-8 px-2 pb-10">
            {messages.map((msg) => (
              <div key={msg.id} className={`flex gap-5 animate-slide-up ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                <div className={`w-10 h-10 rounded-[1.2rem] flex-shrink-0 flex items-center justify-center shadow-sm transition-transform hover:scale-105 ${msg.role === 'assistant' ? 'bg-black text-beige' : 'bg-white text-black border border-black/5'}`}>
                  {msg.role === 'assistant' ? <ToolIcon name="scai-avatar" className="w-5 h-5" /> : <span className="font-display text-[10px]">TÚ</span>}
                </div>
                <div className={`
                  relative p-6 md:p-8 rounded-[2.5rem] shadow-sm max-w-[85%] text-base md:text-lg leading-relaxed
                  ${msg.role === 'assistant'
                    ? 'bg-white text-black rounded-tl-none border border-black/5 shadow-sm'
                    : 'bg-black text-beige rounded-tr-none shadow-xl'}
                `}>
                  <p className="whitespace-pre-wrap m-0">{msg.text}</p>
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex gap-4 animate-pulse pl-2">
                <div className="w-10 h-10 rounded-2xl bg-black text-beige flex items-center justify-center">
                  <ToolIcon name="scai-avatar" className="w-5 h-5" />
                </div>
                <div className="flex items-center gap-2 h-10 px-4 bg-black/5 rounded-full">
                  <span className="w-2 h-2 bg-black rounded-full animate-bounce"></span>
                  <span className="w-2 h-2 bg-black rounded-full animate-bounce delay-100"></span>
                  <span className="w-2 h-2 bg-black rounded-full animate-bounce delay-200"></span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        )}
      </div>

      {/* Floating Input Area */}
      <div className="fixed bottom-0 left-0 md:left-[280px] right-0 w-auto pointer-events-none flex justify-center pb-8 px-6 z-20">
        {/* Gradient Fade */}
        <div className="absolute inset-0 bg-gradient-to-t from-beige via-beige/90 to-transparent h-48 bottom-0 pointer-events-none"></div>

        <div className="w-full max-w-3xl relative pointer-events-auto transform transition-all duration-300 hover:scale-[1.01]">
          <div className="relative flex items-end bg-white/80 backdrop-blur-2xl rounded-[2.5rem] shadow-[0_20px_40px_rgba(0,0,0,0.08)] border border-white/40 ring-1 ring-black/5 focus-within:ring-2 focus-within:ring-black/10 transition-all duration-500 group">
            <textarea
              ref={textareaRef}
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSendMessage(inputValue);
                }
              }}
              placeholder="Escribe aquí para hablar con scAI..."
              className="w-full py-5 pl-8 pr-20 bg-transparent resize-none focus:outline-none no-scrollbar placeholder:text-black/50 text-lg text-black font-light"
              rows={1}
              style={{ minHeight: '72px' }}
            />
            <button
              onClick={() => handleSendMessage(inputValue)}
              disabled={!inputValue.trim()}
              className="absolute bottom-3 right-3 p-3 bg-black text-beige rounded-full disabled:opacity-20 disabled:scale-90 hover:scale-110 active:scale-90 transition-all duration-300 shadow-lg group-focus-within:scale-105"
            >
              <ArrowUp size={22} strokeWidth={2.5} />
            </button>
          </div>
        </div>
      </div>

      {/* Name Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 backdrop-blur-lg px-4 animate-in fade-in zoom-in-95 duration-300">
          <div className="w-full max-w-md bg-beige border border-black p-12 shadow-2xl rounded-[3rem] relative overflow-hidden">
            {/* Decoration */}
            <div className="absolute -top-20 -right-20 w-64 h-64 bg-white rounded-full blur-3xl opacity-50"></div>

            <div className="text-center mb-10 relative z-10">
              <div className="w-20 h-20 bg-black text-beige rounded-3xl mx-auto flex items-center justify-center mb-6 shadow-xl -rotate-6 border-2 border-beige">
                <ToolIcon name="scai-avatar" className="w-10 h-10" />
              </div>
              <h3 className="font-display text-3xl tracking-tight text-black">Hola.</h3>
              <p className="text-black/60 text-base mt-3 leading-relaxed">Para darte una mejor consultoría, ¿cómo te gustaría que te llame?</p>
            </div>

            <form onSubmit={handleModalSubmit} className="space-y-8 relative z-10">
              <div>
                <input
                  type="text"
                  required
                  value={tempName}
                  onChange={(e) => setTempName(e.target.value)}
                  className="w-full border-b-2 border-black/10 p-4 bg-transparent focus:outline-none focus:border-black transition-all text-center font-display text-3xl placeholder:text-black/10 text-black"
                  placeholder="Tu Nombre"
                  autoFocus
                />
              </div>

              <div className="flex items-start gap-4 bg-white/50 p-5 rounded-2xl border border-black/5 hover:bg-white/80 transition-colors cursor-pointer" onClick={() => setAcceptedTerms(!acceptedTerms)}>
                <div className={`w-5 h-5 rounded-md border-2 border-black flex items-center justify-center transition-colors ${acceptedTerms ? 'bg-black' : 'bg-transparent'}`}>
                  {acceptedTerms && <ArrowUp size={14} className="text-white" />}
                </div>
                <label className="text-xs text-black/60 select-none leading-relaxed flex-1 cursor-pointer">
                  Acepto que esta conversación es con un agente de IA con fines demostrativos.
                </label>
              </div>

              <button
                type="submit"
                className="w-full bg-black text-beige font-bold py-5 rounded-2xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 disabled:opacity-50 disabled:transform-none text-lg tracking-wide"
                disabled={!tempName || !acceptedTerms}
              >
                Comenzar Chat
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};