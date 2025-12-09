import React from 'react';
import { DroneBuild, GroundingChunk } from '../types';
import { PropellerIcon, ChipIcon, BatteryIcon, CameraIcon } from './Icons';

interface BuildResultProps {
  data: DroneBuild;
  sources: GroundingChunk[];
}

const BuildResult: React.FC<BuildResultProps> = ({ data, sources }) => {
  const getIcon = (category: string) => {
    const lower = category.toLowerCase();
    if (lower.includes('moteur') || lower.includes('hélice')) return <PropellerIcon className="w-5 h-5" />;
    if (lower.includes('batterie')) return <BatteryIcon className="w-5 h-5" />;
    if (lower.includes('caméra') || lower.includes('vtx')) return <CameraIcon className="w-5 h-5" />;
    return <ChipIcon className="w-5 h-5" />;
  };

  return (
    <div className="w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6 animate-fade-in-up">
      
      {/* Main Analysis Column */}
      <div className="lg:col-span-2 space-y-6">
        {/* Header Card */}
        <div className="glass-panel p-6 rounded-xl border-l-4 border-fpv-accent relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <PropellerIcon className="w-32 h-32 text-fpv-accent" />
          </div>
          <h2 className="text-3xl font-display font-bold text-fpv-accent mb-2 uppercase tracking-wider">
            {data.title}
          </h2>
          <p className="text-gray-300 text-lg mb-4 font-light leading-relaxed">
            {data.description}
          </p>
          <div className="inline-flex items-center px-4 py-2 rounded bg-fpv-panel border border-fpv-success/30 text-fpv-success font-mono">
            <span className="mr-2">ESTIMATION:</span> {data.estimatedPrice}
          </div>
        </div>

        {/* Components List */}
        <div className="space-y-4">
          <h3 className="text-xl font-display text-white border-b border-gray-800 pb-2">
            CONFIGURATION RECOMMANDÉE
          </h3>
          <div className="grid gap-4">
            {data.components.map((comp, idx) => (
              <div key={idx} className="glass-panel p-4 rounded-lg flex items-start gap-4 hover:border-fpv-accent/50 transition-colors">
                <div className="p-2 bg-fpv-dark rounded-md text-fpv-accent">
                  {getIcon(comp.category)}
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-start mb-1">
                    <span className="text-xs font-mono text-gray-500 uppercase tracking-widest">{comp.category}</span>
                  </div>
                  <h4 className="text-lg font-bold text-white mb-1">{comp.name}</h4>
                  <p className="text-sm text-gray-400 border-l-2 border-gray-700 pl-2">
                    {comp.reason}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Sidebar Column */}
      <div className="space-y-6">
        
        {/* BNF Options */}
        <div className="glass-panel p-6 rounded-xl">
          <h3 className="text-lg font-display text-fpv-secondary mb-4 flex items-center">
            <span className="w-2 h-2 bg-fpv-secondary rounded-full mr-2"></span>
            DRONES PRÊTS-À-VOLER (BNF)
          </h3>
          <ul className="space-y-3">
            {data.compatibleDrones.map((drone, idx) => (
              <li key={idx} className="bg-fpv-dark/50 p-3 rounded border border-gray-800 text-sm font-medium hover:text-fpv-secondary cursor-default transition-colors">
                {drone}
              </li>
            ))}
          </ul>
        </div>

        {/* Sources / Stores */}
        {sources.length > 0 && (
          <div className="glass-panel p-6 rounded-xl border border-fpv-success/20">
            <h3 className="text-lg font-display text-fpv-success mb-4 flex items-center">
              <span className="w-2 h-2 bg-fpv-success rounded-full mr-2"></span>
              SOURCES VÉRIFIÉES
            </h3>
            <div className="flex flex-col gap-2">
               {sources.map((source, idx) => {
                 if (!source.web?.uri) return null;
                 return (
                   <a 
                    key={idx}
                    href={source.web.uri}
                    target="_blank"
                    rel="noreferrer"
                    className="block text-xs text-gray-400 hover:text-white hover:underline truncate py-1 border-b border-gray-800 last:border-0"
                   >
                     {source.web.title || source.web.uri}
                   </a>
                 );
               })}
            </div>
            <div className="mt-4 pt-4 border-t border-gray-800 text-xs text-gray-500 text-center">
              Recherché sur: Studio Sport, DFR, LCE
            </div>
          </div>
        )}
      </div>

    </div>
  );
};

export default BuildResult;