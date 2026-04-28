import { Sparkles, Wand2, Users, BookOpen, Zap } from 'lucide-react';

export default function LandingPage({ onGetStarted }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-900 to-slate-800 text-slate-100 overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-teal-500/5 rounded-full blur-3xl"></div>
      </div>

      {/* Navigation */}
      <nav className="relative z-10 flex justify-between items-center px-6 md:px-12 py-6 border-b border-slate-700/30 backdrop-blur-sm">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-gradient-to-br from-cyan-400 to-teal-500 rounded-lg flex items-center justify-center">
            <Sparkles className="w-6 h-6 text-slate-900" />
          </div>
          <h1 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-teal-400 bg-clip-text text-transparent">
            NPC Lore Forge
          </h1>
        </div>
        <button
          onClick={onGetStarted}
          className="px-6 py-2 bg-gradient-to-r from-cyan-500 to-teal-500 hover:from-cyan-600 hover:to-teal-600 rounded-lg font-semibold transition-all duration-300 shadow-lg hover:shadow-xl hover:shadow-cyan-500/20"
        >
          Get Started
        </button>
      </nav>

      {/* Hero Section */}
      <section className="relative z-10 px-6 md:px-12 py-20 md:py-32 max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-5xl md:text-6xl font-bold leading-tight">
                Forge Your Game Lore
              </h2>
              <p className="text-xl text-slate-400">
                Create immersive NPCs and expand your game world's storytelling with AI-powered character generation.
              </p>
            </div>

            <p className="text-base text-slate-500 leading-relaxed max-w-lg">
              Bring your game worlds to life. Generate unique NPCs with rich backstories, personalities, and stat details. Transform game design with intelligent world-building.
            </p>

            <div className="flex gap-4 flex-wrap">
              <button
                onClick={onGetStarted}
                className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-teal-500 hover:from-cyan-600 hover:to-teal-600 rounded-lg font-semibold text-lg transition-all duration-300 shadow-xl hover:shadow-2xl hover:shadow-cyan-500/30 flex items-center gap-2"
              >
                <Wand2 className="w-5 h-5" />
                Start Generating
              </button>
              <button className="px-8 py-4 border-2 border-cyan-500/50 hover:border-cyan-400 rounded-lg font-semibold text-lg transition-all duration-300 hover:bg-cyan-500/5">
                Learn More
              </button>
            </div>
          </div>

          {/* Right Visual */}
          <div className="relative hidden md:block">
            <div className="relative w-full h-96">
              {/* Glowing card effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 to-teal-500/20 rounded-2xl blur-2xl"></div>
              <div className="absolute inset-0 bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl border border-cyan-500/20 p-6 flex flex-col items-center justify-center gap-6">
                <div className="w-32 h-40 bg-gradient-to-br from-cyan-400/20 to-teal-400/20 rounded-lg border border-cyan-400/30 flex items-center justify-center animate-pulse">
                  <Users className="w-16 h-16 text-cyan-400/60" />
                </div>
                <p className="text-sm text-slate-400 text-center">
                  AI-Generated NPC Characters
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="relative z-10 px-6 md:px-12 py-16 max-w-6xl mx-auto">
        <h3 className="text-4xl font-bold text-center mb-16">Why Choose NPC Lore Forge?</h3>
        <div className="grid md:grid-cols-3 gap-8">
          {/* Feature 1 */}
          <div className="bg-slate-800/50 border border-cyan-500/20 rounded-xl p-8 hover:border-cyan-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/10">
            <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-teal-500 rounded-lg flex items-center justify-center mb-6">
              <Wand2 className="w-6 h-6 text-slate-900" />
            </div>
            <h4 className="text-xl font-semibold mb-3">AI-Powered Generation</h4>
            <p className="text-slate-400">
              Generate unique, detailed NPCs with personalities, backgrounds, and stats powered by advanced AI.
            </p>
          </div>

          {/* Feature 2 */}
          <div className="bg-slate-800/50 border border-cyan-500/20 rounded-xl p-8 hover:border-cyan-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/10">
            <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-teal-500 rounded-lg flex items-center justify-center mb-6">
              <BookOpen className="w-6 h-6 text-slate-900" />
            </div>
            <h4 className="text-xl font-semibold mb-3">Rich Lore Creation</h4>
            <p className="text-slate-400">
              Build compelling narratives and interconnected stories for your game world and NPCs.
            </p>
          </div>

          {/* Feature 3 */}
          <div className="bg-slate-800/50 border border-cyan-500/20 rounded-xl p-8 hover:border-cyan-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/10">
            <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-teal-500 rounded-lg flex items-center justify-center mb-6">
              <Zap className="w-6 h-6 text-slate-900" />
            </div>
            <h4 className="text-xl font-semibold mb-3">Instant Results</h4>
            <p className="text-slate-400">
              Get results in seconds with no setup required. Save and manage your entire NPC collection.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative z-10 px-6 md:px-12 py-20 max-w-6xl mx-auto">
        <div className="bg-gradient-to-r from-cyan-500/10 to-teal-500/10 border border-cyan-500/30 rounded-2xl p-12 text-center space-y-6">
          <h3 className="text-3xl md:text-4xl font-bold">Ready to Create Your NPCs?</h3>
          <p className="text-lg text-slate-300 max-w-2xl mx-auto">
            Start generating unique characters for your game worlds today. It's fast, easy, and powered by AI.
          </p>
          <button
            onClick={onGetStarted}
            className="inline-block px-10 py-4 bg-gradient-to-r from-cyan-500 to-teal-500 hover:from-cyan-600 hover:to-teal-600 rounded-lg font-semibold text-lg transition-all duration-300 shadow-xl hover:shadow-2xl hover:shadow-cyan-500/30"
          >
            Get Started Now
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 px-6 md:px-12 py-8 border-t border-slate-700/30 text-center text-slate-500 backdrop-blur-sm">
        <p>© 2024 NPC Lore Forge. Forge your legends.</p>
      </footer>
    </div>
  );
}
