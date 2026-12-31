import { FlxDevOverlay } from './dev-overlay.js';

export type HMREvent =
  | { type: 'file-changed'; file: string; timestamp: number }
  | { type: 'file-added';   file: string; timestamp: number }
  | { type: 'compile-start'; timestamp: number }
  | { type: 'compile-done'; duration: number; timestamp: number }
  | { type: 'compile-error'; message: string; file?: string; line?: number; col?: number; timestamp: number }
  | { type: 'full-reload';  timestamp: number };

let reconnectTimer: ReturnType<typeof setTimeout> | null = null;\nlet activeSocket: WebSocket | null = null;\n\nexport function initHMRClient() {\n  if (activeSocket && (activeSocket.readyState === WebSocket.OPEN || activeSocket.readyState === WebSocket.CONNECTING)) return;\n  FlxDevOverlay.installStyles();
  const protocol = location.protocol === 'https:' ? 'wss:' : 'ws:';\n  const ws = new WebSocket(`${protocol}//${location.host}/__velix_hmr`);\n  activeSocket = ws;

  ws.onopen = () => console.log('[FLX HMR] Connected');

  ws.onmessage = (event) => {
    let data: HMREvent;\n    try { data = JSON.parse(event.data) as HMREvent; } catch { return; }
    switch (data.type) {
      case 'compile-start':
        FlxDevOverlay.showCompiling();
        break;
      case 'compile-done':
        VelixDevOverlay.showSuccess(data.duration);
        setTimeout(() => VelixDevOverlay.hide(), 2000);
        break;
      case 'compile-error':
        VelixDevOverlay.showError(data);
        break;
      case 'full-reload':
        window.location.reload();
        break;
      case 'file-changed':
        if (!tryHotUpdate(data.file)) window.location.reload();
        break;
    }
  };

  ws.onclose = () => {
    console.log('[Velix HMR] Disconnected — retrying in 2s...');
    if (reconnectTimer) clearTimeout(reconnectTimer);\n    reconnectTimer = setTimeout(() => { activeSocket = null; initHMRClient(); }, 2000);
  };
}

function tryHotUpdate(file: string): boolean {
  // Hot update CSS sans reload
  if (file.endsWith('.css')) {
    document.querySelectorAll<HTMLLinkElement>('link[rel="stylesheet"]').forEach(link => {
      link.href = link.href.split('?')[0] + '?t=' + Date.now();
    });
    return true;
  }
  return false;
}
