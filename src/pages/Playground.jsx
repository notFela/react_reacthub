import { useState, useEffect } from "react";
import { Play, RotateCcw, Copy, Check, Download } from "lucide-react";
import { ClipLoader, BeatLoader } from "react-spinners";

const templates = {
  useStateCounter: `import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div style={{ fontFamily: 'sans-serif', padding: 20 }}>
      <h2>Count: {count}</h2>
      <button onClick={() => setCount(c => c + 1)}
        style={{ marginRight: 8, padding: '8px 16px', background: '#58a6ff', border: 'none', borderRadius: 6, cursor: 'pointer' }}>
        Increment
      </button>
      <button onClick={() => setCount(0)}
        style={{ padding: '8px 16px', background: '#333', color: '#fff', border: 'none', borderRadius: 6, cursor: 'pointer' }}>
        Reset
      </button>
    </div>
  );
}`,
  useEffectFetch: `import { useState, useEffect } from 'react';

function FetchExample() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/todos/1')
      .then(r => r.json())
      .then(d => { setData(d); setLoading(false); });
  }, []);

  if (loading) return <p>Loading...</p>;
  return (
    <div style={{ fontFamily: 'sans-serif', padding: 20 }}>
      <h3>{data.title}</h3>
      <p>Completed: {data.completed ? '✅' : '❌'}</p>
    </div>
  );
}`,
  "Custom Hook": `import { useState, useCallback } from 'react';

function useToggle(initial = false) {
  const [value, setValue] = useState(initial);
  const toggle = useCallback(() => setValue(v => !v), []);
  return [value, toggle];
}

function App() {
  const [isOpen, toggleOpen] = useToggle();
  const [isDark, toggleDark] = useToggle();

  return (
    <div style={{ fontFamily: 'sans-serif', padding: 20 }}>
      <button onClick={toggleOpen} style={{ marginBottom: 12, padding: '8px 16px', background: '#58a6ff', border: 'none', borderRadius: 6, cursor: 'pointer' }}>
        {isOpen ? 'Close Modal' : 'Open Modal'}
      </button>
      {isOpen && <div style={{ padding: 16, background: '#f0f4ff', borderRadius: 8, marginBottom: 12 }}>Modal Content!</div>}
      <br />
      <button onClick={toggleDark} style={{ padding: '8px 16px', background: isDark ? '#fff' : '#333', color: isDark ? '#333' : '#fff', border: 'none', borderRadius: 6, cursor: 'pointer' }}>
        {isDark ? '☀️ Light Mode' : '🌙 Dark Mode'}
      </button>
    </div>
  );
}`,
  "Context Provider": `import { createContext, useContext, useState } from 'react';

const ThemeCtx = createContext(null);

function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('light');
  return (
    <ThemeCtx.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeCtx.Provider>
  );
}

function ThemedButton() {
  const { theme, setTheme } = useContext(ThemeCtx);
  return (
    <button
      onClick={() => setTheme(t => t === 'light' ? 'dark' : 'light')}
      style={{ padding: '10px 20px', background: theme === 'dark' ? '#222' : '#f0f0f0', color: theme === 'dark' ? '#fff' : '#000', border: 'none', borderRadius: 8, cursor: 'pointer', fontFamily: 'sans-serif' }}
    >
      Current: {theme} (click to toggle)
    </button>
  );
}

function App() {
  return (
    <ThemeProvider>
      <div style={{ padding: 20, fontFamily: 'sans-serif' }}>
        <h3>Context Example</h3>
        <ThemedButton />
      </div>
    </ThemeProvider>
  );
}`,
};

const defaultCode = `import { useState } from 'react';

function App() {
  const [name, setName] = useState('World');

  return (
    <div style={{ fontFamily: 'sans-serif', padding: 20 }}>
      <h1>Hello, {name}!</h1>
      <input
        value={name}
        onChange={e => setName(e.target.value)}
        placeholder="Enter your name"
        style={{ padding: '8px 12px', borderRadius: 6, border: '1px solid #ccc', marginRight: 8 }}
      />
    </div>
  );
}`;

// ─── Editor Skeleton ───────────────────────────────────────────────────────
function EditorSkeleton() {
  return (
    <div className="rounded-2xl bg-[#0d1117] border border-white/10 overflow-hidden flex flex-col">
      {/* Toolbar */}
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/5 bg-white/[0.02]">
        <div className="h-3 w-16 rounded-full bg-white/10 animate-pulse" />
        <div className="flex gap-2">
          <div className="w-5 h-5 rounded bg-white/5 animate-pulse" />
          <div className="w-5 h-5 rounded bg-white/5 animate-pulse" />
        </div>
      </div>
      {/* Code lines */}
      <div className="flex-1 p-4 space-y-2.5 min-h-[260px]">
        {[70, 50, 85, 40, 65, 55, 75, 45, 60, 80, 35, 50].map((w, i) => (
          <div
            key={i}
            className="h-2.5 rounded-full bg-white/5 animate-pulse"
            style={{ width: `${w}%`, animationDelay: `${i * 60}ms` }}
          />
        ))}
      </div>
      {/* Run button */}
      <div className="p-3 border-t border-white/5">
        <div className="w-full h-10 rounded-xl bg-emerald-500/20 animate-pulse" />
      </div>
    </div>
  );
}

// ─── Preview Skeleton ──────────────────────────────────────────────────────
function PreviewSkeleton() {
  return (
    <div className="rounded-2xl bg-white border border-white/10 overflow-hidden flex flex-col">
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-gray-200 bg-gray-50">
        <div className="h-3 w-14 rounded-full bg-gray-200 animate-pulse" />
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-red-300 animate-pulse" />
          <div className="w-3 h-3 rounded-full bg-yellow-300 animate-pulse" />
          <div className="w-3 h-3 rounded-full bg-green-300 animate-pulse" />
        </div>
      </div>
      <div className="flex-1 flex items-center justify-center min-h-[260px]">
        <div className="flex flex-col items-center gap-3">
          <ClipLoader color="#6366f1" size={28} speedMultiplier={0.75} />
          <p className="text-gray-300 text-xs">Initializing preview...</p>
        </div>
      </div>
    </div>
  );
}

// ─── Main Component ────────────────────────────────────────────────────────
export default function Playground() {
  const [code, setCode] = useState(defaultCode);
  const [output, setOutput] = useState("");
  const [running, setRunning] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");
  const [pageLoading, setPageLoading] = useState(true);
  const [templateLoading, setTemplateLoading] = useState(false);
  const [loadingTemplate, setLoadingTemplate] = useState(null);

  // Simulate initial load
  useEffect(() => {
    const t = setTimeout(() => setPageLoading(false), 1300);
    return () => clearTimeout(t);
  }, []);

  const runCode = () => {
    setRunning(true);
    setError("");
    setTimeout(() => {
      try {
        setOutput(code);
      } catch (e) {
        setError(e.message);
      }
      setRunning(false);
    }, 400);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Simulate template load with spinner per button
  const handleTemplate = (name) => {
    setLoadingTemplate(name);
    setTemplateLoading(true);
    setTimeout(() => {
      setCode(templates[name]);
      setOutput("");
      setError("");
      setTemplateLoading(false);
      setLoadingTemplate(null);
    }, 600);
  };

  const iframeSrc = output
    ? `data:text/html;charset=utf-8,${encodeURIComponent(`<!DOCTYPE html>
<html>
<head>
  <script src="https://unpkg.com/react@18/umd/react.development.js"></script>
  <script src="https://unpkg.com/react-dom@18/umd/react-dom.development.js"></script>
  <script src="https://unpkg.com/@babel/standalone/babel.min.js"></script>
</head>
<body>
  <div id="root"></div>
  <script type="text/babel">
    ${output}
    ReactDOM.createRoot(document.getElementById('root')).render(<App />);
  </script>
</body>
</html>`)}`
    : null;

  // ── Full-page loader ──
  if (pageLoading) {
    return (
      <div className="p-6 h-full flex flex-col items-center justify-center gap-4 min-h-[60vh]">
        <ClipLoader color="#10b981" size={40} speedMultiplier={0.8} />
        <p className="text-white/30 text-sm tracking-wide">
          Loading playground...
        </p>
      </div>
    );
  }

  return (
    <div className="p-6 h-full flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-white">React Playground</h1>
          <p className="text-white/40 text-sm mt-0.5">
            Experiment with React code in real-time
          </p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-white/50 text-sm hover:bg-white/10 transition-colors">
          <Download size={14} />
          Export
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 flex-1 min-h-0">
        {/* Editor */}
        {templateLoading ? (
          <EditorSkeleton />
        ) : (
          <div className="rounded-2xl bg-[#0d1117] border border-white/10 overflow-hidden flex flex-col">
            <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/5 bg-white/[0.02]">
              <span className="text-xs text-white/40 font-mono">App.jsx</span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    setCode(defaultCode);
                    setOutput("");
                    setError("");
                  }}
                  className="p-1 rounded hover:bg-white/5 text-white/30 hover:text-white/60 transition-colors"
                >
                  <RotateCcw size={13} />
                </button>
                <button
                  onClick={handleCopy}
                  className="p-1 rounded hover:bg-white/5 text-white/30 hover:text-white/60 transition-colors"
                >
                  {copied ? (
                    <Check size={13} className="text-green-400" />
                  ) : (
                    <Copy size={13} />
                  )}
                </button>
              </div>
            </div>
            <textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              spellCheck={false}
              className="flex-1 p-4 bg-transparent text-white/80 text-xs font-mono leading-relaxed resize-none focus:outline-none min-h-[260px]"
            />
            <div className="p-3 border-t border-white/5">
              <button
                onClick={runCode}
                disabled={running}
                className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-white font-semibold text-sm transition-colors disabled:opacity-60"
              >
                {running ? (
                  <>
                    <BeatLoader color="#fff" size={7} speedMultiplier={0.8} />
                    <span className="ml-1">Running...</span>
                  </>
                ) : (
                  <>
                    <Play size={14} />
                    Run Code
                  </>
                )}
              </button>
            </div>
          </div>
        )}

        {/* Preview */}
        {templateLoading ? (
          <PreviewSkeleton />
        ) : (
          <div className="rounded-2xl bg-white border border-white/10 overflow-hidden flex flex-col">
            <div className="flex items-center justify-between px-4 py-2.5 border-b border-gray-200 bg-gray-50">
              <span className="text-xs text-gray-500 font-medium">Preview</span>
              <div className="flex items-center gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-400" />
                <div className="w-3 h-3 rounded-full bg-yellow-400" />
                <div className="w-3 h-3 rounded-full bg-green-400" />
              </div>
            </div>
            <div className="flex-1">
              {error ? (
                <div className="p-4 text-red-500 text-xs font-mono">
                  {error}
                </div>
              ) : iframeSrc ? (
                <iframe
                  src={iframeSrc}
                  className="w-full h-full border-0"
                  title="preview"
                  sandbox="allow-scripts"
                />
              ) : (
                <div className="flex items-center justify-center h-full text-gray-300 text-sm">
                  Click "Run Code" to see the output
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Templates */}
      <div className="mt-4">
        <p className="text-xs text-white/30 mb-2">Quick Templates</p>
        <div className="flex flex-wrap gap-2">
          {Object.keys(templates).map((name) => (
            <button
              key={name}
              onClick={() => handleTemplate(name)}
              disabled={templateLoading}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs bg-white/5 hover:bg-white/10 border border-white/10 text-white/50 hover:text-white/70 transition-all font-mono disabled:opacity-50"
            >
              {loadingTemplate === name ? (
                <>
                  <BeatLoader color="#94a3b8" size={5} speedMultiplier={0.8} />
                  <span>{name}</span>
                </>
              ) : (
                name
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
