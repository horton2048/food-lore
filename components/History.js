function History({ onClose, onItemSelect }) {
    const [historyItems, setHistoryItems] = React.useState([]);
    const [loading, setLoading] = React.useState(true);

    React.useEffect(() => {
        loadHistory();
    }, []);

    const loadHistory = async () => {
        try {
            // Fetch history from Trickle DB
            // objectType = 'food_history'
            const result = await trickleListObjects('food_history', 20, true);
            setHistoryItems(result.items || []);
        } catch (error) {
            console.error("Failed to load history:", error);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (e, id) => {
        e.stopPropagation();
        if (!confirm("确定要删除这条记录吗？")) return;
        
        try {
            await trickleDeleteObject('food_history', id);
            setHistoryItems(prev => prev.filter(item => item.objectId !== id));
        } catch (error) {
            console.error("Delete failed:", error);
        }
    };

    return (
        <div className="fixed inset-0 z-40 bg-[#120421] animate-fade-in flex flex-col">
            <div className="p-4 border-b border-white/10 flex items-center justify-between bg-black/20 backdrop-blur-md">
                <h2 className="text-xl font-bold text-white flex items-center gap-2">
                    <div className="icon-history text-[var(--color-neon-blue)]"></div>
                    历史记录
                </h2>
                <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition-colors">
                    <div className="icon-x text-white"></div>
                </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {loading ? (
                    <div className="flex justify-center py-10">
                        <div className="icon-loader animate-spin text-[var(--color-neon-pink)] text-2xl"></div>
                    </div>
                ) : historyItems.length === 0 ? (
                    <div className="text-center py-20 text-gray-500">
                        <div className="icon-utensils-crossed text-4xl mb-4 mx-auto opacity-30"></div>
                        <p>还没有记录，快去拍一道菜吧！</p>
                    </div>
                ) : (
                    historyItems.map(item => {
                        const data = item.objectData;
                        const date = new Date(item.createdAt).toLocaleDateString();
                        
                        return (
                            <div 
                                key={item.objectId}
                                onClick={() => onItemSelect(data)}
                                className="bg-white/5 border border-white/10 rounded-lg p-3 flex gap-4 cursor-pointer hover:bg-white/10 transition-colors group relative"
                            >
                                <div className="w-16 h-16 rounded overflow-hidden shrink-0 bg-black">
                                    <img src={data.ImageBase64} className="w-full h-full object-cover" loading="lazy" />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <h3 className="text-white font-bold truncate pr-6">{data.DishName}</h3>
                                    <p className="text-xs text-gray-500 mt-1">{date}</p>
                                    <div className="flex gap-2 mt-2">
                                        <div className="text-[10px] px-1.5 py-0.5 rounded bg-[var(--color-neon-pink)]/20 text-[var(--color-neon-pink)]">野史</div>
                                        <div className="text-[10px] px-1.5 py-0.5 rounded bg-[var(--color-neon-blue)]/20 text-[var(--color-neon-blue)]">极客</div>
                                        <div className="text-[10px] px-1.5 py-0.5 rounded bg-[var(--color-neon-yellow)]/20 text-[var(--color-neon-yellow)]">诗人</div>
                                    </div>
                                </div>
                                <button 
                                    onClick={(e) => handleDelete(e, item.objectId)}
                                    className="absolute top-3 right-3 p-1 text-gray-600 hover:text-red-500 transition-colors"
                                >
                                    <div className="icon-trash-2 w-4 h-4"></div>
                                </button>
                            </div>
                        );
                    })
                )}
            </div>
        </div>
    );
}

window.History = History;