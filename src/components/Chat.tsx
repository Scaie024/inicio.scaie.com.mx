import React, { useState, useRef, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';
import { Message, View } from '../types';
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
  const [isIdentified, setIsIdentified] = useState(false);
  const [tempPhone, setTempPhone] = useState('');
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [isTyping, setIsTyping] = useState(false);

  // Chatwoot State
  const [conversationId, setConversationId] = useState<number | null>(null);
  const [sourceId, setSourceId] = useState<string | null>(null);
  const [contactId, setContactId] = useState<number | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const pollingIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // 1. Check for existing session on mount
  useEffect(() => {
    const storedSourceId = localStorage.getItem('scAIe_source_id');
    const storedName = localStorage.getItem('scAIe_name');
    const storedConvId = localStorage.getItem('scAIe_conversation_id');
    const storedContactId = localStorage.getItem('scAIe_contact_id');
    const storedIdentifierHash = localStorage.getItem('scAIe_identifier_hash');

    // Only restore session if we have BOTH sourceId AND contactId
    // This prevents issues with old sessions that don't have contact_id
    if (storedSourceId && storedName && storedContactId) {
      setUserName(storedName);
      setSourceId(storedSourceId);
      setContactId(parseInt(storedContactId));
      if (storedConvId) setConversationId(parseInt(storedConvId));
      if (storedIdentifierHash) {
        // Ensure hash exists in state if needed later
      }
      setIsIdentified(true);
    } else {
      // Clear incomplete session data
      localStorage.removeItem('scAIe_source_id');
      localStorage.removeItem('scAIe_name');
      localStorage.removeItem('scAIe_contact_id');
      localStorage.removeItem('scAIe_conversation_id');
      localStorage.removeItem('scAIe_identifier_hash');
      setIsIdentified(false);
    }
  }, []);

  // 2. Scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  // 3. Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 200)}px`;
    }
  }, [inputValue]);

  // 4. Polling
  useEffect(() => {
    if (conversationId) {
      startPolling();
      return () => stopPolling();
    }
  }, [conversationId]);

  const startPolling = () => {
    stopPolling();
    const poll = async () => {
      await fetchNewMessages();
      if (conversationId) { // Check if still active
        pollingIntervalRef.current = setTimeout(poll, 3000);
      }
    };
    // Execute immediately first, then schedule
    poll();
  };

  const stopPolling = () => {
    if (pollingIntervalRef.current) {
      clearTimeout(pollingIntervalRef.current);
      pollingIntervalRef.current = null;
    }
  };

  const fetchNewMessages = async () => {
    if (!conversationId) return;

    try {
      const response = await fetch(`/api/chat/conversations/${conversationId}/messages`);
      if (response.ok) {
        const data = await response.json();
        if (Array.isArray(data)) {
          console.log('Fetched messages:', data);
          const newMessages: Message[] = data.map((msg: any) => {
            const isUser = msg.message_type === 'incoming' || msg.message_type === 0;
            return {
              id: msg.id.toString(),
              role: isUser ? 'user' : 'assistant',
              text: msg.content,
              timestamp: msg.created_at * 1000
            };
          });



          // Filter out duplicates and reconcile optimistic messages
          setMessages(prev => {
            const existingIds = new Set(prev.map(m => m.id));
            const newUniqueMessages: Message[] = [];
            const optimisticIdsToRemove = new Set<string>();

            newMessages.forEach(newMsg => {
              if (existingIds.has(newMsg.id)) return;

              // Check if this new message matches an optimistic message
              // Match criteria: Same content, same role, and timestamp within 10 seconds
              const matchingOptimistic = prev.find(existingMsg =>
                existingMsg.role === newMsg.role &&
                existingMsg.text === newMsg.text &&
                Math.abs(existingMsg.timestamp - newMsg.timestamp) < 10000 &&
                // Optimistic IDs are generated by Date.now() (13 chars)
                // Real IDs from Chatwoot are usually shorter integers
                existingMsg.id.length >= 13
              );

              if (matchingOptimistic) {
                optimisticIdsToRemove.add(matchingOptimistic.id);
              }
              newUniqueMessages.push(newMsg);
            });

            if (newUniqueMessages.length === 0 && optimisticIdsToRemove.size === 0) return prev;

            // Remove matched optimistic messages and add new ones
            const filteredPrev = prev.filter(m => !optimisticIdsToRemove.has(m.id));
            const all = [...filteredPrev, ...newUniqueMessages].sort((a, b) => a.timestamp - b.timestamp);
            return all;
          });
        }
      }
    } catch (error) {
      console.error('Error fetching messages:', error);
    }
  };

  const handleIdentify = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!tempName.trim() || !acceptedTerms) return;

    try {
      const response = await fetch('/api/identify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: tempName,
          phone: tempPhone,
          acceptedTerms: acceptedTerms
        })
      });

      if (response.ok) {
        const data = await response.json();

        // Support both API fields: some tests return `identifier` instead of `source_id`
        const sourceIdToStore = data.source_id || data.identifier || data.sourceId;
        if (sourceIdToStore) {
          localStorage.setItem('scAIe_source_id', sourceIdToStore);
          setSourceId(sourceIdToStore);
        }
        localStorage.setItem('scAIe_name', data.name);
        if (data.contact_id) {
          localStorage.setItem('scAIe_contact_id', data.contact_id.toString());
          setContactId(data.contact_id);
        }
        if (data.identifier_hash) {
          localStorage.setItem('scAIe_identifier_hash', data.identifier_hash);
        }

        setUserName(data.name);
        setIsIdentified(true);
        setIsModalOpen(false);

        // Check for pending message
        const pending = localStorage.getItem('pending_message');
        if (pending) {
          handleSendMessage(pending, data.source_id);
          localStorage.removeItem('pending_message');
        } else {
          setMessages([{
            id: 'welcome',
            role: 'assistant',
            text: `¡Hola ${data.name}! Soy scAI. ¿En qué puedo ayudarte hoy?`,
            timestamp: Date.now()
          }]);
        }
      }
    } catch (error) {
      console.error('Error identifying:', error);
      alert('Error al conectar. Intenta de nuevo.');
    }
  };

  const handleSendMessage = async (text: string, overrideSourceId?: string) => {
    if (!text.trim()) return;

    const currentSourceId = overrideSourceId || sourceId;

    if (!currentSourceId) {
      localStorage.setItem('pending_message', text);
      setIsModalOpen(true);
      return;
    }

    // Optimistic update
    const tempId = Date.now().toString();
    const newMessage: Message = {
      id: tempId,
      role: 'user',
      text: text,
      timestamp: Date.now()
    };
    setMessages(prev => [...prev, newMessage]);
    setInputValue('');
    setIsTyping(true);

    try {
      // Send message via standard chat endpoint which handles conversation continuity
      const payload = {
        source_id: currentSourceId,
        message: text,
        conversation_id: conversationId, // Send existing ID if we have it
        contact_id: contactId // Send contact ID to help backend find existing conversations
      };

      const response = await fetch('/api/chat/message', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (response.ok) {
        const data = await response.json();
        if (data.conversation_id && data.conversation_id !== conversationId) {
          setConversationId(data.conversation_id);
          localStorage.setItem('scAIe_conversation_id', data.conversation_id.toString());
        }
      }
    } catch (error) {
      console.error('Error sending message:', error);
    } finally {
      setIsTyping(false);
    }
  };

  const suggestions = [
    { text: "Calcula mi Retorno de Inversión", view: View.Scaling },
    { text: "Ver Arquitectura del Agente", view: View.Agent },
    { text: "¿Qué incluye el Workshop?", view: View.Workshop },
    { text: "Ejemplos de casos reales", view: View.Success }
  ];

  return (
    <div className="flex flex-col h-full relative bg-beige dark:bg-black text-black dark:text-beige transition-colors duration-500">

      {/* Scrollable Message Area */}
      <div className="flex-1 overflow-y-auto pb-48 px-6 md:px-0 no-scrollbar flex flex-col">

        {messages.length === 0 ? (
          // === WELCOME / EMPTY STATE ===
          <div className="flex-1 flex flex-col items-center justify-center animate-fade-in min-h-[600px] p-6">

            {/* scAI Identity */}
            <div className="relative mb-10 group">
              <div className="w-24 h-24 bg-black dark:bg-white text-beige dark:text-black rounded-[2.5rem] flex items-center justify-center shadow-2xl transform group-hover:rotate-6 transition-transform duration-500 ease-out border-4 border-beige dark:border-black">
                <ToolIcon name="scai-avatar" className="w-12 h-12 animate-pulse" />
              </div>
              <div className="absolute -bottom-3 -right-3 bg-white dark:bg-zinc-800 text-black dark:text-white text-[10px] font-bold px-3 py-1 rounded-full border border-black dark:border-white shadow-md">
                En Línea
              </div>
            </div>

            <h1 className="text-3xl md:text-6xl font-display mb-6 text-center tracking-tighter leading-none text-black dark:text-beige">
              Hola, soy <span className="text-black/50 dark:text-beige/50">scAI.</span>
            </h1>

            <div className="max-w-lg text-center space-y-4 mb-16">
              <p className="text-lg md:text-xl leading-relaxed font-light text-black/80 dark:text-beige/80">
                Soy el agente oficial de <span className="font-display font-bold">scAIe</span>.
                Estoy aquí para explicarte cómo nuestra consultoría y productos Open Source pueden automatizar tu empresa.
              </p>
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-3xl px-2">
              <div className="col-span-1 md:col-span-2 flex justify-center">
                {/* Button Removed */}
              </div>
              {suggestions.map((s, i) => (
                <button
                  key={i}
                  onClick={() => {
                    // Navigate to view for these specific action buttons
                    onChangeView(s.view as View);
                  }}
                  className="flex items-center gap-5 p-6 bg-white/50 dark:bg-white/5 backdrop-blur-sm border border-black/5 dark:border-white/10 rounded-[2rem] hover:border-black dark:hover:border-white hover:bg-white dark:hover:bg-white/10 hover:shadow-xl transition-all duration-300 text-sm font-medium text-left group hover:-translate-y-1"
                >
                  <div className="bg-beige dark:bg-white/10 p-3 rounded-2xl group-hover:bg-black dark:group-hover:bg-beige group-hover:text-beige dark:group-hover:text-black transition-colors shadow-inner">
                    <ToolIcon name={
                      s.view === View.Scaling ? 'hardware-mini-pc' :
                        s.view === View.Agent ? 'n8n' :
                          s.view === View.Workshop ? 'chatwoot' : 'supabase'
                    } className="w-5 h-5" />
                  </div>
                  <span className="text-black/80 dark:text-beige/80 group-hover:text-black dark:group-hover:text-beige text-base tracking-tight">{s.text}</span>
                </button>
              ))}
            </div>
          </div>
        ) : (
          // === MESSAGE HISTORY ===
          <div className="max-w-3xl mx-auto w-full pt-10 space-y-8 px-2 pb-10">
            {messages.map((msg) => (
              <div key={msg.id} className={`flex gap-5 animate-slide-up ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                <div className={`w-10 h-10 rounded-[1.2rem] flex-shrink-0 flex items-center justify-center shadow-sm transition-transform hover:scale-105 ${msg.role === 'assistant' ? 'bg-black dark:bg-white text-beige dark:text-black' : 'bg-white dark:bg-zinc-800 text-black dark:text-white border border-black/5 dark:border-white/10'}`}>
                  {msg.role === 'assistant' ? <ToolIcon name="scai-avatar" className="w-5 h-5" /> : <span className="font-display text-[10px]">TÚ</span>}
                </div>
                <div className={`
                  relative p-6 md:p-8 rounded-[2.5rem] shadow-sm max-w-[85%] text-base md:text-lg leading-relaxed
                  ${msg.role === 'assistant'
                    ? 'bg-white dark:bg-zinc-900 text-black dark:text-beige rounded-tl-none border border-black/5 dark:border-white/10 shadow-sm'
                    : 'bg-black dark:bg-beige text-beige dark:text-black rounded-tr-none shadow-xl'}
                `}>
                  <div className={`bubble ${msg.role === 'user' ? 'user' : 'assistant'}`}>
                    <p className="whitespace-pre-wrap m-0">{msg.text}</p>
                  </div>
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex gap-4 animate-pulse pl-2">
                <div className="w-10 h-10 rounded-2xl bg-black dark:bg-white text-beige dark:text-black flex items-center justify-center">
                  <ToolIcon name="scai-avatar" className="w-5 h-5" />
                </div>
                <div className="flex items-center gap-2 h-10 px-4 bg-black/5 dark:bg-white/10 rounded-full">
                  <span className="w-2 h-2 bg-black dark:bg-beige rounded-full animate-bounce"></span>
                  <span className="w-2 h-2 bg-black dark:bg-beige rounded-full animate-bounce delay-100"></span>
                  <span className="w-2 h-2 bg-black dark:bg-beige rounded-full animate-bounce delay-200"></span>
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
        <div className="absolute inset-0 bg-gradient-to-t from-beige via-beige/90 dark:from-black dark:via-black/90 to-transparent h-48 bottom-0 pointer-events-none"></div>

        <div className="w-full max-w-3xl relative pointer-events-auto transform transition-all duration-300 hover:scale-[1.01]">
          <div className="relative flex items-end bg-white/80 dark:bg-zinc-900/80 backdrop-blur-2xl rounded-[2.5rem] shadow-[0_20px_40px_rgba(0,0,0,0.08)] border border-white/40 dark:border-white/10 ring-1 ring-black/5 dark:ring-white/5 focus-within:ring-2 focus-within:ring-black/10 dark:focus-within:ring-white/20 transition-all duration-500 group">
            <textarea
              ref={textareaRef}
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onClick={() => {
                // If user is not identified, open modal when clicking textarea
                if (!sourceId) {
                  setIsModalOpen(true);
                }
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSendMessage(inputValue);
                }
              }}
              placeholder="Escribe aquí para hablar con scAI..."
              rows={1}
              className="w-full py-5 pl-8 pr-20 bg-transparent resize-none focus:outline-none no-scrollbar placeholder:text-black/50 dark:placeholder:text-beige/50 text-lg text-black dark:text-beige font-light min-h-[72px]"
            />
            <button
              onClick={() => handleSendMessage(inputValue)}
              disabled={!inputValue.trim()}
              aria-label="Enviar"
              className="absolute bottom-3 right-3 p-3 bg-black dark:bg-beige text-beige dark:text-black rounded-full disabled:opacity-20 disabled:scale-90 hover:scale-110 active:scale-90 transition-all duration-300 shadow-lg group-focus-within:scale-105"
            >
              <span className="sr-only">Enviar</span>
              <ArrowUp size={22} strokeWidth={2.5} />
            </button>
          </div>
        </div>
      </div>

      {/* Name Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 dark:bg-black/60 backdrop-blur-lg px-4 animate-in fade-in zoom-in-95 duration-300">
          <div className="w-full max-w-md bg-beige dark:bg-zinc-900 border border-black dark:border-white/10 p-12 shadow-2xl rounded-[3rem] relative overflow-hidden">
            {/* Decoration */}
            <div className="absolute -top-20 -right-20 w-64 h-64 bg-white dark:bg-white/5 rounded-full blur-3xl opacity-50"></div>

            <div className="text-center mb-10 relative z-10">
              <div className="w-20 h-20 bg-black dark:bg-white text-beige dark:text-black rounded-3xl mx-auto flex items-center justify-center mb-6 shadow-xl -rotate-6 border-2 border-beige dark:border-black">
                <ToolIcon name="scai-avatar" className="w-10 h-10" />
              </div>
              <h3 className="font-display text-3xl tracking-tight text-black dark:text-beige">¡Un gusto!</h3>
              <p className="text-black/60 dark:text-beige/60 text-base mt-3 leading-relaxed">Antes de responderte, ¿cómo te gustaría que te llame?</p>
            </div>

            <form onSubmit={handleIdentify} className="space-y-6 relative z-10">
              <div>
                <input
                  type="text"
                  required
                  value={tempName}
                  onChange={(e) => setTempName(e.target.value)}
                  className="w-full border-b-2 border-black/10 dark:border-white/10 p-4 bg-transparent focus:outline-none focus:border-black dark:focus:border-beige transition-all text-center font-display text-2xl placeholder:text-black/10 dark:placeholder:text-beige/10 text-black dark:text-beige"
                  placeholder="Tu Nombre"
                  autoFocus
                />
              </div>

              <div>
                <input
                  type="tel"
                  value={tempPhone}
                  onChange={(e) => setTempPhone(e.target.value)}
                  className="w-full border-b-2 border-black/10 dark:border-white/10 p-4 bg-transparent focus:outline-none focus:border-black dark:focus:border-beige transition-all text-center font-sans text-xl placeholder:text-black/10 dark:placeholder:text-beige/10 text-black dark:text-beige"
                  placeholder="Celular (Opcional)"
                />
              </div>

              <div className="flex items-start gap-4 bg-white/50 dark:bg-white/5 p-5 rounded-2xl border border-black/5 dark:border-white/10 hover:bg-white/80 dark:hover:bg-white/10 transition-colors">
                <input
                  id="accept-terms"
                  type="checkbox"
                  checked={acceptedTerms}
                  onChange={(e) => setAcceptedTerms(e.target.checked)}
                  className="w-5 h-5 rounded-md border-2 border-black dark:border-beige focus:ring-2"
                  aria-label="Acepto términos y condiciones"
                />
                <label htmlFor="accept-terms" className="text-xs text-black/60 dark:text-beige/60 select-none leading-relaxed flex-1 cursor-pointer">
                  Acepto que esta conversación es con un agente de IA con fines demostrativos.
                </label>
              </div>

              <button
                type="submit"
                className="w-full bg-black dark:bg-beige text-beige dark:text-black font-bold py-5 rounded-2xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 disabled:opacity-50 disabled:transform-none text-lg tracking-wide"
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
