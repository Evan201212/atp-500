import React, { useState } from 'react';
import { LockIcon, MailIcon, KeyIcon, ShieldIcon, PropellerIcon } from './Icons';

interface AuthScreenProps {
  onLogin: (email: string) => void;
}

type AuthMode = 'LOGIN' | 'REGISTER' | 'VERIFY';

const AuthScreen: React.FC<AuthScreenProps> = ({ onLogin }) => {
  const [mode, setMode] = useState<AuthMode>('LOGIN');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [verificationCode, setVerificationCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    // Simulation d'un délai réseau
    await new Promise(resolve => setTimeout(resolve, 1500));

    if (mode === 'LOGIN') {
      if (email && password) {
        onLogin(email);
      } else {
        setError("Veuillez remplir tous les champs.");
        setLoading(false);
      }
    } else if (mode === 'REGISTER') {
      if (email && password) {
        setMode('VERIFY'); // Passage à l'étape de vérification
        setLoading(false);
      } else {
        setError("Veuillez remplir tous les champs.");
        setLoading(false);
      }
    } else if (mode === 'VERIFY') {
      if (verificationCode === '1234') { // Code simulé
         onLogin(email);
      } else {
         setError("Code invalide. Essayez '1234'.");
         setLoading(false);
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
      
      {/* Background Ambience */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-fpv-accent/5 rounded-full blur-[100px]"></div>
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
      </div>

      <div className="w-full max-w-md relative z-10 animate-fade-in-up">
        
        {/* Logo Header */}
        <div className="flex justify-center mb-8">
           <div className="relative">
             <div className="w-16 h-16 bg-fpv-panel rounded-full flex items-center justify-center border border-fpv-accent/30 shadow-[0_0_20px_rgba(0,240,255,0.3)]">
                <PropellerIcon className="w-8 h-8 text-fpv-accent animate-spin [animation-duration:10s]" />
             </div>
             <div className="absolute -bottom-2 -right-2 bg-fpv-dark border border-gray-700 rounded-full p-1.5">
               <ShieldIcon className="w-4 h-4 text-fpv-success" />
             </div>
           </div>
        </div>

        <div className="glass-panel p-8 rounded-xl border border-gray-800 shadow-2xl">
          <h2 className="text-2xl font-display font-bold text-center mb-1 tracking-widest text-white">
            {mode === 'LOGIN' && 'ACCÈS PILOTE'}
            {mode === 'REGISTER' && 'NOUVEAU PILOTE'}
            {mode === 'VERIFY' && 'VÉRIFICATION'}
          </h2>
          <p className="text-center text-gray-500 text-xs font-mono mb-8 uppercase">
            {mode === 'LOGIN' && 'Authentification Requise'}
            {mode === 'REGISTER' && 'Création de compte sécurisé'}
            {mode === 'VERIFY' && 'Entrez le code reçu par email'}
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            
            {mode !== 'VERIFY' && (
              <>
                <div className="space-y-1">
                  <label className="text-xs text-fpv-accent font-bold uppercase tracking-wider ml-1">Email</label>
                  <div className="relative group">
                    <MailIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 group-focus-within:text-fpv-accent transition-colors" />
                    <input 
                      type="email" 
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-fpv-dark/50 border border-gray-700 rounded p-3 pl-10 text-white focus:border-fpv-accent focus:outline-none transition-colors"
                      placeholder="pilote@fpv.ai"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs text-fpv-accent font-bold uppercase tracking-wider ml-1">Mot de passe</label>
                  <div className="relative group">
                    <KeyIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 group-focus-within:text-fpv-accent transition-colors" />
                    <input 
                      type="password" 
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full bg-fpv-dark/50 border border-gray-700 rounded p-3 pl-10 text-white focus:border-fpv-accent focus:outline-none transition-colors"
                      placeholder="••••••••"
                    />
                  </div>
                </div>
              </>
            )}

            {mode === 'VERIFY' && (
              <div className="space-y-1 animate-fade-in-up">
                <label className="text-xs text-fpv-success font-bold uppercase tracking-wider ml-1">Code de sécurité</label>
                <div className="relative group">
                  <LockIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 group-focus-within:text-fpv-success transition-colors" />
                  <input 
                    type="text" 
                    value={verificationCode}
                    onChange={(e) => setVerificationCode(e.target.value)}
                    className="w-full bg-fpv-dark/50 border border-fpv-success/50 rounded p-3 pl-10 text-white focus:border-fpv-success focus:outline-none transition-colors tracking-[0.5em] font-mono text-center font-bold"
                    placeholder="0000"
                    maxLength={4}
                  />
                </div>
                <p className="text-xs text-center text-gray-500 mt-2">
                  Un code (simulation: <span className="text-white font-mono">1234</span>) a été envoyé à {email}
                </p>
              </div>
            )}

            {error && (
              <div className="p-3 bg-red-900/20 border border-red-500/50 rounded text-red-200 text-xs text-center">
                {error}
              </div>
            )}

            <button 
              type="submit"
              disabled={loading}
              className="w-full py-3 mt-4 bg-fpv-accent text-black font-bold uppercase tracking-widest rounded hover:bg-white transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center relative overflow-hidden group"
            >
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
              <span className="relative">
                {loading ? 'Traitement...' : (
                  mode === 'LOGIN' ? 'Connexion' : (mode === 'REGISTER' ? 'Recevoir Code' : 'Valider')
                )}
              </span>
            </button>
          </form>

          <div className="mt-6 text-center space-y-2">
            {mode === 'LOGIN' ? (
              <p className="text-xs text-gray-400">
                Pas encore de compte ?{' '}
                <button onClick={() => setMode('REGISTER')} className="text-fpv-accent hover:underline font-bold">
                  S'INSCRIRE
                </button>
              </p>
            ) : mode === 'REGISTER' ? (
              <p className="text-xs text-gray-400">
                Déjà un compte ?{' '}
                <button onClick={() => setMode('LOGIN')} className="text-fpv-accent hover:underline font-bold">
                  SE CONNECTER
                </button>
              </p>
            ) : (
               <p className="text-xs text-gray-400">
                <button onClick={() => setMode('REGISTER')} className="text-gray-500 hover:text-white transition-colors">
                  ← Retour
                </button>
              </p>
            )}
          </div>

        </div>
        
        <div className="mt-8 text-center opacity-30">
          <p className="text-[10px] font-mono text-fpv-accent">SECURE CONNECTION // ENCRYPTED</p>
        </div>

      </div>
    </div>
  );
};

export default AuthScreen;