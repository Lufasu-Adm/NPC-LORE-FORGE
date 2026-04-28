import { useState, useEffect } from 'react';
import axios from 'axios';
import { Sparkles, Loader2, User, Sword, BookOpen, Trash2, Plus, Clock, ArrowLeft, Wand2 } from 'lucide-react';

export default function GeneratorPage({ onBackToHome }) {
  const [prompt, setPrompt] = useState('');
  const [npcData, setNpcData] = useState(null);
  const [npcHistory, setNpcHistory] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [imageLoading, setImageLoading] = useState(true);
  const [error, setError] = useState(null);

  // Load saved NPC history dari localStorage
  useEffect(() => {
    const savedHistory = localStorage.getItem('npcHistory');
    if (savedHistory) {
      try {
        const history = JSON.parse(savedHistory);
        setNpcHistory(history);
        if (history.length > 0) {
          setNpcData(history[history.length - 1]);
        }
      } catch (e) {
        console.error('Error loading saved history:', e);
      }
    }
  }, []);

  // Save NPC history ke localStorage setiap kali berubah
  useEffect(() => {
    if (npcHistory.length > 0) {
      localStorage.setItem('npcHistory', JSON.stringify(npcHistory));
    }
  }, [npcHistory]);

  // Reset image loading saat NPC data berubah
  useEffect(() => {
    setImageLoading(true);
  }, [npcData?.id]);

  const generateNPC = async (e) => {
    e.preventDefault();
    if (!prompt.trim()) return;

    setIsLoading(true);
    setError(null);
    setNpcData(null);

    try {
      const response = await axios.post('http://localhost:8000/generate', {
        prompt: prompt,
      });

      setNpcData(response.data);
      setNpcHistory([...npcHistory, response.data]);
      setPrompt('');
    } catch (err) {
      setError(
        err.response?.data?.detail ||
          err.message ||
          'Failed to generate NPC. Please try again.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  const deleteNPC = (id) => {
    const newHistory = npcHistory.filter((npc) => npc.id !== id);
    setNpcHistory(newHistory);
    if (npcData?.id === id) {
      setNpcData(newHistory.length > 0 ? newHistory[newHistory.length - 1] : null);
    }
  };

  const selectNPC = (npc) => {
    setNpcData(npc);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-900 to-slate-800 text-slate-100">
      {/* Header */}
      <header className="border-b border-slate-700/30 bg-slate-900/80 backdrop-blur-sm sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={onBackToHome}
              className="p-2 hover:bg-slate-800 rounded-lg transition-colors"
              title="Back to home"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2">
              <Sparkles className="w-6 h-6 text-cyan-400" />
              <h1 className="text-2xl font-bold">NPC Generator</h1>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Generator Section */}
          <div className="lg:col-span-2 space-y-6">
            {/* Input Form */}
            <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6 space-y-4">
              <h2 className="text-xl font-semibold flex items-center gap-2">
                <Wand2 className="w-5 h-5 text-cyan-400" />
                Create New NPC
              </h2>
              <form onSubmit={generateNPC} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2 text-slate-300">
                    Describe your NPC
                  </label>
                  <textarea
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder="E.g., A mysterious elf wizard from the northern mountains with a dark past..."
                    className="w-full bg-slate-900 border border-slate-600 rounded-lg px-4 py-3 text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent resize-none"
                    rows="4"
                    disabled={isLoading}
                  />
                </div>
                <button
                  type="submit"
                  disabled={isLoading || !prompt.trim()}
                  className="w-full bg-gradient-to-r from-cyan-500 to-teal-500 hover:from-cyan-600 hover:to-teal-600 disabled:opacity-50 disabled:cursor-not-allowed text-slate-900 font-semibold py-3 rounded-lg transition-all duration-300 flex items-center justify-center gap-2"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Generating...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-5 h-5" />
                      Generate NPC
                    </>
                  )}
                </button>
              </form>

              {error && (
                <div className="bg-red-500/20 border border-red-500/50 rounded-lg p-4 text-red-200">
                  <p className="font-semibold">Error</p>
                  <p className="text-sm">{error}</p>
                </div>
              )}
            </div>

            {/* Generated NPC Card */}
            {npcData && (
              <div className="bg-gradient-to-br from-slate-800/80 to-slate-900 border border-cyan-500/30 rounded-xl overflow-hidden shadow-xl">
                {/* Header */}
                <div className="bg-gradient-to-r from-cyan-500/20 to-teal-500/20 border-b border-cyan-500/30 p-6">
                  <h3 className="text-2xl font-bold mb-2">{npcData.name}</h3>
                  <p className="text-cyan-400 font-semibold">{npcData.character_class} • {npcData.race}</p>
                </div>

                {/* Content */}
                <div className="p-6 space-y-6">
                  {/* Image */}
                  {npcData.image_url && (
                    <div className="relative rounded-lg overflow-hidden bg-slate-900 aspect-video">
                      {imageLoading && (
                        <div className="absolute inset-0 bg-slate-900 flex items-center justify-center">
                          <Loader2 className="w-8 h-8 animate-spin text-cyan-400" />
                        </div>
                      )}
                      <img
                        src={npcData.image_url}
                        alt={npcData.name}
                        onLoad={() => setImageLoading(false)}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}

                  {/* Description */}
                  <div>
                    <h4 className="text-sm font-semibold text-slate-400 mb-2">Background</h4>
                    <p className="text-slate-300 leading-relaxed">{npcData.backstory}</p>
                  </div>

                  {/* Personality */}
                  <div>
                    <h4 className="text-sm font-semibold text-slate-400 mb-2">Personality</h4>
                    <p className="text-slate-300 leading-relaxed">{npcData.personality}</p>
                  </div>

                  {/* Stats Grid */}
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {npcData.stats && Object.entries(npcData.stats).map(([key, value]) => (
                      <div key={key} className="bg-slate-900/50 border border-slate-700 rounded-lg p-4">
                        <p className="text-xs font-semibold text-slate-400 uppercase">{key}</p>
                        <p className="text-2xl font-bold text-cyan-400 mt-1">{value}</p>
                      </div>
                    ))}
                  </div>

                  {/* Skills */}
                  {npcData.skills && npcData.skills.length > 0 && (
                    <div>
                      <h4 className="text-sm font-semibold text-slate-400 mb-3">Skills</h4>
                      <div className="flex flex-wrap gap-2">
                        {npcData.skills.map((skill, idx) => (
                          <span key={idx} className="bg-cyan-500/20 text-cyan-300 px-3 py-1 rounded-full text-sm font-medium border border-cyan-500/30">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}

            {!npcData && !isLoading && (
              <div className="bg-slate-800/30 border-2 border-dashed border-slate-700 rounded-xl p-12 text-center">
                <BookOpen className="w-16 h-16 text-slate-600 mx-auto mb-4" />
                <p className="text-slate-400">Generate your first NPC to get started!</p>
              </div>
            )}
          </div>

          {/* Sidebar - History */}
          <div className="lg:col-span-1">
            <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6 sticky top-24">
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <Clock className="w-5 h-5 text-cyan-400" />
                Recent NPCs
              </h3>

              {npcHistory.length > 0 ? (
                <div className="space-y-2 max-h-96 overflow-y-auto">
                  {[...npcHistory].reverse().map((npc) => (
                    <div
                      key={npc.id}
                      onClick={() => selectNPC(npc)}
                      className={`p-4 rounded-lg cursor-pointer transition-all duration-300 border ${
                        npcData?.id === npc.id
                          ? 'bg-cyan-500/20 border-cyan-500/50'
                          : 'bg-slate-700/30 border-slate-600 hover:bg-slate-700/50'
                      }`}
                    >
                      <p className="font-semibold text-sm truncate">{npc.name}</p>
                      <p className="text-xs text-slate-400 truncate">
                        {npc.character_class} • {npc.race}
                      </p>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          deleteNPC(npc.id);
                        }}
                        className="mt-2 w-full text-xs py-1 text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded transition-colors flex items-center justify-center gap-1"
                      >
                        <Trash2 className="w-3 h-3" />
                        Delete
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <User className="w-8 h-8 text-slate-600 mx-auto mb-2" />
                  <p className="text-slate-400 text-sm">No NPCs yet</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
