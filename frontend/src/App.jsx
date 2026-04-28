import { useState, useEffect } from 'react';
import axios from 'axios';
import { Sparkles, Loader2, User, Sword, BookOpen, Trash2, Plus, Clock } from 'lucide-react';

function App() {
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
      const response = await axios.post('http://localhost:8000/api/generate-npc', {
        prompt: prompt,
      });

      // Tambah ID unik
      const npcWithId = {
        ...response.data,
        id: Date.now()
      };

      setNpcData(npcWithId);
      setNpcHistory([...npcHistory, npcWithId]);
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
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-teal-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-12">
        {/* Header Section */}
        <header className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Sparkles className="w-8 h-8 text-cyan-400" />
            <h1 className="text-4xl md:text-5xl font-black text-white">
              NPC & Game Lore Forge
            </h1>
            <Sparkles className="w-8 h-8 text-cyan-400" />
          </div>
          <p className="text-slate-300 text-base md:text-lg max-w-2xl mx-auto mb-8">
            Craft immersive characters with AI. Generate detailed NPC profiles with backstories, personality traits, and AI-generated artwork in seconds.
          </p>

          {/* Generate Form */}
          <form onSubmit={generateNPC} className="max-w-2xl mx-auto">
            <div className="flex gap-3">
              <input
                type="text"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Describe your character: e.g., 'A mysterious elf rogue with a hidden past...'"
                className="flex-1 px-6 py-3 bg-slate-800 border border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 text-white placeholder-slate-500"
                disabled={isLoading}
              />
              <button
                type="submit"
                disabled={isLoading || !prompt.trim()}
                className="px-8 py-3 bg-gradient-to-r from-cyan-500 to-teal-500 hover:from-cyan-600 hover:to-teal-600 disabled:opacity-50 text-white font-semibold rounded-lg transition-all flex items-center gap-2"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Plus className="w-5 h-5" />
                    Generate
                  </>
                )}
              </button>
            </div>
          </form>
        </header>

        {/* Stats Bar */}
        {npcData && (
          <div className="flex justify-between items-center px-6 py-4 bg-slate-800/50 backdrop-blur-sm rounded-lg border border-slate-700/50 mb-8">
            <div className="flex items-center gap-6">
              <div>
                <p className="text-slate-400 text-sm uppercase tracking-wide font-semibold">Total Characters</p>
                <p className="text-3xl font-bold text-cyan-400">{npcHistory.length}</p>
              </div>
            </div>
            <button
              onClick={() => {
                setNpcHistory([]);
                setNpcData(null);
                localStorage.removeItem('npcHistory');
              }}
              className="px-4 py-2 bg-red-500/20 hover:bg-red-500/30 border border-red-500/50 text-red-300 rounded-lg transition-all flex items-center gap-2 font-medium"
            >
              <Trash2 className="w-4 h-4" />
              Clear All
            </button>
          </div>
        )}

        {error && (
          <div className="max-w-6xl mx-auto mb-8 p-4 bg-red-500/20 border border-red-500/50 text-red-200 rounded-lg">
            <p className="font-semibold">{error}</p>
          </div>
        )}

        {/* Main Content - Character Card + History */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Character Card */}
          <div className="lg:col-span-3">
            {npcData ? (
              <div className="bg-slate-800/50 border border-slate-700/50 rounded-xl overflow-hidden shadow-xl">
                <div className="grid md:grid-cols-2 gap-0">
                  {/* Image Side */}
                  {npcData.image_url && (
                    <div className="relative bg-slate-900 w-full h-96">
                      {imageLoading && (
                        <div className="absolute inset-0 bg-slate-900 flex items-center justify-center z-10">
                          <Loader2 className="w-8 h-8 animate-spin text-cyan-400" />
                        </div>
                      )}
                      <img
                        src={npcData.image_url}
                        alt={npcData.nama}
                        onLoad={() => setImageLoading(false)}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}

                  {/* Info Side */}
                  <div className="p-8 flex flex-col justify-between">
                    <div className="space-y-6">
                      <div>
                        <h3 className="text-3xl font-bold mb-4">{npcData.nama}</h3>
                        <div className="h-0.5 w-12 bg-gradient-to-r from-cyan-500 to-teal-500 rounded-full"></div>
                      </div>

                      {/* Personality */}
                      <div className="flex items-start gap-3 p-4 bg-slate-700/30 rounded-lg border border-slate-600/30">
                        <User className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5" />
                        <div>
                          <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest">Personality</p>
                          <p className="text-white font-semibold mt-1">{npcData.sifat}</p>
                        </div>
                      </div>

                      {/* Weapon */}
                      <div className="flex items-start gap-3 p-4 bg-slate-700/30 rounded-lg border border-slate-600/30">
                        <Sword className="w-5 h-5 text-teal-400 flex-shrink-0 mt-0.5" />
                        <div>
                          <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest">Weapon</p>
                          <p className="text-white font-semibold mt-1">{npcData.senjata}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Backstory Below */}
                <div className="border-t border-slate-700/50 p-8">
                  <h4 className="text-sm font-semibold text-slate-400 mb-3 uppercase tracking-widest">Backstory</h4>
                  <p className="text-slate-300 leading-relaxed">{npcData.latar_belakang}</p>
                </div>
              </div>
            ) : (
              <div className="bg-slate-800/30 border-2 border-dashed border-slate-700 rounded-xl p-12 text-center">
                <BookOpen className="w-16 h-16 text-slate-600 mx-auto mb-4" />
                <p className="text-slate-400">Generate your first NPC to get started!</p>
              </div>
            )}
          </div>

          {/* Sidebar - History */}
          <div className="lg:col-span-1">
            <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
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
                      <p className="font-semibold text-sm truncate">{npc.nama}</p>
                      <p className="text-xs text-slate-400 truncate">
                        {npc.sifat}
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

        {/* Character Archive */}
        {npcHistory.length > 1 && npcData && (
          <div className="mt-12">
            <div className="flex items-center gap-3 mb-6">
              <BookOpen className="w-6 h-6 text-cyan-400" />
              <h3 className="text-2xl font-bold text-white">Character Archive</h3>
              <span className="ml-2 px-3 py-1 bg-cyan-500/20 text-cyan-300 rounded-full text-sm font-semibold border border-cyan-500/30">
                {npcHistory.length}
              </span>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {npcHistory.map((npc, idx) => (
                <div
                  key={npc.id}
                  onClick={() => setNpcData(npc)}
                  className={`group relative cursor-pointer overflow-hidden rounded-lg transition-all duration-300 ${
                    npcData.id === npc.id
                      ? 'ring-2 ring-cyan-500 shadow-lg shadow-cyan-500/20'
                      : 'hover:ring-2 hover:ring-cyan-400/50'
                  }`}
                >
                  <div className={`absolute inset-0 transition-all duration-300 ${
                    npcData.id === npc.id
                      ? 'bg-gradient-to-br from-cyan-600/50 to-teal-600/50'
                      : 'bg-slate-700/30 group-hover:bg-slate-600/40'
                  }`}></div>
                  
                  <div className="relative p-4 backdrop-blur-sm border border-slate-600/30 rounded-lg">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1">
                        <p className="font-bold text-white text-sm truncate">{idx + 1}. {npc.nama}</p>
                        <p className="text-xs text-slate-300 line-clamp-1">{npc.sifat}</p>
                      </div>
                      {npcData.id === npc.id && (
                        <div className="ml-2 px-2 py-1 bg-cyan-500/30 rounded text-xs font-bold text-cyan-200">
                          Active
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
