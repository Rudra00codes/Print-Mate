"use client";

import React, { useState } from "react";
import { ChevronLeft, MapPin, Search, Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface LocationSelectorProps {
    location: string;
    onBack: () => void;
    onNext: (location: string) => void;
}

const HOTSPOTS = [
    { id: "lib", name: "Central Library", area: "Basement Lobby" },
    { id: "blk-c", name: "Block C Cafeteria", area: "Entrance Gate" },
    { id: "blk-a", name: "Block A Reception", area: "Front Desk" },
    { id: "h1", name: "Hostel H-1", area: "Security Post" },
    { id: "sc", name: "Sports Complex", area: "Sitting Area" },
];

export const LocationSelector: React.FC<LocationSelectorProps> = ({ location, onBack, onNext }) => {
    const [selected, setSelected] = useState(location);
    const [search, setSearch] = useState("");

    const filteredHotspots = HOTSPOTS.filter(h =>
        h.name.toLowerCase().includes(search.toLowerCase()) ||
        h.area.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="flex flex-col space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
            <div className="space-y-2">
                <h2 className="text-2xl font-bold text-white">Delivery Location</h2>
                <p className="text-slate-400 text-sm">Where should we deliver your prints?</p>
            </div>

            <div className="relative group">
                <Search className="absolute left-3 top-3.5 text-slate-500 transition-colors group-focus-within:text-primary" size={18} />
                <input
                    type="text"
                    placeholder="Search campus hotspots..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full bg-glass/20 border border-glass-border rounded-xl py-3 pl-10 pr-4 text-white placeholder-slate-500 focus:outline-none focus:border-primary transition-all"
                />
            </div>

            <div className="space-y-3 max-h-[40vh] overflow-y-auto pr-1 custom-scrollbar">
                {filteredHotspots.map((hotspot) => (
                    <button
                        key={hotspot.id}
                        onClick={() => setSelected(hotspot.name)}
                        className={cn(
                            "w-full glass-card p-4 border transition-all flex items-center justify-between text-left",
                            selected === hotspot.name
                                ? "border-primary bg-primary/5"
                                : "border-glass-border bg-glass/20 hover:border-slate-500"
                        )}
                    >
                        <div className="flex items-center space-x-4">
                            <div className={cn(
                                "w-10 h-10 rounded-full flex items-center justify-center transition-colors",
                                selected === hotspot.name ? "bg-primary text-black" : "bg-white/5 text-slate-500"
                            )}>
                                <MapPin size={20} />
                            </div>
                            <div>
                                <p className="font-bold text-white">{hotspot.name}</p>
                                <p className="text-xs text-slate-500">{hotspot.area}</p>
                            </div>
                        </div>
                        {selected === hotspot.name && (
                            <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center text-black">
                                <Check size={14} strokeWidth={4} />
                            </div>
                        )}
                    </button>
                ))}
            </div>

            <div className="pt-4 flex space-x-3">
                <button
                    onClick={onBack}
                    className="flex items-center justify-center w-14 h-14 rounded-full border border-glass-border bg-glass/20 text-white transition-all hover:bg-glass/40"
                >
                    <ChevronLeft size={24} />
                </button>
                <button
                    onClick={() => onNext(selected)}
                    disabled={!selected}
                    className="btn-primary flex-1 py-4 text-lg font-bold disabled:opacity-50"
                >
                    Review Order
                </button>
            </div>
        </div>
    );
};
