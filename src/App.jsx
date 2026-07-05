import React, { useState, useEffect } from 'react';
import { Search, Film, AlertCircle, Sparkles } from 'lucide-react';

const OMDB_API_KEY = "21005584";
const API_URL = `https://www.omdbapi.com/?apikey=${OMDB_API_KEY}`;

export default function App() {
  const [query, setQuery] = useState('');
  const [movies, setMovies] = useState([]);
  const [statusText, setStatusText] = useState('System Core Active');
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    const loadTrendingInitialFeed = async () => {
      setStatusText('Initializing global feed...');
      try {
        const response = await fetch(`${API_URL}&s=Batman`);
        const data = await response.json();
        if (data.Response === 'True' && data.Search) {
          setMovies(data.Search);
          setStatusText('Trending feed calibrated');
        }
      } catch (error) {
        console.error(error);
      }
    };
    loadTrendingInitialFeed();
  }, []);

  useEffect(() => {
    if (query.trim().length === 0) {
      return;
    }

    if (query.trim().length < 3) {
      setErrorMsg('');
      setStatusText('Input sequence too short...');
      return;
    }

    setStatusText('Querying matrix database...');
    const timer = setTimeout(() => {
      executeSearch(query);
    }, 450);

    return () => clearTimeout(timer);
  }, [query]);

  const executeSearch = async (searchString) => {
    try {
      const response = await fetch(`${API_URL}&s=${encodeURIComponent(searchString)}`);
      const data = await response.json();

      if (data.Response === 'True' && data.Search) {
        setMovies(data.Search);
        setErrorMsg('');
        setStatusText(`Matched ${data.Search.length} visual nodes`);
      } else {
        setMovies([]);
        setErrorMsg(data.Error || 'No records match this designation query.');
        setStatusText('Search matrix empty');
      }
    } catch (error) {
      console.error(error);
      setMovies([]);
      setErrorMsg('Data link corrupted. Terminal signal lost.');
      setStatusText('Link offline');
    }
  };

  return (
    <div className="bg-gradient-to-br from-indigo-950 via-purple-950 to-fuchsia-950 text-emerald-100 min-h-screen flex flex-col font-sans antialiased selection:bg-pink-500 selection:text-white">
      <nav className="border-b-2 border-pink-500 bg-black/40 backdrop-blur-md sticky top-0 z-50 shadow-[0_4px_20px_rgba(236,72,153,0.15)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 font-black text-2xl tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-400 to-cyan-400 drop-shadow-[0_2px_8px_rgba(236,72,153,0.3)]">
            <Sparkles className="h-6 w-6 text-pink-500 animate-pulse" />
            <span>FIND<span className="text-cyan-400">FLIX</span></span>
          </div>
          <span className="text-xs font-black uppercase tracking-widest text-pink-400 bg-pink-950/60 border border-pink-500/40 px-3 py-1.5 rounded-full shadow-[inset_0_0_8px_rgba(236,72,153,0.2)]">
            OMDb Live Network
          </span>
        </div>
      </nav>

      <main className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
        <header className="max-w-2xl space-y-4 border-l-4 border-cyan-400 pl-6 py-2 bg-gradient-to-r from-cyan-950/20 to-transparent rounded-r-xl">
          <h1 className="text-5xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-100 to-pink-400 sm:text-6xl uppercase">
            Cinematic Library Engine
          </h1>
          <p className="text-purple-300 text-lg font-medium leading-relaxed">
            Index terminal tracking millions of media streams. Search titles dynamically to decode instant database assets.
          </p>
        </header>

        <section className="bg-black/40 border-2 border-purple-500/40 rounded-3xl p-6 flex flex-col sm:flex-row gap-6 items-center justify-between shadow-[0_10px_30px_rgba(0,0,0,0.3)] backdrop-blur-sm">
          <div className="relative w-full max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-cyan-400" />
            <input 
              type="text" 
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Query structural keywords (e.g., Star Wars, Marvel)..." 
              className="w-full bg-purple-950/50 border-2 border-purple-900 focus:border-pink-500 rounded-2xl pl-12 pr-4 py-3.5 text-base text-cyan-200 placeholder-purple-400 outline-none transition-all duration-300 shadow-inner focus:shadow-[0_0_15px_rgba(236,72,153,0.3)]"
            />
          </div>
          <div className="text-xs font-black uppercase tracking-widest text-cyan-400 bg-cyan-950/50 border border-cyan-500/30 px-4 py-2 rounded-xl">
            {statusText}
          </div>
        </section>

        <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {errorMsg ? (
            <div className="col-span-full flex flex-col items-center justify-center text-center py-20 border-2 border-dashed border-pink-500/30 bg-pink-950/10 rounded-3xl p-6 shadow-inner">
              <AlertCircle className="h-10 w-10 text-pink-500 mb-3" />
              <p className="text-pink-300 text-base font-bold tracking-wide uppercase">{errorMsg}</p>
            </div>
          ) : movies.length === 0 ? (
            <div className="col-span-full flex flex-col items-center justify-center text-center py-20 border-2 border-dashed border-cyan-500/30 bg-cyan-950/10 rounded-3xl">
              <Film className="h-10 w-10 text-cyan-400 mb-3" />
              <p className="text-cyan-300 text-sm tracking-widest uppercase font-bold">Awaiting primary keyword input matrices...</p>
            </div>
          ) : (
            movies.map((movie) => {
              const posterSrc = movie.Poster !== 'N/A' 
                ? movie.Poster 
                : "https://images.unsplash.com/photo-1574267432553-4b4628081c31?w=600&q=80";

              return (
                <div key={movie.imdbID} className="group bg-gradient-to-b from-purple-950/40 to-black/60 border-2 border-purple-900/60 hover:border-pink-500 rounded-2xl overflow-hidden hover:-translate-y-2 transition-all duration-300 flex flex-col shadow-2xl hover:shadow-[0_15px_35px_rgba(236,72,153,0.25)]">
                  <div className="relative h-80 w-full overflow-hidden bg-black/40 border-b border-purple-900/60">
                    <img 
                      src={posterSrc} 
                      alt={movie.Title} 
                      className="w-full h-full object-cover opacity-75 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                      loading="lazy"
                    />
                    <span className="absolute top-4 left-4 bg-gradient-to-r from-pink-600 to-fuchsia-600 text-white text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-lg shadow-md border border-pink-400/30">
                      {movie.Type}
                    </span>
                  </div>
                  <div className="p-6 flex flex-col flex-grow justify-between space-y-4">
                    <div className="space-y-2">
                      <h3 className="font-black text-white group-hover:text-cyan-300 transition-colors line-clamp-2 leading-tight uppercase tracking-tight text-lg">
                        {movie.Title}
                      </h3>
                      <p className="text-xs text-pink-400 font-extrabold tracking-widest uppercase bg-pink-950/30 inline-block px-2.5 py-0.5 rounded-md border border-pink-900/50">
                        Released: {movie.Year}
                      </p>
                    </div>
                    <div className="pt-4 border-t border-purple-900/60 flex items-center justify-between text-xs text-purple-400 font-mono tracking-wider">
                      <span>{movie.imdbID}</span>
                      <span className="text-cyan-400 font-sans font-black uppercase tracking-wider group-hover:text-pink-400 transition-colors">
                        Inspect Vector →
                      </span>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </section>
      </main>
    </div>
  );
}