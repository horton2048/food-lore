function Analyzing({ imageSrc, onComplete, onCancel }) {
    // Steps: scanning -> identifying -> confirming -> generating
    const [step, setStep] = React.useState('scanning'); 
    const [dishName, setDishName] = React.useState('');
    const [loadingText, setLoadingText] = React.useState('正在初始化神经元...');
    const [progress, setProgress] = React.useState(0);

    // Fun loading messages
    const messages = [
        "正在联系达芬奇...",
        "正在分析卡路里的灵魂...",
        "正在翻阅赛博格《本草纲目》...",
        "检测到异常美味反应...",
        "正在计算食材的量子纠缠...",
        "试图与厨师建立心灵感应..."
    ];

    // Scanning Animation Phase
    React.useEffect(() => {
        if (step === 'scanning') {
            let p = 0;
            const interval = setInterval(() => {
                p += 5;
                setProgress(p);
                if (p % 20 === 0) {
                    setLoadingText(messages[Math.floor(Math.random() * messages.length)]);
                }
                if (p >= 100) {
                    clearInterval(interval);
                    startIdentification();
                }
            }, 80); // Slightly faster scan
            return () => clearInterval(interval);
        }
    }, [step]);

    const startIdentification = async () => {
        setStep('identifying');
        setLoadingText("正在调用视觉皮层识别中...");
        
        try {
            // Call identification API
            const name = await FlavorEngine.identifyDish(imageSrc);
            setDishName(name);
            setStep('confirming');
        } catch (error) {
            console.error("Identification error", error);
            setDishName(""); // Empty for manual input
            setStep('confirming');
        }
    };

    const handleGenerate = async () => {
        if (!dishName.trim()) return;
        setStep('generating');
        try {
            // Call the engine
            const result = await FlavorEngine.generateStories(dishName);
            onComplete(dishName, result);
        } catch (error) {
            console.error(error);
            onComplete(dishName, FlavorEngine.getMockStories(dishName));
        }
    };

    return (
        <div className="flex-1 flex flex-col items-center justify-center p-8 relative">
            {/* Background Image Blur */}
            <div className="absolute inset-0 z-0 overflow-hidden">
                <img src={imageSrc} className="w-full h-full object-cover opacity-20 blur-xl" />
                <div className="absolute inset-0 bg-black/60"></div>
            </div>

            <div className="z-10 w-full max-w-sm flex flex-col items-center space-y-8">
                
                {/* Image Preview with Scanning Effect */}
                <div className="relative w-48 h-48 rounded-lg overflow-hidden border-2 border-[var(--color-neon-blue)] shadow-[0_0_15px_var(--color-neon-blue)]">
                    <img src={imageSrc} className="w-full h-full object-cover" />
                    
                    {(step === 'scanning' || step === 'identifying') && (
                        <div className="absolute top-0 left-0 w-full h-1 bg-[var(--color-neon-pink)] shadow-[0_0_10px_var(--color-neon-pink)] animate-[scan_2s_ease-in-out_infinite]" style={{animationName: 'scanDown'}}></div>
                    )}
                    
                    <style>{`
                        @keyframes scanDown {
                            0% { top: 0; opacity: 0.5; }
                            50% { top: 100%; opacity: 1; }
                            100% { top: 0; opacity: 0.5; }
                        }
                    `}</style>
                </div>

                {/* Status Text */}
                <div className="text-center space-y-2 h-16 w-full">
                    {(step === 'scanning' || step === 'identifying') && (
                        <>
                            <h3 className="text-xl font-mono text-[var(--color-neon-blue)] animate-pulse">{loadingText}</h3>
                            <div className="w-full h-1 bg-gray-800 rounded-full mt-2 overflow-hidden">
                                <div className="h-full bg-[var(--color-neon-pink)] transition-all duration-100" style={{width: step === 'identifying' ? '100%' : `${progress}%`}}></div>
                            </div>
                        </>
                    )}
                    {step === 'generating' && (
                        <h3 className="text-xl font-mono text-[var(--color-neon-pink)] animate-pulse">正在编造...啊不，正在生成故事...</h3>
                    )}
                </div>

                {/* Confirm/Edit Form */}
                {step === 'confirming' && (
                    <div className="w-full space-y-4 animate-fade-in-up">
                        <div className="bg-black/50 border border-[var(--color-neon-blue)] p-4 rounded-lg backdrop-blur-md">
                            <label className="block text-xs text-[var(--color-neon-blue)] mb-2 font-mono flex items-center justify-between">
                                <span>AI 识别结果</span>
                                <span className="text-[10px] bg-[var(--color-neon-blue)] text-black px-1 rounded">可修改</span>
                            </label>
                            <input 
                                type="text" 
                                value={dishName}
                                onChange={(e) => setDishName(e.target.value)}
                                placeholder="它是什么？"
                                className="w-full bg-transparent border-b border-gray-600 text-white text-lg focus:outline-none focus:border-[var(--color-neon-pink)] py-2 text-center placeholder-gray-600"
                                autoFocus
                            />
                        </div>
                        <button 
                            onClick={handleGenerate}
                            disabled={!dishName.trim()}
                            className="w-full btn-retro py-4 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            <div className="icon-sparkles"></div>
                            确认并生成
                        </button>
                        
                        <div className="pt-2 text-center">
                            <button 
                                onClick={onCancel} 
                                className="px-6 py-2 border border-gray-600 rounded-full text-xs text-gray-400 hover:text-white hover:border-white transition-all flex items-center gap-2 mx-auto"
                            >
                                <div className="icon-rotate-ccw w-3 h-3"></div>
                                重新拍摄 / Re-scan
                            </button>
                        </div>
                    </div>
                )}
            </div>
            
            {/* Escape hatch for stuck state */}
            {step !== 'confirming' && (
                <button 
                    onClick={onCancel}
                    className="absolute top-4 right-4 p-2 bg-black/40 rounded-full text-white/50 hover:text-white hover:bg-black/60 transition-colors z-20"
                >
                    <div className="icon-x w-6 h-6"></div>
                </button>
            )}
        </div>
    );
}

window.Analyzing = Analyzing;