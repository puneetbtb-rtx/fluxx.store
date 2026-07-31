import { useState, useEffect } from 'react';
import { RefreshCw, Monitor, Tablet, ShieldAlert } from 'lucide-react';

interface ThemeDemoSimulatorProps {
  theme: {
    theme_name: string;
    folder_name: string;
    niche: string;
  };
  device: 'desktop' | 'mobile';
  onClose?: () => void;
}

export default function ThemeDemoSimulator({ theme, device: initialDevice }: ThemeDemoSimulatorProps) {
  const [device, setDevice] = useState<'desktop' | 'mobile'>(initialDevice);
  const [loading, setLoading] = useState(true);
  const [compiledHtml, setCompiledHtml] = useState<string>('');
  const [error, setError] = useState<string | null>(null);

  // Set device based on initial value changes
  useEffect(() => {
    setDevice(initialDevice);
  }, [initialDevice]);

  // Clean and compile liquid on theme change
  useEffect(() => {
    let isMounted = true;
    setLoading(true);
    setError(null);

    async function compile() {
      try {
        const folder = theme.folder_name;
        let imgPath = '';
        if (folder === 'aura-theme') {
          // Aura only has a mobile high-res screenshot
          imgPath = '/theme-previews/aura-syndicate.jpg';
        } else {
          imgPath = device === 'mobile' 
            ? `/theme-previews/${folder.replace('-theme', '')}-mobile.jpg`
            : `/theme-previews/${folder.replace('-theme', '')}.jpg`;
        }

        if (!isMounted) return;

        // Construct document containing only the high-res screenshot layout
        const fullDoc = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="robots" content="noindex, nofollow, noarchive, nosnippet">
  <title>${theme.theme_name} Zoomed Screenshot View</title>
  <style>
    /* Prevent text selection and drag copy */
    body, html {
      margin: 0;
      padding: 0;
      width: 100%;
      height: 100%;
      -webkit-user-select: none !important;
      -moz-user-select: none !important;
      -ms-user-select: none !important;
      user-select: none !important;
      background-color: #0d0f17; /* Matches portal dark background */
      overflow-x: hidden;
      overflow-y: auto;
    }

    .screenshot-container {
      position: relative;
      width: 100%;
      display: flex;
      flex-direction: column;
      align-items: center;
    }

    @keyframes fadeInUp {
      from {
        opacity: 0;
        transform: translateY(24px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    .screenshot-img {
      width: 100%;
      height: auto;
      display: block;
      -webkit-user-drag: none !important;
      pointer-events: none !important;
      animation: fadeInUp 0.7s cubic-bezier(0.16, 1, 0.3, 1) forwards;
    }

    /* Screen Capture Protection Overlay Watermark styling */
    .screenshot-watermark-overlay {
      position: fixed;
      inset: 0;
      z-index: 99999;
      pointer-events: none;
      background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='250' height='250' viewBox='0 0 250 250'><text fill='rgba(255,255,255,0.06)' font-size='10' font-family='monospace' x='20' y='120' transform='rotate(-30 120 120)'>FLUXX STORE DEMO PREVIEW - PROTECTED</text></svg>");
      background-repeat: repeat;
    }

    /* Print media capture protection */
    @media print {
      body, html {
        display: none !important;
        visibility: hidden !important;
      }
    }

    /* Blur screen state when focus is lost */
    body.is-captured-blurred {
      filter: blur(35px) !important;
      transition: filter 0.2s ease;
    }
  </style>
</head>
<body>
  <!-- Watermark grid overlay -->
  <div class="screenshot-watermark-overlay"></div>

  <div class="screenshot-container">
    <img src="${imgPath}" class="screenshot-img" alt="${theme.theme_name} Zoomed Preview" />
  </div>

  <script>
    // Protection script: disable copy/paste, dragging, print screen, and blur on focus loss
    document.addEventListener('contextmenu', e => e.preventDefault());
    document.addEventListener('copy', e => e.preventDefault());
    document.addEventListener('cut', e => e.preventDefault());
    
    // Prevent print screen key, print commands
    window.addEventListener('keyup', (e) => {
      if (e.key === 'PrintScreen') {
        navigator.clipboard.writeText('');
        alert('Screenshots are disabled for this preview.');
      }
    });

    document.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && (e.key === 'p' || e.key === 'P')) {
        e.preventDefault();
        e.stopImmediatePropagation();
      }
      if ((e.ctrlKey || e.metaKey) && (e.key === 's' || e.key === 'S')) {
        e.preventDefault();
      }
    });

    // Detect focus loss (OS/system screenshots or window switching) and blur
    window.addEventListener('blur', () => {
      document.body.classList.add('is-captured-blurred');
    });

    window.addEventListener('focus', () => {
      document.body.classList.remove('is-captured-blurred');
    });
  </script>
</body>
</html>`;

        setCompiledHtml(fullDoc);
        setLoading(false);
      } catch (err: any) {
        if (!isMounted) return;
        setError(err.message || 'Error occurred loading theme image preview.');
        setLoading(false);
      }
    }

    compile();
    return () => {
      isMounted = false;
    };
  }, [theme, device]);

  return (
    <div className="w-full flex flex-col h-full bg-slate-900 border border-slate-700 rounded overflow-hidden">
      {/* Simulator Control Header bar */}
      <div className="bg-slate-950 px-4 py-3 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <span className="w-2.5 h-2.5 rounded-full bg-red-500"></span>
          <span className="w-2.5 h-2.5 rounded-full bg-yellow-500"></span>
          <span className="w-2.5 h-2.5 rounded-full bg-green-500"></span>
          <span className="text-slate-400 text-[10px] font-mono font-bold uppercase ml-2 tracking-wider">
            {theme.theme_name} LIVE SIMULATOR
          </span>
        </div>

        {/* Viewport Toggles */}
        <div className="flex items-center bg-slate-900 border border-slate-800 p-0.5 rounded">
          <button 
            onClick={() => setDevice('desktop')}
            className={`px-3 py-1 rounded text-[9px] font-mono font-bold uppercase tracking-wider flex items-center space-x-1 transition-all ${
              device === 'desktop' ? 'bg-[#4648d4] text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Monitor className="w-3 h-3" />
            <span>Desktop</span>
          </button>
          <button 
            onClick={() => setDevice('mobile')}
            className={`px-3 py-1 rounded text-[9px] font-mono font-bold uppercase tracking-wider flex items-center space-x-1 transition-all ${
              device === 'mobile' ? 'bg-[#4648d4] text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Tablet className="w-3 h-3" />
            <span>Mobile</span>
          </button>
        </div>

        {/* Security Info Indicator */}
        <div className="flex items-center space-x-1 bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 rounded text-[8px] font-mono font-bold text-amber-500 uppercase tracking-widest">
          <ShieldAlert className="w-3 h-3 animate-pulse" />
          <span>Protected View</span>
        </div>
      </div>

      {/* Simulator Workspace Screen */}
      <div className="flex-1 bg-slate-900/40 p-4 md:p-8 flex items-center justify-center overflow-auto min-h-[480px]">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-16 space-y-3">
            <RefreshCw className="w-7 h-7 text-[#4648d4] animate-spin" />
            <span className="text-slate-400 text-[10px] font-mono uppercase tracking-widest animate-pulse">Compiling Theme Liquid...</span>
          </div>
        ) : error ? (
          <div className="text-red-400 text-xs font-mono p-4 border border-red-500/20 bg-red-500/5 rounded">
            Error: {error}
          </div>
        ) : (
          <div 
            className="transition-all duration-300 ease-in-out flex items-center justify-center w-full"
            style={{ maxWidth: device === 'mobile' ? '395px' : '100%' }}
          >
            {device === 'mobile' ? (
              /* Phone Shell */
              <div className="relative border-[10px] border-slate-950 bg-[#FFF8F4] w-full h-[620px] rounded-[36px] shadow-2xl overflow-hidden flex flex-col">
                {/* Speaker pill notch */}
                <div className="absolute top-0 inset-x-0 h-4 flex justify-center z-50">
                  <div className="w-20 h-2 bg-slate-950 rounded-b-lg"></div>
                </div>
                <iframe 
                  srcDoc={compiledHtml}
                  className="w-full h-full border-none pt-4 bg-[#FFF8F4] overflow-y-auto"
                  title="Mobile Viewport"
                  sandbox="allow-scripts allow-same-origin"
                />
                {/* Home Indicator line */}
                <div className="absolute bottom-1.5 inset-x-0 h-1 flex justify-center z-50">
                  <div className="w-24 h-1 bg-slate-950 rounded-full opacity-60"></div>
                </div>
              </div>
            ) : (
              /* Desktop Browser view */
              <div className="w-full bg-[#FFF8F4] border border-slate-800 rounded shadow-2xl overflow-hidden flex flex-col h-[520px]">
                {/* Browser bar */}
                <div className="bg-slate-950 px-4 py-2 border-b border-slate-800 flex items-center space-x-1.5 shrink-0">
                  <span className="w-2 h-2 rounded-full bg-slate-800"></span>
                  <span className="w-2 h-2 rounded-full bg-slate-800"></span>
                  <span className="w-2 h-2 rounded-full bg-slate-800"></span>
                  <div className="flex-1 mx-4 bg-slate-900 border border-slate-800 rounded px-3 py-0.5 text-center text-slate-500 text-[8px] font-mono truncate">
                    https://{theme.folder_name}.fluxx-demo.myshopify.com
                  </div>
                </div>
                <iframe 
                  srcDoc={compiledHtml}
                  className="w-full flex-1 border-none bg-[#FFF8F4]"
                  title="Desktop Viewport"
                  sandbox="allow-scripts allow-same-origin"
                />
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
