import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, User, Bot } from 'lucide-react';
import { Chat, GenerateContentResponse } from '@google/genai';
import { createPortfolioChat } from '../services/geminiService';

interface ChatWidgetProps {
  contextData: string;
}

interface Message {
  role: 'user' | 'model';
  text: string;
}

export const ChatWidget: React.FC<ChatWidgetProps> = ({ contextData }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [chat, setChat] = useState<Chat | null>(null);
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: 'Hello. I am the AI assistant for this portfolio. Ask me anything about James or his work.' }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const toggleChat = () => {
    if (!isOpen && !chat) {
        // Initialize chat on first open
        const systemInstruction = `You are a helpful, professional, and minimalist AI assistant for James Smith's design portfolio.
        
        Here is the data about James and his projects:
        ${contextData}
        
        Answer questions concisely. Adopt a tone that is knowledgeable yet understated, fitting for a high-end design portfolio.
        If asked about contact info, refer to the Profile section.
        Do not make up facts not in the data.`;
        
        const newChat = createPortfolioChat(systemInstruction);
        setChat(newChat);
    }
    setIsOpen(!isOpen);
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  const handleSend = async () => {
    if (!inputValue.trim() || !chat) return;

    const userMsg = inputValue;
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setInputValue('');
    setIsLoading(true);

    try {
      const response: GenerateContentResponse = await chat.sendMessage({ message: userMsg });
      const text = response.text || "I apologize, I couldn't generate a response.";
      setMessages(prev => [...prev, { role: 'model', text }]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'model', text: "Error connecting to AI service." }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleSend();
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 font-sans">
      {/* Chat Window */}
      {isOpen && (
        <div className="mb-4 w-[320px] md:w-[380px] bg-white border border-gray-200 shadow-2xl flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-10 duration-300">
          
          {/* Header */}
          <div className="bg-brand-black text-white p-4 flex justify-between items-center">
            <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-brand-red rounded-full animate-pulse"></div>
                <h3 className="text-xs uppercase tracking-widest font-bold">James AI</h3>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-white hover:text-brand-red transition-colors">
              <X size={18} />
            </button>
          </div>

          {/* Messages */}
          <div className="h-[350px] overflow-y-auto p-4 bg-gray-50 flex flex-col gap-4">
             {messages.map((msg, idx) => (
               <div key={idx} className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${msg.role === 'user' ? 'bg-gray-200' : 'bg-brand-black text-white'}`}>
                      {msg.role === 'user' ? <User size={14} /> : <Bot size={14} />}
                  </div>
                  <div className={`p-3 text-xs leading-relaxed max-w-[80%] ${
                      msg.role === 'user' 
                      ? 'bg-white border border-gray-200 text-gray-800' 
                      : 'bg-brand-red text-white'
                  }`}>
                      {msg.text}
                  </div>
               </div>
             ))}
             {isLoading && (
                 <div className="flex gap-3">
                     <div className="w-8 h-8 bg-brand-black text-white rounded-full flex items-center justify-center shrink-0"><Bot size={14}/></div>
                     <div className="p-3 bg-gray-200 text-xs text-gray-500 animate-pulse">Thinking...</div>
                 </div>
             )}
             <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-3 bg-white border-t border-gray-200 flex gap-2">
            <input 
              type="text" 
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask about a project..."
              className="flex-1 text-xs p-2 bg-gray-50 border border-gray-200 focus:outline-none focus:border-brand-black"
            />
            <button 
              onClick={handleSend}
              disabled={isLoading || !inputValue.trim()}
              className="p-2 bg-brand-black text-white hover:bg-brand-red transition-colors disabled:opacity-50"
            >
              <Send size={14} />
            </button>
          </div>
        </div>
      )}

      {/* FAB */}
      <button 
        onClick={toggleChat}
        className="w-14 h-14 bg-brand-red text-white rounded-full shadow-lg flex items-center justify-center hover:bg-brand-black transition-all hover:scale-110 active:scale-95 cursor-hover"
      >
        {isOpen ? <X size={24} /> : <MessageCircle size={24} />}
      </button>
    </div>
  );
};