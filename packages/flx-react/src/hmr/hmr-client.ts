import { FlxDevOverlay } from './dev-overlay.js';

export type HMREvent =
  | { type: 'file-changed'; file: string; timestamp: number }
  | { type: 'file-added'; file: string; timestamp: number }
  | { type: 'compile-start'; timestamp: number }
  | { type: 'compile-done'; duration: number; timestamp: number }
  | { type: 'compile-error'; message: string; file?: string; line?: number; col?: number; timestamp: number }
  | { type: 'full-reload'; timestamp: number };

let activeSocket: WebSocket | null = null;
let reconnectTimer: ReturnType<typeof setTimeout> | null = null;

export function initHMRClient() {
  if (typeof window === 'undefined' || typeof WebSocket === 'undefined') return;
  if (activeSocket && (activeSocket.readyState === WebSocket.OPEN || activeSocket.readyState === WebSocket.CONNECTING)) return;

  FlxDevOverlay.installStyles();
  const protocol = location.protocol === 'https:' ? 'wss:' : 'ws:';
  const socket = new WebSocket(protocol + '//' + location.host + '/__velix_hmr');
  activeSocket = socket;

  socket.onopen = () => console.info('[FLX HMR] Connected');
  socket.onmessage = event => {
    let data: HMREvent;
    try { data = JSON.parse(event.data) as HMREvent; } catch { return; }

    switch (data.type) {
      case 'compile-start':
        FlxDevOverlay.showCompiling();
        break;
      case 'compile-done':
        FlxDevOverlay.showSuccess(data.duration);
        window.setTimeout(() => FlxDevOverlay.hide(), 2000);
        break;
      case 'compile-error':
        FlxDevOverlay.showError(data);
        break;
      case 'full-reload':
        window.location.reload();
        break;
      case 'file-changed':
        if (!tryHotUpdate(data.file)) window.location.reload();
        break;
    }
  };

  socket.onerror = () => console.warn('[FLX HMR] Connection error');
  socket.onclose = () => {
    if (activeSocket === socket) activeSocket = null;
    console.info('[FLX HMR] Disconnected — retrying in 2s…');
    if (reconnectTimer) clearTimeout(reconnectTimer);
    reconnectTimer = setTimeout(() => {
      reconnectTimer = null;
      initHMRClient();
    }, 2000);
  };
}

function tryHotUpdate(file: string): boolean {
  if (file.endsWith('.css')) {
    document.querySelectorAll<HTMLLinkElement>('link[rel="stylesheet"]').forEach(link => {
      const url = new URL(link.href);
      url.searchParams.set('t', String(Date.now()));
      link.href = url.toString();
    });
    return true;
  }
  return false;
}
