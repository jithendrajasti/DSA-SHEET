import { Card, CardContent } from "@/components/ui/card"

export function ProgressHeader({ stats }) {
    const percentage = Math.round((stats.solved / stats.total) * 100) || 0;
    const radius = 36;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (percentage / 100) * circumference;

    return (
        <Card className="bg-slate-900 border-slate-800 shadow-xl overflow-hidden mb-8 border-t-4 border-t-cyan-500/50">
            <CardContent className="p-5 md:p-8 flex flex-col lg:flex-row items-center justify-between gap-6 md:gap-8">
                <div className="flex flex-col sm:flex-row items-center gap-6 md:gap-8">
                    <div className="relative w-28 h-28 sm:w-32 sm:h-32 flex-shrink-0">
                        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 128 128">
                            <circle
                                cx="64"
                                cy="64"
                                r={radius}
                                className="stroke-slate-800 fill-none"
                                strokeWidth="8"
                            />
                            <circle
                                cx="64"
                                cy="64"
                                r={radius}
                                className="stroke-cyan-500 fill-none transition-stroke duration-1000 ease-out"
                                strokeWidth="8"
                                strokeDasharray={circumference}
                                strokeDashoffset={offset}
                                strokeLinecap="round"
                            />
                        </svg>
                        <div className="absolute inset-0 flex flex-col items-center justify-center">
                            <span className="text-2xl sm:text-3xl font-extrabold text-white tracking-tighter leading-none">{percentage}%</span>
                            <span className="text-[9px] sm:text-[10px] text-slate-500 uppercase font-bold tracking-widest mt-1">Overall</span>
                        </div>
                    </div>
                    <div className="text-center sm:text-left">
                        <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight leading-tight">Mastery Progress</h2>
                        <p className="text-slate-400 text-xs sm:text-sm font-medium mt-1">
                            Solved <span className="text-cyan-400 font-bold">{stats.solved}</span> / {stats.total} challenges.
                        </p>
                    </div>
                </div>

                <div className="grid grid-cols-3 sm:grid-cols-3 gap-2 sm:gap-3 w-full lg:w-auto">
                    {Object.entries(stats.breakdown).map(([difficulty, { solved, total }]) => {
                        const colors = {
                            Easy: "from-emerald-500/10 to-emerald-500/5 text-emerald-400 border-emerald-500/20",
                            Medium: "from-amber-500/10 to-amber-500/5 text-amber-400 border-amber-500/20",
                            Hard: "from-rose-500/10 to-rose-500/5 text-rose-400 border-rose-500/20"
                        };
                        return (
                            <div key={difficulty} className={`px-2 py-3 sm:px-5 sm:py-4 rounded-xl sm:rounded-2xl border bg-gradient-to-br ${colors[difficulty]} flex flex-col items-center min-w-0 sm:min-w-[120px] shadow-lg`}>
                                <span className="text-[8px] sm:text-[10px] uppercase tracking-[0.1em] sm:tracking-[0.2em] font-black opacity-60 mb-1 sm:mb-2">{difficulty}</span>
                                <div className="flex items-baseline gap-0.5 sm:gap-1">
                                    <span className="text-base sm:text-2xl font-black tracking-tighter">{solved}</span>
                                    <span className="text-[9px] sm:text-xs opacity-40 font-bold">/{total}</span>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </CardContent>
        </Card>
    );
}
