function Poster({ imageSrc, dishName, story, onClose }) {
    // Current date for the poster
    const date = new Date().toLocaleDateString('zh-CN', { year: 'numeric', month: '2-digit', day: '2-digit' });
    const [isSaving, setIsSaving] = React.useState(false);
    const [generatedImage, setGeneratedImage] = React.useState(null);

    const handleGenerate = async () => {
        setIsSaving(true);
        try {
            const element = document.getElementById('poster-content');
            if (!element) return;

            // Wait a bit for images to be fully ready if needed, though usually they are loaded by now
            if (typeof window.html2canvas === 'undefined') {
                throw new Error("组件库加载失败 (html2canvas missing)");
            }

            // Scroll to top to ensure no cropping issues
            window.scrollTo(0, 0);

            const canvas = await window.html2canvas(element, {
                useCORS: true, 
                scale: 2, // Better quality
                backgroundColor: '#e0e0e0',
                logging: false,
                allowTaint: true
            });

            const dataUrl = canvas.toDataURL('image/png');
            setGeneratedImage(dataUrl);
            
        } catch (error) {
            console.error("Save failed:", error);
            alert("生成图片失败，请重试");
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md p-4 animate-fade-in overflow-y-auto">
            
            {generatedImage ? (
                // View: Generated Image (For Saving)
                <div className="flex flex-col items-center space-y-4 w-full max-w-sm animate-fade-in-up">
                    <p className="text-[var(--color-neon-blue)] font-mono text-sm animate-pulse">
                        ☟ 长按下方图片保存至相册
                    </p>
                    <img src={generatedImage} className="w-full rounded-sm shadow-2xl border border-white/20" alt="Generated Poster" />
                    
                    <button 
                        onClick={onClose}
                        className="px-8 py-3 bg-white/10 border border-white/20 rounded-full text-white hover:bg-white/20 transition-colors flex items-center gap-2"
                    >
                        <div className="icon-x w-4 h-4"></div>
                        关闭
                    </button>
                    
                    <button 
                        onClick={() => setGeneratedImage(null)}
                        className="text-gray-500 text-xs underline decoration-dashed"
                    >
                        重新生成
                    </button>
                </div>
            ) : (
                // View: Live Preview & Generate
                <div className="relative w-full max-w-sm bg-[#e0e0e0] text-black rounded-sm shadow-2xl overflow-hidden flex flex-col">
                    {/* Close Button */}
                    <button 
                        onClick={onClose}
                        className="absolute top-2 right-2 z-10 p-2 bg-black/20 hover:bg-black/40 rounded-full text-white transition-colors"
                    >
                        <div className="icon-x w-4 h-4"></div>
                    </button>

                    {/* Poster Content - Designed to look like a magazine/receipt hybrid */}
                    <div className="p-4 flex-1 flex flex-col space-y-4" id="poster-content">
                        {/* Header */}
                        <div className="flex justify-between items-end border-b-2 border-black pb-2">
                            <div>
                                <h1 className="text-2xl font-black tracking-tighter uppercase leading-none">FoodLore</h1>
                                <p className="text-[10px] font-mono">DINING TABLE DAILY • {date}</p>
                            </div>
                            <div className="text-right">
                                <div className="bg-black text-white text-xs px-2 py-0.5 font-bold uppercase">Vol.2026</div>
                            </div>
                        </div>

                        {/* Image */}
                        <div className="relative aspect-square w-full border-2 border-black overflow-hidden grayscale contrast-125 hover:grayscale-0 transition-all group">
                            <img src={imageSrc} className="w-full h-full object-cover" crossOrigin="anonymous" />
                            <div className="absolute inset-0 bg-gradient-to-tr from-black/40 to-transparent"></div>
                            <div className="absolute bottom-2 left-2 text-white">
                                <h2 className="text-xl font-bold bg-black/80 px-2 inline-block">{dishName}</h2>
                            </div>
                        </div>

                        {/* Story Snippet */}
                        <div className="flex-1 space-y-2">
                            <div className="flex items-center gap-2">
                                <div className={`p-1 rounded-full bg-black text-white`}>
                                    <div className={`${story.icon} w-3 h-3`}></div>
                                </div>
                                <span className="text-xs font-bold uppercase tracking-widest">{story.type} 报告</span>
                            </div>
                            <p className="text-sm font-serif leading-relaxed text-justify border-l-2 border-black pl-3 italic">
                                “{story.content.substring(0, 80)}...”
                            </p>
                        </div>

                        {/* Footer / QR Mockup */}
                        <div className="border-t-2 border-black pt-3 flex items-center justify-between">
                            <div className="space-y-1">
                                <p className="text-[10px] font-mono uppercase">Scan to Read More</p>
                                <div className="flex gap-1">
                                    <div className="w-8 h-8 bg-black"></div>
                                    <div className="w-8 h-8 border border-black p-0.5"><div className="w-full h-full bg-black/50"></div></div>
                                </div>
                            </div>
                            <div className="text-right">
                                <p className="text-[10px] font-mono">PRODUCED BY</p>
                                <p className="text-xs font-bold text-black flex items-center justify-end gap-1">
                                    <span className="bg-black text-white px-1 text-[8px]">黄唐</span>
                                    #FoodLore
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Save Action */}
                    <div className="bg-black p-4 text-center">
                        <p className="text-[10px] text-gray-400 mb-2">生成高清图片以便分享</p>
                        <button 
                            onClick={handleGenerate}
                            disabled={isSaving}
                            className="w-full py-2 bg-[var(--color-neon-pink)] text-black font-bold uppercase tracking-wider text-xs hover:bg-white transition-colors disabled:opacity-50 disabled:cursor-wait flex items-center justify-center gap-2"
                        >
                            {isSaving ? (
                                <>
                                    <div className="icon-loader animate-spin w-4 h-4"></div>
                                    正在显影中...
                                </>
                            ) : (
                                <>
                                    <div className="icon-image w-4 h-4"></div>
                                    生成图片保存
                                </>
                            )}
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}

window.Poster = Poster;