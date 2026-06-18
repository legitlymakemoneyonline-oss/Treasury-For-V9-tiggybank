
import React, { useState, useEffect } from 'react';
import { UserState } from '../types';
import { generateFinancialLore, generateVisualOracle } from '../services/geminiService';
import { Sparkles, History, Zap, ShieldAlert, ExternalLink, Image as ImageIcon, Loader2, Globe, Database } from 'lucide-react';

interface LoreAIProps {
  state: UserState;
}

const LoreAI: React.FC<LoreAIProps> = ({ state }) => {
  const [lore, setLore] = useState<string | null>(null);
  const [sources, setSources] = useState<{title: string, uri: string}[]>([]);
  const [oracleImage, setOracleImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [generatingImage, setGeneratingImage] = useState(false);

  const fetchLore = async () => {
    setLoading(true);
    const result = await generateFinancialLore(state);
    setLore(result.text);
    setSources(result.sources);
    setLoading(false);
  };

  const handleGenerateOracle = async () => {
    if (!lore) return;
    setGeneratingImage(true);
    const imageUrl = await generateVisualOracle(lore);
    setOracleImage(imageUrl);
    setGeneratingImage(false);
  };

  useEffect(() => {
    fetchLore();
  }, [state.isPayPalLinked, state.isTronConnected]);

  return (
    <div className="space-y-8 pb-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <header className="text-center space-y-2">
         <div className={`inline-block p-3 rounded-2xl mb-2 border transition-colors ${state.isTronConnected ? 'bg-rose-500/10 border-rose-500/20' : 'bg-teal-500/10 border-teal-500/20'}`}>
            {state.isTronConnected ? <Database className="w-8 h-8 text-rose-500 animate-pulse" /> : <Sparkles className="w-8 h-8 text-teal-400 animate-pulse" />}
         </div>
         <h2 className="text-2xl font-black tracking-tight text-white uppercase italic">Cinematic Archive</h2>
         <p className="text-slate-500 text-[10px] font-bold uppercase tracking-[0.4em]">Oracle System Operational</p>
      </header>

      {/* Main Narrative Card */}
      <div className="relative group">
        <div className={`absolute -inset-1 rounded-3xl blur opacity-20 group-hover:opacity-40 transition duration-1000 ${state.isTronConnected ? 'bg-rose-600' : 'lore-gradient'}`}></div>
        <div className="relative glass rounded-3xl p-8 border-white/10 min-h-[350px] flex flex-col justify-between overflow-hidden shadow-2xl">
          {loading ? (
            <div className="flex flex-col items-center justify-center space-y-6 py-20">
              <div className={`w-16 h-16 border-4 border-t-transparent rounded-full animate-spin shadow-lg ${state.isTronConnected ? 'border-rose-500' : 'border-teal-500'}`}></div>
              <div className="text-center">
                <p className={`text-[10px] font-black uppercase animate-pulse tracking-[0.3em] ${state.isTronConnected ? 'text-rose-500' : 'text-teal-500'}`}>Decoding Treasury Destiny...</p>
              </div>
            </div>
          ) : (
            <>
              <div className="space-y-6">
                <div className="flex items-center justify-between border-b border-white/5 pb-4">
                  <div className={`flex items-center gap-2 ${state.isTronConnected ? 'text-rose-400' : 'text-teal-400'}`}>
                    {state.isTronConnected ? <Database className="w-4 h-4" /> : <Zap className="w-4 h-4 fill-current" />}
                    <span className="text-[10px] font-black uppercase tracking-[0.2em]">{state.isTronConnected ? 'Tron Mainnet Fragment' : 'Manifesto Fragment'}</span>
                  </div>
                  {sources.length > 0 && (
                    <div className="flex gap-2">
                      {sources.slice(0, 2).map((s, i) => (
                        <a key={i} href={s.uri} target="_blank" rel="noopener noreferrer" className="text-[8px] text-slate-400 hover:text-teal-400 flex items-center gap-1 font-bold bg-white/5 px-2 py-1 rounded transition-colors border border-white/5 uppercase tracking-widest">
                          SRC <ExternalLink className="w-2 h-2" />
                        </a>
                      ))}
                    </div>
                  )}
                </div>
                <p className="text-xl font-medium leading-relaxed italic text-slate-200">
                  "{lore || "Your legend is yet to be written in the halls of TiggyBank."}"
                </p>
                {oracleImage && (
                  <div className={`relative mt-8 rounded-2xl overflow-hidden border shadow-2xl group/img animate-in zoom-in-95 duration-700 ${state.isTronConnected ? 'border-rose-500/40' : 'border-teal-500/40'}`}>
                    <img src={oracleImage} alt="Visual Oracle" className="w-full aspect-video object-cover transition-transform duration-1000 group-hover/img:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-60"></div>
                  </div>
                )}
              </div>
              <div className="pt-8 flex flex-col sm:flex-row gap-4">
                 <button onClick={fetchLore} className="flex-1 py-4 bg-slate-900/50 hover:bg-slate-800 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all border border-white/5 flex items-center justify-center gap-3 active:scale-95"><History className="w-4 h-4 text-slate-500" /> Refresh</button>
                 {!oracleImage && lore && (
                   <button disabled={generatingImage} onClick={handleGenerateOracle} className={`flex-1 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all flex items-center justify-center gap-3 disabled:opacity-50 active:scale-95 shadow-xl ${state.isTronConnected ? 'bg-rose-500 text-white shadow-rose-500/10' : 'bg-teal-500 text-slate-950 shadow-teal-500/10'}`}>
                     {generatingImage ? <Loader2 className="w-4 h-4 animate-spin" /> : <ImageIcon className="w-4 h-4" />} Summon Oracle
                   </button>
                 )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default LoreAI;
