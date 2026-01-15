function Result({ imageSrc, dishName, stories, onReset }) {
    const [activeTab, setActiveTab] = React.useState(0);
    const [showPoster, setShowPoster] = React.useState(false);
    // stories is an array of 3 objects: { type, title, content, question, icon, color }

    const activeStory = stories[activeTab];

    const getTabStyle = (index) => {
        const isActive = activeTab === index;
        const base = "flex-1 py-3 text-center transition-all cursor-pointer border-b-2 font-mono text-xs uppercase tracking-wider ";
        if (isActive) {
            return base + "border-[var(--color-neon-pink)] text-white bg-white/5";
        }
        return base + "border-transparent text-gray-600 hover:text-gray-400";
    };

    return (
        <div className="flex-1 flex flex-col bg-[#120421] overflow-y-auto pb-8 relative">
            {/* Header / Dish Info */}
            <div className="relative h-48 shrink-0">
                <img src={imageSrc} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#120421] to-transparent"></div>
                <div className="absolute bottom-4 left-6">
                    <h2 className="text-3xl font-bold text-white drop-shadow-md">{dishName}</h2>
                </div>
            </div>

            {/* Tabs */}
            <div className="flex border-b border-white/10 mx-4">
                <div onClick={() => setActiveTab(0)} className={getTabStyle(0)}>野史学家</div>
                <div onClick={() => setActiveTab(1)} className={getTabStyle(1)}>赛博极客</div>
                <div onClick={() => setActiveTab(2)} className={getTabStyle(2)}>中二诗人</div>
            </div>

            {/* Card Content */}
            <div className="flex-1 p-6 relative">
                <div className="retro-card p-6 rounded-sm min-h-[400px] flex flex-col relative overflow-hidden transition-all duration-300">
                    {/* Background Icon Watermark */}
                    <div className={`absolute -right-4 -bottom-4 text-[10rem] opacity-5 ${activeStory.color}`}>
                        <div className={activeStory.icon}></div>
                    </div>

                    <div className="flex items-center gap-2 mb-4">
                        <div className={`p-2 rounded bg-white/10 ${activeStory.color}`}>
                            <div className={activeStory.icon}></div>
                        </div>
                        <span className={`font-mono text-sm uppercase tracking-widest ${activeStory.color.replace('text-', 'text-opacity-80 text-')}`}>
                            {activeStory.type}
                        </span>
                    </div>

                    <div className="flex-1">
                        <p className="text-lg leading-relaxed text-gray-200 font-light whitespace-pre-line">
                            {activeStory.content}
                        </p>
                    </div>

                    <div className="mt-8 pt-6 border-t border-dashed border-white/20">
                        <div className="flex items-start gap-3">
                            <div className="icon-message-circle text-[var(--color-neon-blue)] mt-1 shrink-0"></div>
                            <div>
                                <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">Talk Tosser (话题抛掷)</p>
                                <p className="text-md font-medium text-[var(--color-neon-yellow)] italic">
                                    "{activeStory.question}"
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Action Bar */}
            <div className="px-6 flex gap-4">
                <button 
                    onClick={onReset}
                    className="flex-1 py-4 border border-[var(--color-neon-blue)] text-[var(--color-neon-blue)] font-mono uppercase text-sm hover:bg-[var(--color-neon-blue)] hover:text-black transition-colors rounded-sm flex items-center justify-center gap-2"
                >
                    <div className="icon-camera"></div>
                    拍下一道
                </button>
                <button 
                    onClick={() => setShowPoster(true)}
                    className="flex-1 py-4 bg-[var(--color-neon-pink)] text-black font-mono uppercase text-sm font-bold shadow-[4px_4px_0px_var(--color-neon-blue)] hover:translate-y-[-2px] hover:shadow-[6px_6px_0px_var(--color-neon-blue)] transition-all rounded-sm flex items-center justify-center gap-2"
                >
                    <div className="icon-share-2"></div>
                    生成日报
                </button>
            </div>

            {/* Poster Modal */}
            {showPoster && (
                <Poster 
                    imageSrc={imageSrc} 
                    dishName={dishName} 
                    story={activeStory} 
                    onClose={() => setShowPoster(false)} 
                />
            )}
        </div>
    );
}

window.Result = Result;