import { useState } from 'react'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ExternalLink, StickyNote, Search, FilterX } from 'lucide-react'
import { Button } from "@/components/ui/button"

export function ProblemTable({ problems, updateStatus, onOpenNotes }) {
    const [search, setSearch] = useState('');
    const [filterDifficulty, setFilterDifficulty] = useState('All');
    const [filterPattern, setFilterPattern] = useState('All');

    const patterns = ['All', ...new Set(problems.map(p => p.pattern))];

    const filteredProblems = problems.filter(p => {
        const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase());
        const matchesDifficulty = filterDifficulty === 'All' || p.difficulty === filterDifficulty;
        const matchesPattern = filterPattern === 'All' || p.pattern === filterPattern;
        return matchesSearch && matchesDifficulty && matchesPattern;
    });

    const getDifficultyColor = (diff) => {
        switch (diff) {
            case 'Easy': return 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20';
            case 'Medium': return 'text-amber-400 bg-amber-400/10 border-amber-400/20';
            case 'Hard': return 'text-rose-400 bg-rose-400/10 border-rose-400/20';
            default: return '';
        }
    };

    const clearFilters = () => {
        setSearch('');
        setFilterDifficulty('All');
        setFilterPattern('All');
    };

    return (
        <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="relative md:col-span-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-500" />
                    <Input
                        placeholder="Search problems..."
                        className="pl-10 bg-slate-900 border-slate-800 text-white focus:ring-cyan-500/50"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>
                <Select value={filterDifficulty} onValueChange={setFilterDifficulty}>
                    <SelectTrigger className="bg-slate-900 border-slate-800 text-white">
                        <SelectValue placeholder="Difficulty" />
                    </SelectTrigger>
                    <SelectContent className="bg-slate-900 border-slate-800 text-white">
                        <SelectItem value="All">All Difficulties</SelectItem>
                        <SelectItem value="Easy">Easy</SelectItem>
                        <SelectItem value="Medium">Medium</SelectItem>
                        <SelectItem value="Hard">Hard</SelectItem>
                    </SelectContent>
                </Select>
                <Select value={filterPattern} onValueChange={setFilterPattern}>
                    <SelectTrigger className="bg-slate-900 border-slate-800 text-white">
                        <SelectValue placeholder="Pattern" />
                    </SelectTrigger>
                    <SelectContent className="bg-slate-900 border-slate-800 text-white max-h-[300px]">
                        {patterns.map(p => (
                            <SelectItem key={p} value={p}>{p}</SelectItem>
                        ))}
                    </SelectContent>
                </Select>
                <Button
                    variant="outline"
                    onClick={clearFilters}
                    className="border-slate-800 text-slate-400 hover:text-white hover:bg-slate-800"
                >
                    <FilterX className="w-4 h-4 mr-2" />
                    Clear
                </Button>
            </div>

            <div className="relative border border-slate-800 rounded-2xl overflow-hidden bg-slate-900/50 backdrop-blur-sm shadow-2xl">
                <div className="overflow-x-auto custom-scrollbar">
                    <Table>
                        <TableHeader className="bg-slate-900/80">
                            <TableRow className="border-slate-800 hover:bg-transparent">
                                <TableHead className="w-14 sm:w-16 text-center text-slate-500 font-bold uppercase text-[9px] sm:text-[10px] tracking-widest">Status</TableHead>
                                <TableHead className="text-slate-500 font-bold uppercase text-[9px] sm:text-[10px] tracking-widest">Problem</TableHead>
                                <TableHead className="hidden sm:table-cell text-slate-500 font-bold uppercase text-[9px] sm:text-[10px] tracking-widest">Pattern</TableHead>
                                <TableHead className="text-slate-500 font-bold uppercase text-[9px] sm:text-[10px] tracking-widest">Difficulty</TableHead>
                                <TableHead className="text-right text-slate-500 font-bold uppercase text-[9px] sm:text-[10px] tracking-widest px-4 sm:px-6">Notes</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {filteredProblems.length > 0 ? (
                                filteredProblems.map((prob) => (
                                    <TableRow key={prob.id} className="border-slate-800/50 hover:bg-slate-800/30 transition-colors group">
                                        <TableCell className="text-center">
                                            <div className="flex justify-center">
                                                <Checkbox
                                                    checked={prob.status === 'Solved'}
                                                    onCheckedChange={(checked) => updateStatus(prob.id, checked ? 'Solved' : 'To-Do')}
                                                    className="border-slate-600 data-[state=checked]:bg-cyan-500 data-[state=checked]:border-cyan-500 rounded-md w-4 h-4 sm:w-5 sm:h-5"
                                                />
                                            </div>
                                        </TableCell>
                                        <TableCell className="font-semibold text-slate-200">
                                            <div className="flex items-center gap-2 sm:gap-3">
                                                <div className="flex flex-col">
                                                    <span className={`text-xs sm:text-base ${prob.status === 'Solved' ? 'line-through opacity-50 text-slate-500' : ''}`}>
                                                        {prob.name}
                                                    </span>
                                                    <span className="sm:hidden text-[9px] text-slate-500 font-bold uppercase tracking-tighter">
                                                        {prob.pattern}
                                                    </span>
                                                </div>
                                                <a
                                                    href={prob.link}
                                                    target="_blank"
                                                    rel="noreferrer"
                                                    className="text-slate-600 hover:text-cyan-400 transition-colors opacity-0 group-hover:opacity-100 hidden sm:block"
                                                >
                                                    <ExternalLink className="w-4 h-4" />
                                                </a>
                                                <a
                                                    href={prob.link}
                                                    target="_blank"
                                                    rel="noreferrer"
                                                    className="sm:hidden text-cyan-500/50"
                                                >
                                                    <ExternalLink className="w-3 h-3" />
                                                </a>
                                            </div>
                                        </TableCell>
                                        <TableCell className="hidden sm:table-cell">
                                            <Badge variant="outline" className="text-[10px] uppercase tracking-tighter text-slate-500 border-slate-800 bg-slate-900/50 font-bold px-2 whitespace-nowrap">
                                                {prob.pattern}
                                            </Badge>
                                        </TableCell>
                                        <TableCell>
                                            <span className={`text-[8px] sm:text-[10px] font-black uppercase px-2 py-0.5 rounded-full border tracking-wide whitespace-nowrap ${getDifficultyColor(prob.difficulty)}`}>
                                                {prob.difficulty}
                                            </span>
                                        </TableCell>
                                        <TableCell className="text-right px-4 sm:px-6">
                                            <Button
                                                variant="ghost"
                                                size="sm"
                                                onClick={() => onOpenNotes(prob)}
                                                className={`h-7 w-7 sm:h-8 sm:w-8 p-0 rounded-lg transition-all ${prob.notes ? 'text-cyan-400 bg-cyan-400/10' : 'text-slate-500 hover:text-cyan-400 hover:bg-cyan-400/10'}`}
                                            >
                                                <StickyNote className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                                            </Button>
                                        </TableCell>
                                    </TableRow>
                                ))
                            ) : (
                                <TableRow>
                                    <TableCell colSpan={5} className="h-32 text-center text-slate-500">
                                        No problems found matching your criteria.
                                    </TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </div>
            </div>
        </div>
    );
}
