// We do not need to declare Header, Home, etc. as consts here
// because they are already loaded as global functions from their respective scripts.

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error("Uncaught error:", error, errorInfo);
    this.setState({ error, errorInfo });
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-[#120421] text-white p-8">
          <div className="max-w-md w-full bg-black/50 border border-[var(--color-neon-pink)] p-6 rounded-lg backdrop-blur-sm">
            <h1 className="text-xl font-bold text-[var(--color-neon-pink)] mb-4 flex items-center gap-2">
                <div className="icon-triangle-alert"></div>
                系统崩溃 (System Crash)
            </h1>
            <p className="text-gray-300 mb-4">很抱歉，程序遇到了一些问题。请刷新页面重试。</p>
            <details className="whitespace-pre-wrap text-xs text-gray-500 font-mono bg-black p-2 rounded overflow-auto max-h-48">
              {this.state.error && this.state.error.toString()}
              <br />
              {this.state.errorInfo && this.state.errorInfo.componentStack}
            </details>
          </div>
        </div>
      );
    }

    return this.props.children; 
  }
}

function App() {
  // States: 'home', 'analyzing', 'result'
  const [view, setView] = React.useState('home');
  const [imageSrc, setImageSrc] = React.useState(null);
  const [dishName, setDishName] = React.useState('');
  const [stories, setStories] = React.useState(null);
  const [showHistory, setShowHistory] = React.useState(false);

  // Expose toggle to window for Header to access (simple event bus alternative)
  React.useEffect(() => {
    window.toggleHistory = () => setShowHistory(prev => !prev);
  }, []);

  const handleImageUpload = (file, src) => {
    setImageSrc(src);
    setView('analyzing');
  };

  const handleAnalysisComplete = async (name, generatedStories) => {
    setDishName(name);
    setStories(generatedStories);
    setView('result');

    // Save to DB
    try {
        await trickleCreateObject('food_history', {
            DishName: name,
            Stories: JSON.stringify(generatedStories),
            ImageBase64: imageSrc // Note: imageSrc is already compressed/resized if it came from camera? Actually Home.js passes raw file reader result. We might want to save compressed version if too big, but FlavorEngine compresses for API. Let's rely on trickle DB for now, but ideally we should compress.
        });
    } catch (err) {
        console.error("Failed to save history", err);
    }
  };

  const handleHistorySelect = (data) => {
    try {
        setImageSrc(data.ImageBase64);
        setDishName(data.DishName);
        setStories(JSON.parse(data.Stories));
        setShowHistory(false);
        setView('result');
    } catch (e) {
        console.error("Failed to parse history item", e);
    }
  };

  const handleReset = () => {
    setImageSrc(null);
    setDishName('');
    setStories(null);
    setView('home');
  };

  return (
    <div className="min-h-screen flex flex-col max-w-md mx-auto relative shadow-2xl overflow-hidden bg-[#120421]" style={{minHeight: '100dvh'}}>
        <Header />
        
        <main className="flex-1 flex flex-col relative z-10">
            {view === 'home' && (
                <Home onImageUpload={handleImageUpload} />
            )}
            
            {view === 'analyzing' && (
                <Analyzing 
                    imageSrc={imageSrc} 
                    onComplete={handleAnalysisComplete}
                    onCancel={() => setView('home')}
                />
            )}
            
            {view === 'result' && (
                <Result 
                    imageSrc={imageSrc}
                    dishName={dishName}
                    stories={stories}
                    onReset={handleReset}
                />
            )}

            {showHistory && (
                <History 
                    onClose={() => setShowHistory(false)}
                    onItemSelect={handleHistorySelect}
                />
            )}
        </main>
        
        {/* Background decorative elements */}
        <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-0 overflow-hidden">
            <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-[var(--color-neon-pink)] opacity-10 blur-[100px] rounded-full"></div>
            <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] bg-[var(--color-neon-blue)] opacity-10 blur-[120px] rounded-full"></div>
        </div>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
    <ErrorBoundary>
        <App />
    </ErrorBoundary>
);