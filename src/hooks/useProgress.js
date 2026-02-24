import { useState, useEffect } from 'react';

const STORAGE_KEY = 'dsa-progress-tracker';

export function useProgress(initialProblems) {
    const [problems, setProblems] = useState(() => {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
            try {
                const parsed = JSON.parse(saved);
                // Merge saved progress with initial problems to handle potential data updates
                return initialProblems.map(prob => {
                    const savedProb = parsed.find(p => p.id === prob.id);
                    return savedProb ? { ...prob, status: savedProb.status, notes: savedProb.notes || '' } : { ...prob, notes: '' };
                });
            } catch (e) {
                console.error('Failed to parse saved progress', e);
                return initialProblems.map(p => ({ ...p, notes: '' }));
            }
        }
        return initialProblems.map(p => ({ ...p, notes: '' }));
    });

    useEffect(() => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(problems));
    }, [problems]);

    const updateStatus = (id, status) => {
        setProblems(prev => prev.map(p => p.id === id ? { ...p, status } : p));
    };

    const updateNotes = (id, notes) => {
        setProblems(prev => prev.map(p => p.id === id ? { ...p, notes } : p));
    };

    const getStats = () => {
        const total = problems.length;
        const solved = problems.filter(p => p.status === 'Solved').length;

        const breakdown = {
            Easy: { solved: 0, total: 0 },
            Medium: { solved: 0, total: 0 },
            Hard: { solved: 0, total: 0 }
        };

        problems.forEach(p => {
            if (breakdown[p.difficulty]) {
                breakdown[p.difficulty].total++;
                if (p.status === 'Solved') {
                    breakdown[p.difficulty].solved++;
                }
            }
        });

        return { total, solved, breakdown };
    };

    return { problems, updateStatus, updateNotes, stats: getStats() };
}
