/* ==========================================================================
   sone create — Base44 Full-Stack Studio Engine (sonecreate.js)
   ========================================================================== */

let credits = 48;
let currentTemplate = 'chatbot';

const templates = {
  chatbot: {
    title: "AI Support Assistant",
    html: `
      <div class="p-4 border-b border-zinc-800 flex items-center justify-between bg-zinc-900/50">
        <div class="flex items-center gap-2.5">
          <div class="status-dot-live"></div>
          <span class="font-semibold text-sm">Sone AI Assistant</span>
        </div>
        <span class="text-xs px-2 py-1 rounded bg-zinc-800 text-zinc-400">Auth: Signed in as Guest</span>
      </div>
      <div id="chatBox" class="flex-1 p-5 space-y-4 overflow-y-auto max-h-[340px]">
        <div class="bg-zinc-900 border border-zinc-800 rounded-lg p-3 text-xs max-w-md text-zinc-300">
          Hello! I am your live preview AI assistant. Type a message below to test how your app responds.
        </div>
      </div>
      <div class="p-4 border-t border-zinc-800 flex gap-2">
        <input id="chatInput" type="text" placeholder="Ask something..." class="sone-input flex-1 px-3 py-2 text-xs" onkeydown="if(event.key==='Enter') sendDemoChat()" />
        <button onclick="sendDemoChat()" class="bg-indigo-600 hover:bg-indigo-500 px-4 py-2 rounded-lg text-xs font-medium text-white">Send</button>
      </div>`,
    code: `export default function SupportChat() {\n  const [messages, setMessages] = useState([]);\n  // Connected to sone-ai-flash endpoint\n  return <ChatWindow stream={true} authRequired={false} />;\n}`
  },
  dashboard: {
    title: "SaaS Analytics Hub",
    html: `
      <div class="p-5 space-y-5">
        <div class="flex items-center justify-between border-b border-zinc-800 pb-4">
          <div>
            <h2 class="text-base font-semibold">Revenue & Usage Overview</h2>
            <p class="text-xs text-zinc-400">Real-time metrics synced from built-in database</p>
          </div>
          <button class="bg-zinc-800 hover:bg-zinc-700 text-xs px-3 py-1.5 rounded-lg">Export CSV</button>
        </div>
        <div class="grid grid-cols-3 gap-4">
          <div class="bg-zinc-900 border border-zinc-800 p-4 rounded-xl">
            <div class="text-xs text-zinc-400">Monthly Recurring</div>
            <div class="text-xl font-bold mt-1 text-emerald-400">$24,850</div>
          </div>
          <div class="bg-zinc-900 border border-zinc-800 p-4 rounded-xl">
            <div class="text-xs text-zinc-400">Active Users</div>
            <div class="text-xl font-bold mt-1 text-indigo-400">1,429</div>
          </div>
          <div class="bg-zinc-900 border border-zinc-800 p-4 rounded-xl">
            <div class="text-xs text-zinc-400">API Latency</div>
            <div class="text-xl font-bold mt-1 text-purple-400">38ms</div>
          </div>
        </div>
      </div>`,
    code: `export default async function AnalyticsDashboard() {\n  const stats = await db.metrics.aggregate();\n  return <MetricsGrid data={stats} />;\n}`
  },
  store: {
    title: "Digital Storefront",
    html: `
      <div class="p-5 space-y-4">
        <div class="flex items-center justify-between border-b border-zinc-800 pb-3">
          <span class="font-semibold text-sm">Sone Creator Assets</span>
          <span class="text-xs bg-indigo-500/20 text-indigo-300 px-2.5 py-1 rounded-full">Cart (0)</span>
        </div>
        <div class="grid grid-cols-2 gap-4">
          <div class="bg-zinc-900 border border-zinc-800 p-4 rounded-xl flex flex-col justify-between">
            <div>
              <div class="text-2xl mb-2">🎨</div>
              <div class="font-semibold text-sm">UI Component Kit Pro</div>
              <p class="text-xs text-zinc-400 mt-1">120+ dark-mode Tailwind blocks.</p>
            </div>
            <div class="mt-4 flex items-center justify-between">
              <span class="font-mono font-bold text-sm">$49</span>
              <button class="bg-indigo-600 hover:bg-indigo-500 text-xs px-3 py-1.5 rounded-lg text-white">Buy Now</button>
            </div>
          </div>
          <div class="bg-zinc-900 border border-zinc-800 p-4 rounded-xl flex flex-col justify-between">
            <div>
              <div class="text-2xl mb-2">⚡</div>
              <div class="font-semibold text-sm">SaaS Starter Boilerplate</div>
              <p class="text-xs text-zinc-400 mt-1">Auth, billing, and DB pre-wired.</p>
            </div>
            <div class="mt-4 flex items-center justify-between">
              <span class="font-mono font-bold text-sm">$79</span>
              <button class="bg-indigo-600 hover:bg-indigo-500 text-xs px-3 py-1.5 rounded-lg text-white">Buy Now</button>
            </div>
          </div>
        </div>
      </div>`,
    code: `export default function Storefront() {\n  const products = useProducts();\n  return <ProductCatalog items={products} checkout="stripe" />;\n}`
  }
};

// Append logs to the built-in IDE terminal
function logTerminal(msg, colorClass = 'text-zinc-400') {
  const term = document.getElementById('terminalLog');
  if (!term) return;
  const line = document.createElement('div');
  line.className = colorClass;
  line.textContent = msg;
  term.appendChild(line);
  term.scrollTop = term.scrollHeight;
}

// Switch between starter templates
function loadTemplate(key) {
  currentTemplate = key;
  document.querySelectorAll('.tpl-btn').forEach(btn => {
    btn.className = 'tpl-btn text-left px-3 py-2 rounded-lg text-xs font-medium text-zinc-400 hover:bg-zinc-800/60 hover:text-zinc-200 border border-transparent flex items-center justify-between';
  });

  const activeBtn = document.getElementById('tpl-' + key);
  if (activeBtn) {
    activeBtn.className = 'tpl-btn text-left px-3 py-2 rounded-lg text-xs font-medium bg-indigo-600/20 text-indigo-300 border border-indigo-500/30 flex items-center justify-between';
  }

  const previewEl = document.getElementById('view-preview');
  const codeEl = document.getElementById('codeOutput');
  if (previewEl) previewEl.innerHTML = templates[key].html;
  if (codeEl) codeEl.textContent = templates[key].code;

  logTerminal(`[template] Loaded "${templates[key].title}"`, 'text-indigo-400');
}

// Interactive demo chat inside the Live Preview pane
function sendDemoChat() {
  const input = document.getElementById('chatInput');
  const box = document.getElementById('chatBox');
  if (!input || !box || !input.value.trim()) return;

  const userMsg = document.createElement('div');
  userMsg.className = 'bg-indigo-600 text-white rounded-lg p-3 text-xs max-w-md ml-auto';
  userMsg.textContent = input.value;
  box.appendChild(userMsg);

  const promptText = input.value;
  input.value = '';

  setTimeout(() => {
    const tempVal = document.getElementById('tempVal')?.textContent || '0.7';
    const aiMsg = document.createElement('div');
    aiMsg.className = 'bg-zinc-900 border border-zinc-800 rounded-lg p-3 text-xs max-w-md text-zinc-300';
    aiMsg.textContent = `Simulated AI response to: "${promptText}" (Temp: ${tempVal})`;
    box.appendChild(aiMsg);
    box.scrollTop = box.scrollHeight;
  }, 400);
}

// Simulate AI Vibe Coding prompt build
function runVibeBuild() {
  const promptInput = document.getElementById('vibePrompt');
  const prompt = promptInput ? promptInput.value.trim() : '';

  if (!prompt) {
    logTerminal('[warn] Enter a prompt description first.', 'text-amber-400');
    return;
  }

  if (credits > 0) {
    credits--;
    const counter = document.getElementById('creditCounter');
    if (counter) counter.textContent = `${credits} / 50`;
  }

  logTerminal(`[vibe] Applying prompt: "${prompt}"...`, 'text-purple-400');

  const preview = document.getElementById('view-preview');
  if (preview) {
    const banner = document.createElement('div');
    banner.className = 'bg-indigo-600/20 border-b border-indigo-500/30 px-4 py-2 text-xs text-indigo-300 flex justify-between items-center';
    banner.innerHTML = `<span>✨ Custom Feature Applied: <strong>${prompt}</strong></span><button onclick="this.parentElement.remove()" class="text-xs opacity-70 hover:opacity-100">✕</button>`;
    preview.prepend(banner);
  }

  promptInput.value = '';
  logTerminal('[build] Hot-reloaded preview successfully.', 'text-emerald-400');
}

// Generate random staging URL
function generateRandomUrl() {
  const slug = Math.random().toString(36).substring(2, 7);
  const newUrl = `app-${slug}.https://sone.com`;
  const urlInput = document.getElementById('urlDisplay');
  if (urlInput) urlInput.value = newUrl;
  logTerminal(`[deploy] Provisioned staging URL: https://${newUrl}`, 'text-sky-400');
}

// Copy active URL to clipboard
function copyUrl() {
  const urlInput = document.getElementById('urlDisplay');
  if (!urlInput) return;
  navigator.clipboard.writeText('https://' + urlInput.value);
  const btn = document.getElementById('copyBtn');
  if (btn) {
    btn.textContent = 'Copied!';
    setTimeout(() => btn.textContent = 'Copy', 1500);
  }
}

// Simulate 1-click deployment
function simulateDeploy() {
  const urlVal = document.getElementById('urlDisplay')?.value || 'https://sone.com';
  logTerminal('[publish] Bundling assets & pushing to edge network...', 'text-indigo-400');
  setTimeout(() => {
    logTerminal(`[live] App is live at https://${urlVal}`, 'text-emerald-400');
  }, 600);
}

// Switch between Preview, Code Inspector, and Database tabs
function switchTab(tab) {
  ['preview', 'code', 'db'].forEach(t => {
    const view = document.getElementById('view-' + t);
    const btn = document.getElementById('tab-' + t);
    if (view) view.classList.add('hidden');
    if (btn) btn.className = 'px-3 py-1 rounded text-xs font-medium text-zinc-400 hover:text-zinc-200';
  });

  const activeView = document.getElementById('view-' + tab);
  const activeBtn = document.getElementById('tab-' + tab);
  <script src="sonecreate.js"></script>
</body>
