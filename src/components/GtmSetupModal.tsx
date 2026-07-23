import React, { useState } from 'react';
import { X, Copy, Check, ExternalLink, ShieldCheck, Terminal, Code } from 'lucide-react';

interface GtmSetupModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const GtmSetupModal: React.FC<GtmSetupModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const [gtmId, setGtmId] = useState('GTM-PS82FTZ8');
  const [ga4Id, setGa4Id] = useState('G-DEMO45678');
  const [copiedScript, setCopiedScript] = useState(false);
  const [isInjected, setIsInjected] = useState(false);

  const gtmSnippet = `<!-- Google Tag Manager -->
<script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${gtmId}');</script>
<!-- End Google Tag Manager -->`;

  const ga4Snippet = `<!-- Global site tag (gtag.js) - Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=${ga4Id}"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', '${ga4Id}');
</script>`;

  const handleInjectScript = () => {
    if (typeof window !== 'undefined' && gtmId && !isInjected) {
      try {
        const script = document.createElement('script');
        script.text = `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${gtmId}');`;
        document.head.appendChild(script);
        setIsInjected(true);
      } catch (err) {
        console.error(err);
      }
    }
  };

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedScript(true);
    setTimeout(() => setCopiedScript(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md overflow-y-auto">
      <div
        className="bg-slate-900 border border-slate-800 rounded-2xl max-w-2xl w-full overflow-hidden shadow-2xl my-8 relative p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between pb-4 border-b border-slate-800">
          <div>
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <Terminal className="w-5 h-5 text-indigo-400" />
              <span>GA4 / GTM Connection Guide</span>
            </h2>
            <p className="text-xs text-slate-400">Connect your real Tag Manager container or copy standard tag code</p>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white bg-slate-800 rounded-lg transition-colors border border-slate-700"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="mt-5 space-y-5">
          
          {/* Inputs */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                GTM Container ID
              </label>
              <input
                type="text"
                value={gtmId}
                onChange={(e) => setGtmId(e.target.value)}
                placeholder="GTM-XXXXXXX"
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs font-mono text-indigo-300 focus:outline-none focus:border-indigo-500"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                GA4 Measurement ID
              </label>
              <input
                type="text"
                value={ga4Id}
                onChange={(e) => setGa4Id(e.target.value)}
                placeholder="G-XXXXXXXXXX"
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs font-mono text-indigo-300 focus:outline-none focus:border-indigo-500"
              />
            </div>
          </div>

          {/* GTM Tag Snippet */}
          <div>
            <div className="flex items-center justify-between text-xs text-slate-300 mb-1.5 font-semibold">
              <span className="flex items-center gap-1">
                <Code className="w-3.5 h-3.5 text-indigo-400" />
                Google Tag Manager Head Script
              </span>
              <button
                onClick={() => handleCopy(gtmSnippet)}
                className="text-[11px] bg-slate-800 hover:bg-slate-700 text-slate-200 px-2 py-1 rounded flex items-center gap-1"
              >
                {copiedScript ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                <span>{copiedScript ? 'Copied' : 'Copy'}</span>
              </button>
            </div>
            <pre className="text-[10px] font-mono text-indigo-300 bg-slate-950 p-3 rounded-xl border border-slate-800 overflow-x-auto max-h-32 scrollbar-thin">
              {gtmSnippet}
            </pre>
          </div>

          {/* Live Injection Tester */}
          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex items-center justify-between">
            <div>
              <div className="text-xs font-bold text-white">Live Container Injection</div>
              <p className="text-[11px] text-slate-400">
                Optionally inject this GTM container directly into the app preview to test with GTM Tag Assistant.
              </p>
            </div>
            <button
              onClick={handleInjectScript}
              disabled={isInjected}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                isInjected
                  ? 'bg-emerald-950 border border-emerald-700 text-emerald-300 cursor-default'
                  : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-600/20'
              }`}
            >
              {isInjected ? 'Script Injected ✓' : 'Inject Script'}
            </button>
          </div>

          {/* GA4 DebugView Instructions */}
          <div className="bg-indigo-950/40 p-4 rounded-xl border border-indigo-900/60 text-xs text-indigo-200 space-y-1.5">
            <div className="font-bold text-white flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-indigo-400" />
              <span>How to verify in GA4 DebugView</span>
            </div>
            <ol className="list-decimal list-inside space-y-1 text-slate-300 text-[11px]">
              <li>Use Google Tag Assistant or Chrome Extension "GA4 Debugger".</li>
              <li>Open Google Analytics 4 → Admin → <strong>DebugView</strong>.</li>
              <li>Perform actions in this store (Add to Cart, Checkout, Purchase).</li>
              <li>Watch events stream into DebugView in real time with exact parameters!</li>
            </ol>
          </div>

        </div>
      </div>
    </div>
  );
};
