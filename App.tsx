import React, { useState, useRef, useEffect } from 'react';
import { getDroneConfiguration } from './services/geminiService';
import BuildResult from './components/BuildResult';
import AuthScreen from './components/AuthScreen';
import { AIResponse } from './types';
import { SearchIcon, SendIcon, PropellerIcon, UserIcon } from './components/Icons'; // Note: UserIcon needs to be added to imports if used, but AuthScreen handles the login part.

const App: React.FC = () => {
  // Auth State
  const [user, setUser] = useState<string | null>(null);

  // App State
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AIResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = textareaRef.current.scrollHeight + 'px';
    }
  }, [prompt]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) return;

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const data = await getDroneConfiguration(prompt);
      setResult(data);
      if (!data.build) {
         setError("L'IA n'a pas pu générer une configuration structurée. Veuillez réessayer avec plus de détails.");
      }
    } catch (err) {
      setError("Une erreur est survenue lors de la communication avec l'IA. Vérifiez votre clé API.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    setUser(null);
    setResult(null);
    setPrompt('');
  };

  // If user is not authenticated, show Auth Screen
  if (!user) {
    return <AuthScreen onLogin={setUser} />;
  }

  // Main Application Interface
  return (
    <div className="min-h-screen pb-20 selection:bg-fpv-accent selection:text-black">
      
      {/* Header */}
      <header className="fixed top-0 w-full z-50 glass-panel border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-fpv-accent rounded-full flex items-center justify-center animate-pulse-slow">
              <PropellerIcon className="text-black w-5 h-5 animate-spin [animation-duration:3s]" />
            </div>
            <h1 className="font-display font-bold text-xl tracking-widest text-white hidden sm:block">
              FPV<span className="text-fpv-accent">.AI</span>_BUILDER
            </h1>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="text-xs font-mono text-gray-500 hidden sm:block">
              PILOT: <span className="text-white">{user}</span>
            </div>
            <button 
              onClick={handleLogout}
              className="px-3 py-1 border border-gray-700 rounded text-xs text-gray-400 hover:text-white hover:border-white transition-colors uppercase"
            >
              Déconnexion
            </button>
          </div>
        </div>
      </header>

      {/* Hero / Search Section */}
      <div className={`relative transition-all duration-700 ease-in-out ${result ? 'pt-28 pb-10' : 'h-screen flex flex-col justify-center items-center'}`}>
        
        {/* Abstract Background for Hero */}
        {!result && (
          <div className="absolute inset-0 z-0 opacity-20 pointer-events-none overflow-hidden">
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-fpv-accent/20 rounded-full animate-pulse-slow"></div>
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] border border-fpv-secondary/20 rounded-full animate-spin [animation-duration:10s]"></div>
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-fpv-success/10 rounded-full"></div>
          </div>
        )}

        <div className="w-full max-w-3xl px-4 z-10 relative">
          
          {!result && (
            <div className="text-center mb-8 animate-fade-in-up">
              <h2 className="text-4xl md:text-6xl font-display font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-white via-gray-200 to-gray-500 drop-shadow-lg">
                CONFIGURE TON DRONE
              </h2>
              <p className="text-gray-300 max-w-lg mx-auto font-light text-lg bg-black/40 backdrop-blur-sm p-2 rounded">
                Décris ton style de vol (Cinématique, Freestyle, Racing). 
                L'IA recherche les composants sur <span className="text-fpv-accent font-bold">StudioSport</span>, <span className="text-fpv-secondary font-bold">DFR</span> et <span className="text-fpv-success font-bold">LCE</span>.
              </p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-fpv-accent to-fpv-secondary rounded-lg blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
            <div className="relative glass-panel rounded-lg flex items-start p-2">
              <div className="p-3 text-gray-500">
                <SearchIcon className="w-6 h-6" />
              </div>
              <textarea
                ref={textareaRef}
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Ex: Je veux un drone FPV cinématique stable pour filmer des paysages en montagne, budget 500€..."
                className="w-full bg-transparent text-white placeholder-gray-500 px-2 py-3 outline-none resize-none font-sans text-lg min-h-[60px]"
                rows={1}
                onKeyDown={(e) => {
                  if(e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleSubmit(e);
                  }
                }}
              />
              <button 
                type="submit" 
                disabled={loading || !prompt.trim()}
                className="p-3 bg-fpv-accent text-black rounded font-bold hover:bg-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <div className="w-6 h-6 border-2 border-black border-t-transparent rounded-full animate-spin"></div>
                ) : (
                  <SendIcon className="w-6 h-6" />
                )}
              </button>
            </div>
            <div className="absolute bottom-[-24px] right-2 text-xs text-gray-500 font-mono">
              POWERED BY GEMINI 2.5
            </div>
          </form>

        </div>
      </div>

      {/* Loading State Overlay */}
      {loading && (
        <div className="fixed inset-0 z-40 bg-black/80 backdrop-blur-sm flex flex-col items-center justify-center">
          <div className="relative">
             <div className="w-24 h-24 border-4 border-fpv-panel rounded-full"></div>
             <div className="w-24 h-24 border-4 border-t-fpv-accent border-r-transparent border-b-transparent border-l-transparent rounded-full absolute top-0 animate-spin"></div>
             <PropellerIcon className="w-10 h-10 text-white absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-pulse" />
          </div>
          <div className="mt-8 font-mono text-fpv-accent text-lg animate-pulse text-center">
            INITIALISATION DU SCAN...<br/>
            RECHERCHE SUR DFR / STUDIO SPORT / LCE
          </div>
          <div className="w-64 h-1 bg-gray-800 mt-4 rounded-full overflow-hidden">
            <div className="h-full bg-fpv-accent animate-scanline w-full origin-left"></div>
          </div>
        </div>
      )}

      {/* Results Section */}
      {result && result.build && !loading && (
        <div className="px-4">
           <BuildResult data={result.build} sources={result.sources} />
           
           <div className="max-w-6xl mx-auto mt-12 flex justify-center">
             <button 
               onClick={() => { setResult(null); setPrompt(''); }}
               className="px-8 py-3 border border-fpv-accent text-fpv-accent font-display hover:bg-fpv-accent hover:text-black transition-colors rounded uppercase tracking-widest text-sm"
             >
               Nouvelle Configuration
             </button>
           </div>
        </div>
      )}

      {/* Error State */}
      {error && !loading && (
        <div className="max-w-xl mx-auto mt-8 p-4 border border-red-500/50 bg-red-900/20 text-red-200 rounded text-center">
          <p>{error}</p>
        </div>
      )}
      
      {/* Raw Text Fallback (Debug or if JSON parsing fails but text exists) */}
      {result && !result.build && result.rawText && !loading && (
          <div className="max-w-4xl mx-auto mt-8 glass-panel p-6 rounded text-gray-300">
              <h3 className="text-xl text-white mb-4">Résultat Brut</h3>
              <div className="prose prose-invert max-w-none whitespace-pre-wrap">
                  {result.rawText}
              </div>
          </div>
      )}

    </div>
  );
};

export default App;