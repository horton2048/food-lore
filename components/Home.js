function Home({ onImageUpload }) {
    const fileInputRef = React.useRef(null);

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (event) => {
                onImageUpload(file, event.target.result);
            };
            reader.readAsDataURL(file);
        }
    };

    return (
        <div className="flex-1 flex flex-col items-center justify-center p-6 text-center space-y-12">
            <div className="space-y-4 max-w-[80%]">
                <h2 className="text-4xl font-bold leading-tight neon-text-pink">
                    餐桌上的<br/>气氛组
                </h2>
                <p className="text-gray-400 text-sm font-light">
                    不知道聊什么？拍下这道菜，<br/>让 AI 告诉你它不为人知的“疯癫”故事。
                </p>
            </div>

            <div className="relative group cursor-pointer" onClick={() => fileInputRef.current.click()}>
                <div className="absolute inset-0 bg-[var(--color-neon-blue)] rounded-full blur opacity-20 group-hover:opacity-40 transition-opacity animate-pulse"></div>
                <div className="relative w-40 h-40 rounded-full border-4 border-[var(--color-neon-pink)] flex items-center justify-center bg-[#1a1a2a] shadow-[0_0_20px_rgba(255,42,109,0.5)] transition-transform group-hover:scale-105 active:scale-95">
                    <div className="flex flex-col items-center space-y-2">
                        <div className="icon-camera text-4xl text-white"></div>
                        <span className="text-[10px] uppercase tracking-widest text-[var(--color-neon-blue)] font-bold">Tap to Scan</span>
                    </div>
                </div>
            </div>

            <input 
                type="file" 
                ref={fileInputRef} 
                accept="image/*" 
                className="hidden" 
                onChange={handleFileChange}
            />

            <div className="w-full max-w-xs grid grid-cols-2 gap-4 text-xs text-gray-500 font-mono">
                <div className="flex items-center gap-2 justify-center border border-white/10 p-2 rounded bg-black/20">
                    <div className="icon-ghost text-[var(--color-neon-pink)]"></div>
                    <span>野史八卦</span>
                </div>
                <div className="flex items-center gap-2 justify-center border border-white/10 p-2 rounded bg-black/20">
                    <div className="icon-cpu text-[var(--color-neon-blue)]"></div>
                    <span>赛博极客</span>
                </div>
                <div className="flex items-center gap-2 justify-center border border-white/10 p-2 rounded bg-black/20 col-span-2">
                    <div className="icon-heart text-[var(--color-neon-yellow)]"></div>
                    <span>中二诗人</span>
                </div>
            </div>

            <div className="absolute bottom-4 text-[10px] text-gray-600 font-mono flex items-center gap-1 opacity-50 hover:opacity-100 transition-opacity">
                <span>POWERED BY</span>
                <span className="text-[var(--color-neon-yellow)] font-bold">黄唐智能</span>
                <span>HUANG TANG AI</span>
            </div>
        </div>
    );
}

window.Home = Home;