function Header() {
    return (
        <header className="p-4 flex items-center justify-between z-20">
            <div className="flex items-center gap-2">
                <div className="icon-utensils text-[var(--color-neon-pink)] text-xl"></div>
                <h1 className="text-xl font-bold tracking-widest text-white mr-2">
                    Food<span className="text-[var(--color-neon-blue)]">Lore</span>
                </h1>
                <div className="flex items-center gap-1 bg-[var(--color-neon-yellow)] text-black px-1.5 py-0.5 rounded-sm transform -skew-x-12">
                    <span className="text-[10px] font-black tracking-tighter transform skew-x-12">黄唐</span>
                </div>
            </div>
            <button 
                onClick={window.toggleHistory}
                className="p-2 rounded-full hover:bg-white/10 transition-colors group"
                title="历史记录"
            >
                <div className="icon-history text-white/70 group-hover:text-[var(--color-neon-blue)] transition-colors"></div>
            </button>
        </header>
    );
}

window.Header = Header;