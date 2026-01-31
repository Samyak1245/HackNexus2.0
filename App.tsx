import React, { useState } from 'react';
import { 
  Dna, 
  Search, 
  FlaskConical, 
  History, 
  Settings, 
  Menu, 
  X,
  ArrowRight,
  Sparkles,
  Zap,
  Share2
} from 'lucide-react';
import { analyzeDrugInteraction } from './services/gemini';
import AnalysisView from './components/AnalysisView';
import { AnalysisResult, InputType } from './types';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'history'>('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  // Analysis State
  const [drugInput, setDrugInput] = useState('Aspirin');
  const [targetInput, setTargetInput] = useState('COX-1');
  const [inputType, setInputType] = useState<InputType>(InputType.NAME);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!drugInput.trim() || !targetInput.trim()) return;

    setIsAnalyzing(true);
    setError(null);
    setResult(null);

    try {
      const data = await analyzeDrugInteraction(drugInput, targetInput, inputType);
      setResult(data);
    } catch (err) {
      setError("Failed to analyze. Please try again later or check your inputs.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const loadExample = (drug: string, target: string, type: InputType) => {
    setDrugInput(drug);
    setTargetInput(target);
    setInputType(type);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex font-sans text-slate-900">
      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-slate-900 text-white transform transition-transform duration-300 ease-in-out ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'} md:relative md:translate-x-0`}>
        <div className="p-6 flex items-center gap-3 border-b border-slate-800">
          <div className="bg-teal-500 p-2 rounded-lg">
            <Dna size={24} className="text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight">BioSynth AI</h1>
            <p className="text-xs text-slate-400">Drug Discovery Platform</p>
          </div>
        </div>

        <nav className="p-4 space-y-2 mt-4">
          <button 
            onClick={() => { setActiveTab('dashboard'); setMobileMenuOpen(false); }}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${activeTab === 'dashboard' ? 'bg-teal-600 text-white shadow-lg' : 'text-slate-400 hover:bg-slate-800 hover:text-white'}`}
          >
            <FlaskConical size={20} />
            <span className="font-medium">Virtual Screening</span>
          </button>
          
          <button 
            onClick={() => { setActiveTab('history'); setMobileMenuOpen(false); }}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${activeTab === 'history' ? 'bg-teal-600 text-white shadow-lg' : 'text-slate-400 hover:bg-slate-800 hover:text-white'}`}
          >
            <History size={20} />
            <span className="font-medium">History</span>
          </button>

          <div className="pt-8 mt-8 border-t border-slate-800">
            <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-slate-400 hover:bg-slate-800 hover:text-white transition-colors">
              <Settings size={20} />
              <span className="font-medium">Settings</span>
            </button>
          </div>
        </nav>

        <div className="absolute bottom-0 left-0 right-0 p-6 bg-slate-950">
          <div className="flex items-center gap-3">
             <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
             <p className="text-xs text-slate-400">System Operational</p>
          </div>
          <p className="text-[10px] text-slate-600 mt-2">v2.4.0 • Gemini Powered</p>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto h-screen relative">
        {/* Mobile Header */}
        <div className="md:hidden bg-white border-b border-slate-200 p-4 flex justify-between items-center sticky top-0 z-40">
           <div className="flex items-center gap-2">
             <div className="bg-teal-600 p-1.5 rounded text-white"><Dna size={18} /></div>
             <span className="font-bold text-slate-800">BioSynth AI</span>
           </div>
           <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-slate-600">
             {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
           </button>
        </div>

        <div className="max-w-7xl mx-auto p-4 md:p-8 lg:p-12">
          
          {/* Dashboard View */}
          {activeTab === 'dashboard' && (
            <div className="space-y-8">
              {!result && !isAnalyzing && (
                 <header className="mb-12 text-center md:text-left">
                    <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4 tracking-tight">
                      Virtual Screening & <br className="hidden md:block" />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 to-indigo-600">
                        Interaction Prediction
                      </span>
                    </h1>
                    <p className="text-lg text-slate-500 max-w-2xl">
                      Accelerate early-stage discovery. Predict drug-target interactions, assess toxicity risks, and visualize properties using advanced generative models.
                    </p>
                  </header>
              )}

              {/* Input Section - Collapses when result shown */}
              <div className={`transition-all duration-500 ease-in-out ${result ? 'bg-white p-6 rounded-xl border border-slate-200 shadow-sm mb-8' : 'w-full max-w-3xl'}`}>
                
                <form onSubmit={handleAnalyze} className="space-y-6">
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      
                      {/* Drug Input */}
                      <div className="space-y-2">
                        <label className="block text-sm font-semibold text-slate-700">Drug Candidate</label>
                        <div className="relative">
                          <input 
                            type="text" 
                            value={drugInput}
                            onChange={(e) => setDrugInput(e.target.value)}
                            placeholder={inputType === InputType.NAME ? "e.g., Imatinib" : "e.g., CC1=C(C=C(C=C1)NC(=O)C2=CC=C(C=C2)CN3CCN(CC3)C)NC4=NC=CC(=N4)C5=CN=CC=C5"}
                            className="w-full pl-10 pr-4 py-3 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-all shadow-sm outline-none"
                            disabled={isAnalyzing}
                          />
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                            {inputType === InputType.NAME ? <FlaskConical size={18} /> : <Share2 size={18} />}
                          </div>
                        </div>
                        <div className="flex gap-4 mt-2">
                           <label className="flex items-center gap-2 text-sm text-slate-600 cursor-pointer">
                             <input 
                                type="radio" 
                                name="inputType" 
                                checked={inputType === InputType.NAME} 
                                onChange={() => setInputType(InputType.NAME)}
                                className="text-teal-600 focus:ring-teal-500"
                              />
                             Common Name
                           </label>
                           <label className="flex items-center gap-2 text-sm text-slate-600 cursor-pointer">
                             <input 
                                type="radio" 
                                name="inputType" 
                                checked={inputType === InputType.SMILES} 
                                onChange={() => setInputType(InputType.SMILES)}
                                className="text-teal-600 focus:ring-teal-500"
                              />
                             SMILES String
                           </label>
                        </div>
                      </div>

                      {/* Target Input */}
                      <div className="space-y-2">
                        <label className="block text-sm font-semibold text-slate-700">Target Protein</label>
                        <div className="relative">
                          <input 
                            type="text" 
                            value={targetInput}
                            onChange={(e) => setTargetInput(e.target.value)}
                            placeholder="e.g., BCR-ABL1"
                            className="w-full pl-10 pr-4 py-3 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-all shadow-sm outline-none"
                            disabled={isAnalyzing}
                          />
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                            <Dna size={18} />
                          </div>
                        </div>
                      </div>
                   </div>

                   <div className="flex items-center justify-between pt-2">
                      {!result && (
                        <div className="hidden md:flex gap-2 text-sm text-slate-500">
                            <span className="font-medium text-slate-700">Try examples:</span>
                            <button type="button" onClick={() => loadExample('Imatinib', 'BCR-ABL', InputType.NAME)} className="hover:text-teal-600 hover:underline">Imatinib + BCR-ABL</button>
                            <span>•</span>
                            <button type="button" onClick={() => loadExample('Metformin', 'AMPK', InputType.NAME)} className="hover:text-teal-600 hover:underline">Metformin + AMPK</button>
                        </div>
                      )}
                      
                      <button 
                        type="submit" 
                        disabled={isAnalyzing}
                        className={`
                          flex items-center justify-center gap-2 px-8 py-3 rounded-lg font-semibold text-white shadow-lg transition-all
                          ${isAnalyzing 
                            ? 'bg-slate-400 cursor-not-allowed' 
                            : 'bg-teal-600 hover:bg-teal-700 hover:shadow-teal-500/25 active:transform active:scale-95'
                          }
                          ${result ? 'w-auto ml-auto' : 'w-full md:w-auto ml-auto'}
                        `}
                      >
                        {isAnalyzing ? (
                          <>
                            <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent"></div>
                            Running Simulation...
                          </>
                        ) : (
                          <>
                            Run Analysis <ArrowRight size={18} />
                          </>
                        )}
                      </button>
                   </div>
                </form>
              </div>

              {/* Error State */}
              {error && (
                <div className="p-4 bg-rose-50 border border-rose-200 rounded-lg text-rose-700 flex items-center gap-3 animate-fade-in">
                  <X size={20} />
                  {error}
                </div>
              )}
              
              {/* Empty State / Prompt */}
              {!result && !isAnalyzing && (
                 <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
                    <div className="p-6 bg-white border border-slate-100 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                        <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-lg flex items-center justify-center mb-4">
                            <Zap size={24} />
                        </div>
                        <h3 className="font-bold text-slate-900 mb-2">Instant Prediction</h3>
                        <p className="text-sm text-slate-500">Get immediate binding affinity and efficacy estimates generated by state-of-the-art models.</p>
                    </div>
                    <div className="p-6 bg-white border border-slate-100 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                        <div className="w-12 h-12 bg-rose-50 text-rose-600 rounded-lg flex items-center justify-center mb-4">
                            <Search size={24} />
                        </div>
                        <h3 className="font-bold text-slate-900 mb-2">Toxicity Screening</h3>
                        <p className="text-sm text-slate-500">Early-stage identification of potential hepatotoxicity, cardiotoxicity, and other risks.</p>
                    </div>
                    <div className="p-6 bg-white border border-slate-100 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                        <div className="w-12 h-12 bg-teal-50 text-teal-600 rounded-lg flex items-center justify-center mb-4">
                            <Sparkles size={24} />
                        </div>
                        <h3 className="font-bold text-slate-900 mb-2">Scientific Rationale</h3>
                        <p className="text-sm text-slate-500">Every prediction comes with a generated explanation grounded in biochemical principles.</p>
                    </div>
                 </div>
              )}

              {/* Results View */}
              {result && (
                <AnalysisView 
                    data={result} 
                    inputType={inputType} 
                    inputName={drugInput} 
                />
              )}
            </div>
          )}

          {activeTab === 'history' && (
              <div className="flex flex-col items-center justify-center h-[60vh] text-slate-400">
                  <History size={48} className="mb-4 opacity-50" />
                  <h2 className="text-xl font-semibold text-slate-600">Analysis History</h2>
                  <p className="mt-2 text-sm">Your recent screenings will appear here.</p>
                  <p className="text-xs mt-1 italic">(Local storage implementation required for persistence)</p>
              </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default App;