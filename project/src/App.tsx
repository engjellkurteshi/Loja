import { useEffect } from 'react';

function App() {
  useEffect(() => {
    window.location.replace('/game.html');
  }, []);

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center text-slate-400 font-sans text-lg">
      Duke ngarkuar lojën...
    </div>
  );
}

export default App;
