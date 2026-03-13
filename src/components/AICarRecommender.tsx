import { useState } from 'react';
import { MessageSquare, X, Send, Sparkles } from 'lucide-react';

export default function AICarRecommender() {
  const [isOpen, setIsOpen] = useState(false);
  const [step, setStep] = useState(0);

  const steps = [
    {
      question: "Hi! I'm your Hyundai AI Assistant. What's your primary use for the vehicle?",
      options: ["Daily Commute", "Family Trips", "Off-Roading", "City Driving"]
    },
    {
      question: "Great. What's your preferred budget range?",
      options: ["Under $25k", "$25k - $35k", "$35k - $50k", "Over $50k"]
    },
    {
      question: "Are you interested in electric or hybrid vehicles?",
      options: ["Yes, fully electric", "Hybrid is fine", "No, gas only", "Not sure yet"]
    }
  ];

  const handleOptionClick = () => {
    if (step < steps.length) {
      setStep(step + 1);
    }
  };

  return (
    <>
      {/* Floating Button */}
      <button 
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-6 right-6 z-50 bg-[#002C5F] text-white p-4 rounded-full shadow-2xl hover:bg-[#00AAD2] transition-all transform hover:scale-105 flex items-center gap-3 ${isOpen ? 'scale-0 opacity-0' : 'scale-100 opacity-100'}`}
      >
        <Sparkles size={24} />
        <span className="font-bold hidden md:inline pr-2">Find My Hyundai</span>
      </button>

      {/* Chat Window */}
      <div className={`fixed bottom-6 right-6 z-50 w-[350px] bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden transition-all duration-300 origin-bottom-right ${isOpen ? 'scale-100 opacity-100' : 'scale-0 opacity-0 pointer-events-none'}`}>
        {/* Header */}
        <div className="bg-[#002C5F] p-4 flex justify-between items-center text-white">
          <div className="flex items-center gap-2">
            <Sparkles size={20} className="text-[#00AAD2]" />
            <div>
              <h3 className="font-bold text-sm">AI Recommender</h3>
              <p className="text-xs text-[#00AAD2]">Powered by Gemini</p>
            </div>
          </div>
          <button onClick={() => setIsOpen(false)} className="text-white/70 hover:text-white">
            <X size={20} />
          </button>
        </div>

        {/* Chat Body */}
        <div className="h-[350px] p-4 flex flex-col gap-4 overflow-y-auto bg-gray-50">
          {step < steps.length ? (
            <div className="flex flex-col gap-3">
              <div className="bg-white p-3 rounded-2xl rounded-tl-sm shadow-sm text-sm text-gray-800 border border-gray-100 self-start max-w-[85%]">
                {steps[step].question}
              </div>
              <div className="flex flex-col gap-2 mt-2">
                {steps[step].options.map((opt, i) => (
                  <button 
                    key={i}
                    onClick={handleOptionClick}
                    className="bg-white border border-[#00AAD2]/30 text-[#002C5F] py-2 px-4 rounded-full text-sm font-medium hover:bg-[#00AAD2] hover:text-white transition-colors text-left"
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              <div className="bg-white p-3 rounded-2xl rounded-tl-sm shadow-sm text-sm text-gray-800 border border-gray-100 self-start max-w-[85%]">
                Based on your answers, here is your perfect match:
              </div>
              <div className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm">
                <img src="https://images.unsplash.com/photo-1698696898230-1c508f7aa65b?auto=format&fit=crop&q=80&w=400" alt="Tucson Hybrid" className="w-full h-32 object-cover" />
                <div className="p-4">
                  <div className="text-xs font-bold text-[#00AAD2] mb-1">98% Match</div>
                  <h4 className="font-bold text-[#002C5F] text-lg">TUCSON Hybrid</h4>
                  <p className="text-xs text-gray-500 mt-1 mb-3">Perfect for family trips with excellent fuel economy.</p>
                  <button className="w-full bg-[#002C5F] text-white py-2 rounded-full text-sm font-bold hover:bg-[#00AAD2] transition-colors">
                    Explore TUCSON
                  </button>
                </div>
              </div>
              <button onClick={() => setStep(0)} className="text-xs text-gray-400 underline text-center mt-2 hover:text-[#002C5F]">Start Over</button>
            </div>
          )}
        </div>

        {/* Input Area */}
        <div className="p-3 bg-white border-t border-gray-100 flex gap-2">
          <input 
            type="text" 
            placeholder="Type your own answer..." 
            className="flex-1 bg-gray-100 rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#00AAD2]/50"
            disabled={step >= steps.length}
          />
          <button className="bg-[#002C5F] text-white p-2 rounded-full hover:bg-[#00AAD2] transition-colors disabled:opacity-50" disabled={step >= steps.length}>
            <Send size={18} />
          </button>
        </div>
      </div>
    </>
  );
}
