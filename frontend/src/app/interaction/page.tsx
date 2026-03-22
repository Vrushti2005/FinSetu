'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Mic, MicOff, Volume2, AlertCircle, CheckCircle2, Languages, Clock, Activity, Send, Loader2 } from 'lucide-react';

export default function LiveInteraction() {
  const [messages, setMessages] = useState<any[]>([]);
  const [copilot, setCopilot] = useState<any>(null);
  const [inputText, setInputText] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);
  
  // Auto-scroll to bottom of messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Speech Recognition Setup
  let recognition: any = null;
  if (typeof window !== 'undefined') {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = true;
      recognition.lang = 'hi-IN'; // Setting to Hindi as default for the demo
      
      recognition.onresult = (event: any) => {
        let interimTranscript = '';
        let finalTranscript = '';

        for (let i = event.resultIndex; i < event.results.length; ++i) {
          if (event.results[i].isFinal) {
            finalTranscript += event.results[i][0].transcript;
          } else {
            interimTranscript += event.results[i][0].transcript;
          }
        }
        
        if (finalTranscript) {
          setInputText(prev => prev + ' ' + finalTranscript);
        }
      };
      
      recognition.onerror = (event: any) => {
        console.error('Speech recognition error', event.error);
        setIsListening(false);
      };
      
      recognition.onend = () => {
        setIsListening(false);
      };
    }
  }

  const toggleListen = () => {
    if (isListening) {
      recognition?.stop();
      setIsListening(false);
    } else {
      if (recognition) {
        recognition.start();
        setIsListening(true);
      } else {
        alert("Speech Recognition API is not supported in this browser. Please use Chrome.");
      }
    }
  };

  const handleSend = async () => {
    if (!inputText.trim()) return;

    const userMessage = { role: 'customer', content: inputText, translated: inputText };
    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsLoading(true);

    try {
      const response = await fetch('http://localhost:8000/api/v1/interaction/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: userMessage.content,
          history: messages.map(m => ({ role: m.role, content: m.content }))
        })
      });

      const data = await response.json();
      if (data && data.response) {
        setMessages(prev => [...prev, {
          role: 'staff',
          content: data.response,
          translated: 'अनुवादित: ' + data.response // simple mock translation for demo
        }]);
        if (data.copilot) {
          setCopilot(data.copilot);
        }
      }
    } catch (error) {
      console.error('Error fetching chat response:', error);
      setMessages(prev => [...prev, {
        role: 'staff',
        content: 'Sorry, I encountered a network error connecting to the backend.',
        translated: 'माफ़ करना, नेटवर्क एरर।'
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex h-full w-full bg-slate-50">
      
      {/* MAIN INTERACTION ZONE */}
      <div className="flex-1 flex flex-col p-8 overflow-y-hidden w-full h-screen">
        {/* Header */}
        <header className="flex justify-between items-center mb-6 bg-white p-5 rounded-2xl shadow-sm border border-slate-100 flex-shrink-0">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Live Interaction</h1>
            <div className="flex items-center gap-4 text-sm text-slate-500 mt-1">
              <span>Session ID: <strong className="text-slate-700">#FS-{Math.floor(Math.random() * 9000) + 1000}</strong></span>
              <span>•</span>
              <span>Customer: <strong className="text-slate-700">Walk-in</strong></span>
              <span>•</span>
              <span className="flex items-center gap-1"><Clock size={14} /> Live</span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 bg-blue-50 text-blue-700 px-4 py-2 rounded-full font-medium text-sm border border-blue-100">
              <Languages size={18} />
              <span>Hindi ↔ English</span>
            </div>
            <button className="flex items-center gap-2 px-6 py-3 rounded-full font-semibold transition-all shadow-sm bg-slate-800 text-white hover:bg-slate-900 hover:shadow-md">
               End Session
            </button>
          </div>
        </header>

        {/* Transcript Area */}
        <div className="flex-1 bg-white rounded-2xl shadow-sm border border-slate-100 p-8 flex flex-col gap-6 relative overflow-hidden">
          
          {/* Subtle Grid Background */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:24px_24px] rounded-2xl pointer-events-none"></div>
          
          {/* Chat Messages */}
          <div className="relative z-10 flex flex-col gap-6 flex-1 overflow-y-auto pr-4 pb-4">
            
            {messages.length === 0 && (
              <div className="flex flex-col items-center justify-center h-full text-slate-400 gap-4 mt-20">
                <div className="bg-slate-100 p-4 rounded-full">
                  <Mic size={32} className="text-slate-400" />
                </div>
                <p className="text-lg font-medium">Session started. Waiting for customer inquiry...</p>
              </div>
            )}
            
            {messages.map((msg, index) => (
              <div key={index} className={`flex flex-col gap-1 max-w-[80%] ${msg.role === 'staff' ? 'self-end' : 'self-start'}`}>
                
                {msg.role === 'customer' ? (
                  <>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="bg-orange-100 text-orange-700 p-1.5 rounded-lg"><Volume2 size={16} /></span>
                      <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Customer</span>
                    </div>
                    <div className="bg-white rounded-2xl p-5 rounded-tl-none border shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] border-slate-100">
                      <p className="text-lg text-slate-800">{msg.content}</p>
                      {msg.translated && (
                        <p className="text-sm text-slate-500 mt-3 pt-3 border-t border-slate-100 font-medium">
                          &quot;{msg.translated}&quot;
                        </p>
                      )}
                    </div>
                  </>
                ) : (
                  <>
                    <div className="flex items-center justify-end gap-2 mb-1">
                      <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Staff</span>
                      <span className="bg-blue-100 text-blue-700 p-1.5 rounded-lg shadow-sm"><Volume2 size={16} /></span>
                    </div>
                    <div className="bg-blue-600 text-white rounded-2xl p-5 rounded-tr-none shadow-[0_4px_20px_-4px_rgba(37,99,235,0.3)] border border-blue-500">
                      <p className="text-lg">{msg.content}</p>
                      {msg.translated && (
                        <p className="text-sm text-blue-100 mt-3 pt-3 border-t border-blue-400 font-medium">
                          &quot;{msg.translated}&quot;
                        </p>
                      )}
                    </div>
                  </>
                )}
              </div>
            ))}
            
            {isLoading && (
              <div className="flex flex-col gap-1 max-w-[80%] self-end">
                <div className="bg-blue-600 text-white rounded-2xl p-4 rounded-tr-none shadow-sm flex items-center gap-3">
                  <Loader2 className="animate-spin" size={20} />
                  <span className="font-medium">Generating response...</span>
                </div>
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="relative z-10 flex gap-3 mt-auto pt-4 border-t border-slate-100 bg-white">
            <button 
              onClick={toggleListen}
              className={`p-4 rounded-xl transition-all flex items-center justify-center shadow-sm ${
                isListening 
                  ? 'bg-red-500 text-white hover:bg-red-600 ring-4 ring-red-100 animate-pulse' 
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
              title="Speak"
            >
              {isListening ? <Mic size={24} /> : <MicOff size={24} />}
            </button>
            <input 
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Type customer's query or click Mic to speak... (Press Enter to send)"
              className="flex-1 bg-slate-50 border border-slate-200 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 rounded-xl px-4 py-3 text-slate-800 font-medium text-lg shadow-inner"
            />
            <button 
              onClick={handleSend}
              disabled={isLoading || !inputText.trim()}
              className="bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 text-white p-4 rounded-xl font-bold transition-all shadow-sm flex items-center justify-center gap-2"
            >
              <Send size={20} />
              Send
            </button>
          </div>
          
        </div>
      </div>

      {/* AI COPILOT SIDEBAR */}
      <div className="w-[400px] h-full bg-white border-l border-slate-200 p-8 flex flex-col gap-8 shadow-[-8px_0_32px_rgba(0,0,0,0.02)] z-10 overflow-y-auto shrink-0">
        <div className="flex items-center gap-4 pb-6 border-b border-slate-100">
          <div className="bg-gradient-to-br from-indigo-500 to-purple-600 p-2.5 rounded-xl shadow-lg shadow-indigo-500/20">
            <Activity className="text-white" size={24} />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900 tracking-tight">AI Copilot</h2>
            <p className="text-xs text-indigo-600 font-bold uppercase tracking-wider">Live Intelligence</p>
          </div>
        </div>

        {/* Next Best Action */}
        <div className={`bg-indigo-50 border border-indigo-100/60 rounded-2xl p-6 shadow-sm relative overflow-hidden group transition-all ${!copilot ? 'opacity-50' : ''}`}>
          <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/5 rounded-full blur-2xl -mr-10 -mt-10 transition-transform duration-700 group-hover:scale-150 group-hover:bg-indigo-500/10"></div>
          
          <div className="relative z-10">
            <div className="flex items-center gap-2 text-indigo-700 font-bold mb-3">
              <CheckCircle2 size={20} />
              <h3 className="text-sm uppercase tracking-wider">Next Best Action</h3>
            </div>
            <p className={`text-base leading-relaxed font-semibold mb-6 ${copilot ? 'text-indigo-950' : 'text-indigo-950/50'}`}>
              {copilot ? copilot.next_action : "Awaiting conversation to predict next action..."}
            </p>
            {copilot && copilot.next_action && (
              <button className="w-full bg-indigo-600 text-white font-semibold py-3 rounded-xl hover:bg-indigo-700 transition-all shadow-md shadow-indigo-200 flex items-center justify-center gap-2 hover:-translate-y-0.5">
                Execute Action
                <Activity size={16} />
              </button>
            )}
          </div>
        </div>

        {/* Emotion & Context */}
        <div className={`flex flex-col gap-4 transition-all ${!copilot ? 'opacity-50' : ''}`}>
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
            <span className="w-2 h-px bg-slate-200"></span>
            Extracted Context
            <span className="flex-1 h-px bg-slate-200"></span>
          </h3>
          
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4">
            <div>
              <div className="text-xs text-slate-500 mb-2 font-semibold tracking-wide">Detected Intent</div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-green-50 text-green-700 font-bold text-sm rounded-lg border border-green-200">
                <CheckCircle2 size={14} />
                {copilot ? copilot.intent : "Listening..."}
              </div>
            </div>
            <div className="h-px bg-slate-100 w-full"></div>
            <div>
              <div className="text-xs text-slate-500 mb-2 font-semibold tracking-wide">Customer Sentiment</div>
               <div className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-50 text-slate-700 font-bold text-sm rounded-lg border border-slate-200">
                {copilot ? copilot.sentiment : "Analyzing..."}
              </div>
            </div>
          </div>
        </div>

        {/* Compliance Alert */}
        <div className={`mt-auto bg-amber-50/50 border border-amber-200 p-5 rounded-2xl flex items-start gap-4 transition-all ${!copilot ? 'opacity-50' : ''}`}>
          <div className="bg-amber-100 p-2 rounded-lg shrink-0 mt-0.5 shadow-sm">
             <AlertCircle className="text-amber-600" size={20} />
          </div>
          <div>
            <h4 className="text-amber-900 text-sm font-bold mb-1.5">Compliance Guardrail</h4>
            <p className="text-amber-700 text-sm leading-relaxed font-medium">
              {copilot ? copilot.compliance : "No compliance alerts detected yet."}
            </p>
          </div>
        </div>
      </div>

    </div>
  );
}
