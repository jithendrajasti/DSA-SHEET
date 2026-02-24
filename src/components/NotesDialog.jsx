import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { useState, useEffect } from "react"
import { Code2, Copy, Trash2, CheckCircle2 } from 'lucide-react'

export function NotesDialog({ problem, open, onOpenChange, onSave }) {
    const [notes, setNotes] = useState("");
    const [copied, setCopied] = useState(false);

    useEffect(() => {
        if (problem) setNotes(problem.notes || "");
    }, [problem]);

    const handleSave = () => {
        onSave(problem.id, notes);
        onOpenChange(false);
    };

    const copyToClipboard = () => {
        navigator.clipboard.writeText(notes);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const clearNotes = () => {
        if (window.confirm("Are you sure you want to clear these notes?")) {
            setNotes("");
        }
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="bg-slate-950 border-slate-800 text-white max-w-4xl w-[95vw] sm:w-[85vw] h-[90vh] sm:h-[85vh] flex flex-col p-0 overflow-hidden shadow-2xl rounded-2xl border-t-2 border-t-cyan-500/30">
                <DialogHeader className="p-4 sm:p-8 border-b border-slate-800 flex-shrink-0 bg-slate-900/50">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="flex items-center gap-3 sm: gap-4">
                            <div className="p-2 sm:p-3 bg-cyan-500/10 rounded-xl">
                                <Code2 className="w-5 h-5 sm:w-6 sm:h-6 text-cyan-500" />
                            </div>
                            <div>
                                <DialogTitle className="text-lg sm:text-2xl font-black tracking-tight text-white mb-0.5 sm:mb-1">
                                    Mastery Notes
                                </DialogTitle>
                                <div className="flex items-center gap-2">
                                    <span className="text-[10px] sm:text-xs font-bold uppercase tracking-widest text-slate-500">Problem:</span>
                                    <span className="text-[10px] sm:text-xs font-bold text-cyan-400 truncate max-w-[150px] sm:max-w-[400px]">{problem?.name}</span>
                                </div>
                            </div>
                        </div>
                        <div className="flex items-center gap-2">
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={copyToClipboard}
                                className="h-8 sm:h-9 border-slate-800 bg-slate-900 border-slate-800 text-slate-400 hover:text-cyan-400 hover:bg-slate-800 rounded-lg text-xs font-bold"
                            >
                                {copied ? <CheckCircle2 className="w-3.5 h-3.5 mr-2 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 mr-2" />}
                                {copied ? "Copied" : "Copy Code"}
                            </Button>
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={clearNotes}
                                className="h-8 sm:h-9 text-slate-400 hover:text-rose-400 hover:bg-rose-400/10 border-slate-800 bg-slate-900 rounded-lg text-xs font-bold"
                            >
                                <Trash2 className="w-3.5 h-3.5 mr-2" />
                                Clear
                            </Button>
                        </div>
                    </div>
                </DialogHeader>

                <div className="flex-1 p-4 sm:p-8 overflow-hidden flex flex-col space-y-4">
                    <div className="flex items-center justify-between">
                        <h3 className="text-[10px] sm:text-xs font-black uppercase tracking-[0.2em] text-slate-600">Implementation Details</h3>
                        <span className="text-[9px] sm:text-[10px] text-slate-500 font-medium">Auto-saved to local storage</span>
                    </div>
                    <div className="flex-1 relative group">
                        <div className="absolute -inset-0.5 bg-gradient-to-b from-cyan-500/20 to-transparent rounded-xl opacity-0 group-focus-within:opacity-100 transition-opacity duration-500 pointer-events-none" />
                        <textarea
                            className="relative w-full h-full p-4 sm:p-6 bg-slate-900/50 border border-slate-800 rounded-xl font-mono text-sm text-cyan-50 focus:outline-none focus:border-cyan-500/50 transition-all resize-none shadow-inner custom-scrollbar"
                            placeholder="// Paste your high-performance C++ solution or logic here...
// 
// Optimal Approach:
// - Time: O(N)
// - Space: O(1)
"
                            value={notes}
                            onChange={(e) => setNotes(e.target.value)}
                            spellCheck={false}
                        />
                    </div>
                </div>

                <div className="p-4 sm:p-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 bg-slate-900/30 flex-shrink-0">
                    <p className="hidden sm:block text-[10px] text-slate-600 font-bold max-w-xs uppercase tracking-wide leading-relaxed">
                        Your notes are stored locally in your browser and will persist across sessions.
                    </p>
                    <div className="flex w-full sm:w-auto gap-3 sm:gap-4">
                        <Button
                            variant="ghost"
                            onClick={() => onOpenChange(false)}
                            className="flex-1 sm:flex-none text-slate-500 hover:text-white hover:bg-slate-800 font-bold px-6 rounded-xl text-xs sm:text-sm"
                        >
                            Cancel
                        </Button>
                        <Button
                            className="flex-[2] sm:flex-none bg-cyan-600 hover:bg-cyan-500 text-white font-black px-8 sm:px-10 rounded-xl shadow-lg shadow-cyan-900/20 transition-all active:scale-95 border-b-2 border-cyan-800 text-xs sm:text-sm"
                            onClick={handleSave}
                        >
                            Save Implementation
                        </Button>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
}
