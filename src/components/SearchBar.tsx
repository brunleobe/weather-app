import { Search } from 'lucide-react';
import React, { useState } from 'react';

interface Props {
    onSearch: (city: string) => void;
}

export const SearchBar = ({ onSearch }: Props) => {
    const [input, setInput] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (input.trim()) onSearch(input);
    };

    return (
        <form onSubmit={handleSubmit} className="relative">
            <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Search city..."
                className="w-full h-[50px] bg-white/50 dark:bg-white/20 border border-white/60 dark:border-white/30 rounded-2xl py-3 px-12 text-slate-700 dark:text-white placeholder-slate-400 dark:placeholder-white/70 outline-none focus:ring-2 focus:ring-blue-400/50 dark:focus:ring-white/50 transition-all"
            />
            <Search className="absolute left-4 top-[15px] text-slate-400 dark:text-white/70" size={20} />
        </form>
    );
};