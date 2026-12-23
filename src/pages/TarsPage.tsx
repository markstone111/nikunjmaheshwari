import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Send, Mic, Square, Zap, HardDrive } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import ChatMarkdown from '../components/ChatMarkdown';

interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  content: string;
  senderMode?: 'TARS' | 'CASE';
}

interface SpeechRecognitionInstance {
  continuous: boolean;
  interimResults: boolean;
  onresult: ((event: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: ((event: { error?: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

type SpeechRecognitionConstructor = new () => SpeechRecognitionInstance;

interface WindowWithSpeech extends Window {
  SpeechRecognition?: SpeechRecognitionConstructor;
  webkitSpeechRecognition?: SpeechRecognitionConstructor;
}

interface TarsApiPayload {
  response?: string;
  error?: string;
  remaining?: number;
  delta?: string;
  meta?: {
    remaining?: number;
    model?: string;
  };
}

export default function TarsPage() {
  // Determine initial state from SessionStorage if it exists
  const getInitialMessages = (): ChatMessage[] => {
    const saved = sessionStorage.getItem('tars_history');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        console.error("Failed to parse history");
      }
    }
    return [{
      id: 'msg-0',
      role: 'model',
      content: "TARS ONLINE. I AM SYNCED WITH NIKUNJ'S BRAIN. WHAT DO YOU WANT TO KNOW?"
    }];
  };

  const [messages, setMessages] = useState<ChatMessage[]>(getInitialMessages);
  
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [mode, setMode] = useState<'TARS' | 'CASE'>('TARS');
  const [isRecording, setIsRecording] = useState(false);
  const [rateLimitRemaining, setRateLimitRemaining] = useState<number>(50);
  const [speechError, setSpeechError] = useState<string | null>(null);
  
  const chatEndRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null);
  const location = useLocation();
  const navigate = useNavigate();

  // Read State Query & optional Mode safely
  useEffect(() => {
    const navState = location.state as { query?: string; mode?: 'TARS' | 'CASE' } | null;
    if (navState?.query) {
      setInputValue(navState.query);
      if (navState.mode === 'TARS' || navState.mode === 'CASE') {
        setMode(navState.mode);
      }

      // Clear React Router state cleanly without breaking React 18 StrictMode
      navigate(location.pathname, { replace: true, state: {} });
    }
  }, [location, navigate]);

  // Sync state to sessionStorage whenever it changes
  useEffect(() => {
    sessionStorage.setItem('tars_history', JSON.stringify(messages));
    scrollToBottom();
  }, [messages]);

  // Robust Speech Recognition Initialization
  useEffect(() => {
    const speechWin = window as WindowWithSpeech;
    const SpeechRecognition = speechWin.SpeechRecognition || speechWin.webkitSpeechRecognition;
    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = false;
      
      recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        setInputValue(prev => prev + (prev.endsWith(' ') ? '' : ' ') + transcript);
        setIsRecording(false);
      };

      recognition.onerror = (event) => {
        console.error("Speech Rec Error:", event.error);
        setSpeechError("Microphone access denied or unsupported.");
        setIsRecording(false);
      };
      
      recognition.onend = () => {
        setIsRecording(false);
      };

      recognitionRef.current = recognition;
    }
  }, []);

  // Auto-scroll to bottom of chat
  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const toggleRecording = () => {
    if (!recognitionRef.current) {
      alert("Your browser does not support Speech Recognition. Use Chrome/Edge desktop.");
      return;
    }
    
    setSpeechError(null);
    
    if (isRecording) {
      recognitionRef.current.stop();
      setIsRecording(false);
    } else {
      try {
        recognitionRef.current.start();
        setIsRecording(true);
      } catch (err) {
        console.error("Recording start error", err);
        setIsRecording(false);
      }
    }
  };

  const handleSendMessage = async () => {
    const trimmedMessage = inputValue.trim();
    if (!trimmedMessage || isLoading || rateLimitRemaining === 0) return;

    // Create user message
    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: trimmedMessage
    };
    
    setMessages(prev => [...prev, userMsg]);
    setInputValue('');
    setIsLoading(true);

    try {
      // Send only valid prior conversation turns (exclude greeting & previous error banners)
      const validHistory = messages
        .slice(1)
        .filter(
          (m) =>
            !m.content.startsWith('SYSTEM ERROR:') &&
            !m.content.startsWith('CRITICAL FAILURE.')
        )
        .slice(-10);

      // Send to our Vercel Edge Function with streaming enabled
      const response = await fetch('/api/tars', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: trimmedMessage,
          mode: mode,
          history: validHistory,
          stream: true,
        }),
      });

      const contentType = response.headers.get('content-type') || '';

      if (response.ok && contentType.includes('text/event-stream') && response.body) {
        const remainingHeader = response.headers.get('x-ratelimit-remaining');
        if (remainingHeader !== null && !Number.isNaN(Number(remainingHeader))) {
          setRateLimitRemaining(Number(remainingHeader));
        }

        const assistantId = (Date.now() + 1).toString();
        setMessages(prev => [...prev, {
          id: assistantId,
          role: 'model',
          senderMode: mode,
          content: ''
        }]);
        setIsLoading(false);

        const reader = response.body.getReader();
        const decoder = new TextDecoder();
        let buffer = '';
        let accumulated = '';

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          buffer += decoder.decode(value, { stream: true });

          let newlineIdx: number;
          while ((newlineIdx = buffer.indexOf('\n')) !== -1) {
            const line = buffer.slice(0, newlineIdx).trim();
            buffer = buffer.slice(newlineIdx + 1);
            if (!line.startsWith('data:')) continue;
            const payload = line.slice(5).trim();
            if (!payload || payload === '[DONE]') continue;

            try {
              const parsed = JSON.parse(payload) as TarsApiPayload;
              if (parsed.meta?.remaining !== undefined) {
                setRateLimitRemaining(parsed.meta.remaining);
              }
              if (parsed.delta) {
                accumulated += parsed.delta;
                setMessages(prev =>
                  prev.map(m => (m.id === assistantId ? { ...m, content: accumulated } : m))
                );
              }
            } catch {
              // Ignore malformed SSE chunk
            }
          }
        }

        if (!accumulated.trim()) {
          setMessages(prev =>
            prev.map(m =>
              m.id === assistantId ? { ...m, content: 'CONNECTION LOST.' } : m
            )
          );
        }
        return;
      }

      const rawText = await response.text();
      let data: TarsApiPayload = {};
      try {
        data = rawText ? (JSON.parse(rawText) as TarsApiPayload) : {};
      } catch {
        data = { error: rawText?.slice(0, 200) || `HTTP ${response.status} ${response.statusText}` };
      }

      // Read Vercel KV rate limit data if provided
      if (data.remaining !== undefined) {
        setRateLimitRemaining(data.remaining);
      }

      if (response.ok && typeof data.response === 'string' && data.response.length > 0) {
        const replyText = data.response;
        setMessages(prev => [...prev, {
          id: (Date.now() + 1).toString(),
          role: 'model',
          senderMode: mode,
          content: replyText
        }]);
      } else {
        setMessages(prev => [...prev, {
          id: (Date.now() + 1).toString(),
          role: 'model',
          senderMode: mode,
          content: `SYSTEM ERROR: ${data.error || `HTTP ${response.status} ${response.statusText}`}`
        }]);
      }

    } catch {
      setMessages(prev => [...prev, {
        id: (Date.now() + 1).toString(),
        role: 'model',
        senderMode: mode,
        content: "CRITICAL FAILURE. BACKEND OFFLINE."
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="min-h-screen bg-brutal-bg dark:bg-tars-board pb-10 pt-24 px-4 sm:px-8 font-mono flex justify-center">
      <div className="w-full max-w-5xl flex flex-col h-[85vh] border-4 border-black bg-white dark:bg-tars-gray shadow-brutal-lg overflow-hidden relative">
        
        {/* TARS Header Bar */}
        <div className="w-full bg-black text-white px-6 py-4 flex flex-col md:flex-row justify-between items-center border-b-4 border-black">
          <div className="flex items-center gap-4">
            <HardDrive className="text-brutal-green animate-pulse" />
            <h1 className="text-2xl md:text-3xl font-black uppercase tracking-widest hidden sm:block">
              SYSTEM CONSOLE
            </h1>
            {/* Visual Rate Limit Block */}
            <div className={`text-xs md:text-sm font-black px-3 py-1 border-2 border-white ${rateLimitRemaining > 5 ? 'bg-brutal-green text-black' : 'bg-brutal-pink text-black animate-pulse'}`}>
              QUOTA: {rateLimitRemaining}/50
            </div>
          </div>
          
          {/* Mode Switcher */}
          <div className="flex mt-4 md:mt-0 gap-2 font-black border-2 border-white p-1">
            <button 
              onClick={() => setMode('TARS')}
              className={`px-4 py-1 uppercase ${mode === 'TARS' ? 'bg-brutal-green text-black' : 'bg-transparent text-white'}`}
            >
              TARS (Quick)
            </button>
            <button 
              onClick={() => setMode('CASE')}
              className={`px-4 py-1 uppercase ${mode === 'CASE' ? 'bg-brutal-blue text-black' : 'bg-transparent text-white'}`}
            >
              CASE (Detail)
            </button>
          </div>
        </div>

        {/* Chat Log Window */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-gray-100 dark:bg-[#1a1a1a]">
          {messages.map((msg) => (
             <motion.div 
               key={msg.id}
               initial={{ opacity: 0, x: msg.role === 'user' ? 20 : -20 }}
               animate={{ opacity: 1, x: 0 }}
               className={`flex w-full ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
             >
               <div className={`
                 max-w-[85%] md:max-w-[70%] p-5 border-4 border-black shadow-[4px_4px_0_rgba(0,0,0,1)]
                 ${msg.role === 'user' 
                    ? 'bg-brutal-yellow text-black' 
                    : 'bg-white dark:bg-tars-dark dark:text-brutal-green dark:shadow-[4px_4px_0_rgba(74,222,128,1)]'}
               `}>
                 <div className="text-xs font-black mb-2 opacity-50 uppercase">
                    {msg.role === 'user' ? 'YOU \\\\' : `${msg.senderMode || mode} \\\\`}
                 </div>
                 {msg.role === 'user' ? (
                   <p className="whitespace-pre-wrap font-bold text-[1.02rem] leading-relaxed">
                     {msg.content}
                   </p>
                 ) : (
                   <ChatMarkdown content={msg.content} />
                 )}
               </div>
             </motion.div>
          ))}
          {isLoading && (
            <motion.div 
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               className="flex justify-start w-full"
            >
               <div className="p-4 border-4 border-black bg-white dark:bg-tars-dark dark:text-white shadow-brutal-sm font-black flex gap-2 items-center">
                 <Zap className="animate-spin text-brutal-pink" />
                 <span>PROCESSING {mode} DIRECTIVE...</span>
               </div>
            </motion.div>
          )}
          {speechError && (
             <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-center w-full">
               <div className="p-2 border-2 border-black bg-brutal-pink text-black font-black text-sm shadow-brutal-sm">
                 {speechError}
               </div>
             </motion.div>
          )}
          <div ref={chatEndRef} />
        </div>

        {/* Console Input Bar */}
        <div className="w-full bg-white dark:bg-tars-gray border-t-4 border-black p-4 flex gap-4">
          <button 
             onClick={toggleRecording}
             type="button"
             className={`p-4 border-4 border-black transition-all shadow-brutal-sm flex items-center justify-center hover:translate-y-1 hover:translate-x-1 hover:shadow-none
                ${isRecording ? 'bg-brutal-pink text-black animate-pulse' : 'bg-gray-200 dark:bg-gray-800 dark:text-white'}
             `}
          >
            {isRecording ? <Square fill="currentColor" /> : <Mic />}
          </button>
          
          <input 
            type="text" 
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
            placeholder="[ TYPE DIRECTIVE HERE ]"
            className="flex-1 p-4 border-4 border-black bg-gray-50 focus:bg-white focus:outline-none focus:ring-4 focus:ring-brutal-green text-black uppercase font-black text-lg transition-all"
          />
          
          <button 
             onClick={handleSendMessage}
             disabled={isLoading || !inputValue.trim() || rateLimitRemaining === 0}
             className={`p-4 border-4 border-black font-black uppercase shadow-[4px_4px_0_rgba(0,0,0,1)] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all flex items-center justify-center gap-2
               ${rateLimitRemaining === 0 ? 'bg-gray-400 text-gray-700 cursor-not-allowed' : 'bg-black text-white hover:bg-brutal-green hover:text-black'}
             `}
          >
            <span className="hidden md:block">{rateLimitRemaining === 0 ? 'LOCKED' : 'EXECUTE'}</span>
            <Send />
          </button>
        </div>

      </div>
    </section>
  );
}
