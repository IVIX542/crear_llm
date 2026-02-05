import React, { useState, useEffect } from "react";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { vscDarkPlus } from "react-syntax-highlighter/dist/esm/styles/prism";
import { Book, AlertTriangle, Terminal, MonitorPlay, Save, FileText, Menu, X, ChefHat } from "lucide-react";
import "./index.css";

const DOCS = [
  { id: "walkthrough", title: "Recorrido Principal", file: "WALKTHROUGH_DETALLADO.md", icon: <MonitorPlay size={20} /> },
  { id: "tests", title: "Casos de Prueba", file: "CASOS_PRUEBA.md", icon: <Save size={20} /> }, // Changed icon to Save as generic
  { id: "errors", title: "Errores Comunes", file: "ERRORES_COMUNES.md", icon: <AlertTriangle size={20} /> },
  { id: "lmstudio", title: "Usar en LM Studio", file: "USAR_LMSTUDIO.md", icon: <Terminal size={20} /> },
  { id: "readme", title: "README Proyecto", file: "README.md", icon: <Book size={20} /> },
  { id: "details", title: "Inicio Rápido", file: "INICIO_RAPIDO.md", icon: <FileText size={20} /> },
];

import NeuralBackground from "./NeuralBackground";

function App() {
  const [activeDoc, setActiveDoc] = useState(DOCS[0]);
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetch(`/docs/${activeDoc.file}`)
      .then((res) => res.text())
      .then((text) => {
        // Fix for image paths: replace relative paths with public/docs paths if needed
        // But assumed MD files use simple paths. We might need to adjust if images are used.
        setContent(text);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setContent("# Error 404\nNo se pudo cargar el documento.");
        setLoading(false);
      });
  }, [activeDoc]);

  return (
    <div className="flex h-screen overflow-hidden text-sm relative">
      {/* Neural Background */}
      <NeuralBackground />

      {/* Sidebar - Acrylic / Mica effect */}
      <aside
        className={`bg-mica flex-shrink-0 border-r border-white/10 transition-all duration-300 ease-in-out ${sidebarOpen ? "w-72" : "w-16"
          } flex flex-col`}
      >
        {/* Header */}
        <div className="h-16 flex items-center px-4 border-b border-white/5">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 hover:bg-white/10 rounded-md transition-colors text-white/80"
          >
            {sidebarOpen ? <Menu size={20} /> : <Menu size={20} />}
          </button>
          {sidebarOpen && (
            <span className="ml-3 font-semibold text-lg tracking-tight fade-in truncate">
              Chef-Bot Docs
            </span>
          )}
        </div>

        {/* Nav Items */}
        <nav className="flex-1 overflow-y-auto p-2 space-y-1">
          {DOCS.map((doc) => (
            <button
              key={doc.id}
              onClick={() => setActiveDoc(doc)}
              className={`w-full flex items-center h-10 px-3 rounded-lg transition-all duration-200 group ${activeDoc.id === doc.id
                ? "bg-white/10 text-white shadow-sm"
                : "text-white/60 hover:bg-white/5 hover:text-white"
                }`}
            >
              <div className={`${activeDoc.id === doc.id ? "text-[#60cdff]" : "text-white/60 group-hover:text-white"}`}>
                {doc.icon}
              </div>
              {sidebarOpen && (
                <span className="ml-3 font-medium fade-in truncate">
                  {doc.title}
                </span>
              )}
              {activeDoc.id === doc.id && sidebarOpen && (
                <div className="ml-auto w-1 h-4 bg-[#60cdff] rounded-full shadow-[0_0_8px_#60cdff]"></div>
              )}
            </button>
          ))}
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-white/5 text-xs text-center text-white/40">
          {sidebarOpen && "v1.0.0 • Local LLM Docs"}
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 relative flex flex-col min-w-0 bg-transparent">
        {/* Top Bar glass */}
        <div className="h-16 glass-panel flex items-center px-8 z-10 mx-4 mt-4 rounded-xl">
          <h1 className="text-xl font-semibold text-white flex items-center gap-3">
            <span className="text-[#60cdff]">{activeDoc.icon}</span>
            {activeDoc.title}
          </h1>
          <div className="ml-auto flex gap-2">
            <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-white/50">
              {activeDoc.file}
            </span>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-4 md:p-8 scroll-smooth">
          <div className="max-w-4xl mx-auto glass-panel rounded-2xl p-8 md:p-12 mb-8 min-h-[calc(100%-2rem)] fade-in">
            {loading ? (
              <div className="flex items-center justify-center h-64 text-white/50 animate-pulse">
                Cargando documentación...
              </div>
            ) : (
              <div className="markdown-body">
                <Markdown
                  remarkPlugins={[remarkGfm]}
                  components={{
                    code({ node, inline, className, children, ...props }) {
                      const match = /language-(\w+)/.exec(className || "");
                      return !inline && match ? (
                        <SyntaxHighlighter
                          style={vscDarkPlus}
                          language={match[1]}
                          PreTag="div"
                          customStyle={{ background: "transparent", padding: 0 }}
                          {...props}
                        >
                          {String(children).replace(/\n$/, "")}
                        </SyntaxHighlighter>
                      ) : (
                        <code className={className} {...props}>
                          {children}
                        </code>
                      );
                    },
                    // Custom components for alerts/notes if using blockquote syntax or similar
                    blockquote({ children }) {
                      // Check if content starts with [!NOTE] etc
                      return <blockquote>{children}</blockquote>;
                    }
                  }}
                >
                  {content}
                </Markdown>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
