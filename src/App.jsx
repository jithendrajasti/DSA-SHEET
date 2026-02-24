import { useState } from 'react'
import { ProgressHeader } from './components/ProgressHeader'
import { ProblemTable } from './components/ProblemTable'
import { NotesDialog } from './components/NotesDialog'
import { useProgress } from './hooks/useProgress'
import problemsData from './data/problems.json'
import { Layout } from 'lucide-react'

function App() {
  const { problems, updateStatus, updateNotes, stats } = useProgress(problemsData);
  const [selectedProblem, setSelectedProblem] = useState(null);
  const [isNotesOpen, setIsNotesOpen] = useState(false);

  const handleOpenNotes = (problem) => {
    setSelectedProblem(problem);
    setIsNotesOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#020617] text-slate-200 selection:bg-cyan-500/30 selection:text-cyan-200">
      <div className="max-w-7xl mx-auto px-4 py-8 md:py-12 md:px-8">
        <header className="mb-8 md:mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 sm:gap-3 mb-2">
              <div className="p-1.5 sm:p-2 bg-cyan-500/10 rounded-lg">
                <Layout className="w-4 h-4 sm:w-5 sm:h-5 text-cyan-500" />
              </div>
              <span className="text-[10px] sm:text-xs font-black uppercase tracking-[0.2em] sm:tracking-[0.3em] text-cyan-500/80">Premium DSA Tracking</span>
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tighter text-white">
              Jithendra's <span className="text-cyan-500">sheet</span>
            </h1>
            <p className="mt-2 sm:mt-3 text-slate-400 text-xs sm:text-sm md:text-base font-medium max-w-xl leading-relaxed">
              Track your journey through 250+ curated DSA challenges. Precision data for C++ developers aiming for top-tier performance.
            </p>
          </div>
          <div className="flex justify-between md:block text-right border-t border-slate-900 md:border-none pt-4 md:pt-0">
            <div>
              <div className="text-[9px] sm:text-[10px] font-black uppercase tracking-widest text-slate-600 mb-0.5 sm:mb-1">Last Synced</div>
              <div className="text-[10px] sm:text-xs font-bold text-slate-400">Local Browser Storage</div>
            </div>
          </div>
        </header>

        <ProgressHeader stats={stats} />

        <main className="mt-16">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-sm font-black uppercase tracking-widest text-slate-500">Challenge Index</h3>
          </div>
          <ProblemTable
            problems={problems}
            updateStatus={updateStatus}
            onOpenNotes={handleOpenNotes}
          />
        </main>

        <footer className="mt-24 py-12 border-t border-slate-900 flex flex-col items-center gap-4">
          <div className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-700">DSA Progress Tracker v4.0</div>
          <p className="text-xs text-slate-500 font-medium">Built with React, Tailwind CSS v4, and Shadcn UI Canary</p>
        </footer>

        <NotesDialog
          problem={selectedProblem}
          open={isNotesOpen}
          onOpenChange={setIsNotesOpen}
          onSave={updateNotes}
        />
      </div>
    </div>
  )
}

export default App
