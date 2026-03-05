import React, { useState, useRef, useEffect } from 'react';
import { Send, GraduationCap, MapPin, Clock, Info, User, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { FAQ_DATA, findAnswer, FALLBACK_RESPONSE } from '@/lib/chatbot-data';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Input } from '@/components/ui/input';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

const SUGGESTED_QUESTIONS = [
  "What B.Tech courses are offered?",
  "Tell me about fees and scholarships",
  "How to apply for 2026?",
  "What companies recruit from SIT?"
];

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      text: "Welcome to the SIT Nagpur Virtual Assistant! I can help you with questions about our B.Tech programs, SITEEE admissions, fee structure (including Nagpur domicile benefits), and our Wathoda campus. How can I assist you today?",
      sender: 'bot',
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    // Auto-scroll to bottom
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isTyping]);

  const handleSendMessage = async (text: string) => {
    if (!text.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: text,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    // Simulate thinking delay
    setTimeout(() => {
      const answer = findAnswer(text);
      const botResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: answer ? answer.answer : FALLBACK_RESPONSE,
        sender: 'bot',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, botResponse]);
      setIsTyping(false);
    }, 800 + Math.random() * 500); // Random delay between 800ms and 1300ms
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSendMessage(inputValue);
    }
  };

  return (
    <div className="h-screen w-screen bg-background flex flex-col font-sans overflow-hidden">
      
      {/* Background decoration */}
      <div className="fixed inset-0 z-0 pointer-events-none opacity-[0.03] dark:opacity-[0.05]" 
           style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, currentColor 1px, transparent 0)', backgroundSize: '24px 24px' }}>
      </div>

      <div className="flex-1 z-10 flex flex-col overflow-hidden bg-card">
        
        {/* Header */}
        <header className="bg-primary text-primary-foreground p-4 md:p-6 flex items-center justify-between shadow-md relative overflow-hidden shrink-0">
          <div className="flex items-center gap-4 relative z-10">
            <div className="p-2 md:p-3 bg-white/10 rounded-full backdrop-blur-sm">
              <GraduationCap className="w-6 h-6 md:w-8 md:h-8 text-accent" />
            </div>
            <div>
              <h1 className="text-xl md:text-2xl font-bold font-serif tracking-tight">SIT Nagpur Assist</h1>
              <p className="text-primary-foreground/80 text-[10px] md:text-sm flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse inline-block"></span>
                Symbiosis Institute of Technology
              </p>
            </div>
          </div>
          
          {/* Decorative circles in header */}
          <div className="absolute -right-10 -top-10 w-40 h-40 bg-white/5 rounded-full blur-2xl"></div>
          <div className="absolute right-20 -bottom-10 w-24 h-24 bg-accent/20 rounded-full blur-xl"></div>
        </header>

        {/* Main Content Area: Sidebar + Chat */}
        <div className="flex flex-1 overflow-hidden">
          
          {/* Sidebar (Hidden on mobile) */}
          <aside className="hidden md:flex flex-col w-64 bg-muted/30 border-r border-border p-4">
            <div className="mb-6">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-4 pl-2">SIT Nagpur Info</h3>
              <div className="space-y-2">
                <div className="flex items-center gap-3 p-3 rounded-lg bg-card border border-border/50 text-sm shadow-sm">
                  <Clock className="w-4 h-4 text-primary" />
                  <div>
                    <p className="font-medium text-foreground">SITEEE 2026</p>
                    <p className="text-xs text-muted-foreground">Deadline: April 15</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-lg bg-card border border-border/50 text-sm shadow-sm">
                  <MapPin className="w-4 h-4 text-primary" />
                  <div>
                    <p className="font-medium text-foreground">Location</p>
                    <p className="text-xs text-muted-foreground">Wathoda, Nagpur</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex-1">
               <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3 pl-2">Popular Topics</h3>
               <div className="flex flex-wrap gap-2">
                 {['Admissions', 'Fees', 'Library', 'Transport', 'Scholarships'].map(topic => (
                   <span key={topic} className="px-2.5 py-1 bg-white dark:bg-zinc-800 border border-border rounded-full text-xs font-medium text-foreground/80">
                     {topic}
                   </span>
                 ))}
               </div>
            </div>

            <div className="mt-auto p-4 bg-primary/5 rounded-xl border border-primary/10">
              <p className="text-xs text-muted-foreground text-center">
                Need human help? <br/> Call <span className="font-bold text-primary">+1 (555) 123-4567</span>
              </p>
            </div>
          </aside>

          {/* Chat Area */}
          <main className="flex-1 flex flex-col bg-background relative">
            
            <ScrollArea className="flex-1 p-4 md:p-6">
              <div className="space-y-6 pb-4">
                <AnimatePresence initial={false}>
                  {messages.map((msg) => (
                    <motion.div
                      key={msg.id}
                      initial={{ opacity: 0, y: 10, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{ duration: 0.3, ease: "easeOut" }}
                      className={`flex w-full ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div className={`flex max-w-[85%] md:max-w-[75%] gap-3 ${msg.sender === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                        
                        {/* Avatar */}
                        <div className={`w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center shrink-0 shadow-sm
                          ${msg.sender === 'user' 
                            ? 'bg-accent text-accent-foreground' 
                            : 'bg-primary text-primary-foreground'
                          }`}>
                          {msg.sender === 'user' ? <User size={18} /> : <Sparkles size={18} />}
                        </div>

                        {/* Bubble */}
                        <div className={`
                          p-3 md:p-4 rounded-2xl shadow-sm text-sm md:text-base leading-relaxed whitespace-pre-line
                          ${msg.sender === 'user'
                            ? 'bg-primary text-white rounded-tr-none'
                            : 'bg-card border border-border text-foreground rounded-tl-none'
                          }
                        `}>
                          {msg.text}
                          <div className={`text-[10px] mt-2 opacity-50 ${msg.sender === 'user' ? 'text-right' : 'text-left'}`}>
                            {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>

                {isTyping && (
                   <motion.div
                   initial={{ opacity: 0, y: 10 }}
                   animate={{ opacity: 1, y: 0 }}
                   className="flex justify-start w-full"
                 >
                   <div className="flex max-w-[75%] gap-3">
                     <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center shrink-0 shadow-sm">
                       <Sparkles size={18} />
                     </div>
                     <div className="bg-card border border-border p-4 rounded-2xl rounded-tl-none shadow-sm flex items-center gap-1 h-12">
                       <span className="w-1.5 h-1.5 bg-primary/40 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                       <span className="w-1.5 h-1.5 bg-primary/40 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                       <span className="w-1.5 h-1.5 bg-primary/40 rounded-full animate-bounce"></span>
                     </div>
                   </div>
                 </motion.div>
                )}
                <div ref={scrollRef} />
              </div>
            </ScrollArea>

            {/* Input Area */}
            <div className="p-4 border-t border-border bg-card/50 backdrop-blur-md">
              
              {/* Suggestions */}
              <div className="flex gap-2 mb-3 overflow-x-auto pb-2 scrollbar-none mask-fade-right">
                {SUGGESTED_QUESTIONS.map((q, i) => (
                  <button
                    key={i}
                    onClick={() => handleSendMessage(q)}
                    className="whitespace-nowrap px-3 py-1.5 bg-muted/50 hover:bg-primary/10 hover:text-primary hover:border-primary/20 border border-transparent rounded-full text-xs font-medium transition-colors text-muted-foreground"
                  >
                    {q}
                  </button>
                ))}
              </div>

              {/* Input Form */}
              <div className="relative flex items-center gap-2">
                <Input
                  ref={inputRef}
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Ask about fees, timings, courses..."
                  className="pr-12 py-6 text-base rounded-full border-muted-foreground/20 focus-visible:ring-primary/20 shadow-sm bg-background"
                />
                <Button 
                  onClick={() => handleSendMessage(inputValue)}
                  disabled={!inputValue.trim() || isTyping}
                  size="icon"
                  className="absolute right-1.5 rounded-full w-10 h-10 bg-primary hover:bg-primary/90 text-primary-foreground shadow-sm transition-all hover:scale-105 active:scale-95 disabled:opacity-50 disabled:hover:scale-100"
                >
                  <Send size={18} className={inputValue.trim() ? "ml-0.5" : ""} />
                </Button>
              </div>
              <div className="text-center mt-2">
                <p className="text-[10px] text-muted-foreground">
                  AI responses can be inaccurate. Please verify critical details with the administration office.
                </p>
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
