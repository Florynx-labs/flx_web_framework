import type { HMREvent } from './hmr-client.js';

type OverlayState = { container: HTMLDivElement | null; timeoutId: ReturnType<typeof setTimeout> | null };
const state: OverlayState = { container: null, timeoutId: null };

function element<K extends keyof HTMLElementTagNameMap>(tag: K, className?: string, text?: string): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}
function getContainer(): HTMLDivElement {
  if (!state.container) {
    state.container = element('div');
    state.container.id = '__flx_dev_overlay';
    document.body.appendChild(state.container);
  }
  return state.container;
}
function clearTimer() {
  if (state.timeoutId) clearTimeout(state.timeoutId);
  state.timeoutId = null;
}
function hide() {
  clearTimer();
  state.container?.replaceChildren();
}
function showStatus(label: string, detail: string, tone: 'neutral' | 'success' = 'neutral') {
  const toast = element('div', 'flx-toast');
  const dot = element('span', 'flx-toast-dot ' + tone);
  const content = element('span', 'flx-toast-content');
  content.append(element('strong', '', label), element('span', '', detail));
  toast.append(dot, content);
  getContainer().replaceChildren(toast);
}
function showError(err: Extract<HMREvent, { type: 'compile-error' }>) {
  clearTimer();
  const backdrop = element('div', 'flx-error-backdrop');
  const dialog = element('section', 'flx-error-dialog');
  dialog.setAttribute('role', 'alertdialog');
  dialog.setAttribute('aria-modal', 'true');
  dialog.setAttribute('aria-labelledby', 'flx-error-title');
  const header = element('header', 'flx-error-header');
  const title = element('div', 'flx-error-title', 'FLX Build Error');
  title.id = 'flx-error-title';
  const close = element('button', 'flx-error-close', '×');
  close.type = 'button';
  close.setAttribute('aria-label', 'Close error overlay');
  close.addEventListener('click', hide);
  header.append(title, close);
  const body = element('div', 'flx-error-body');
  if (err.file) body.append(element('div', 'flx-error-file', err.file));
  if (typeof err.line === 'number') body.append(element('div', 'flx-error-location', 'Line ' + err.line + (err.col ? ', column ' + err.col : '')));
  body.append(element('pre', 'flx-error-message', err.message));
  const actions = element('div', 'flx-error-actions');
  if (err.file) {
    const editor = element('a', 'flx-error-action', 'Open in editor ↗');
    editor.href = 'vscode://file/' + encodeURI(err.file) + ':' + (err.line || 1) + ':' + (err.col || 1);
    actions.append(editor);
  }
  const copy = element('button', 'flx-error-action', 'Copy error');
  copy.type = 'button';
  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText('FLX Build Error\\n' + (err.file || '') + ':' + (err.line || 0) + ':' + (err.col || 0) + '\\n\\n' + err.message);
      copy.textContent = 'Copied';
    } catch { copy.textContent = 'Clipboard unavailable'; }
  });
  const dismiss = element('button', 'flx-error-action secondary', 'Dismiss');
  dismiss.type = 'button';
  dismiss.addEventListener('click', hide);
  actions.append(copy, dismiss);
  body.append(actions);
  dialog.append(header, body);
  backdrop.append(dialog);
  backdrop.addEventListener('click', event => { if (event.target === backdrop) hide(); });
  getContainer().replaceChildren(backdrop);
  close.focus();
}

const styles = [
  '#__flx_dev_overlay{position:relative;z-index:2147483000}',
  '.flx-toast{position:fixed;right:20px;bottom:20px;display:flex;align-items:center;gap:11px;padding:11px 15px;background:#101210;border:1px solid #303530;border-radius:9px;color:#ecefec;box-shadow:0 12px 40px #0008;font:13px ui-sans-serif,system-ui,sans-serif}',
  '.flx-toast-dot{width:8px;height:8px;border-radius:50%;background:#b2b8b2;flex:none}.flx-toast-dot.success{background:#00d982}',
  '.flx-toast-content{display:flex;gap:5px}.flx-toast-content span{color:#9aa19a}',
  '.flx-error-backdrop{position:fixed;inset:0;z-index:2147483001;display:flex;align-items:center;justify-content:center;padding:20px;background:#050605d9;backdrop-filter:blur(8px);font-family:ui-sans-serif,system-ui,sans-serif}',
  '.flx-error-dialog{width:min(760px,100%);max-height:min(80vh,760px);overflow:auto;background:#0d0f0d;border:1px solid #393e39;border-radius:12px;box-shadow:0 30px 100px #000b;color:#edf0ed}',
  '.flx-error-header{display:flex;align-items:center;justify-content:space-between;padding:16px 20px;border-bottom:1px solid #292e29}',
  '.flx-error-title{font-size:14px;font-weight:700;color:#ff7777}.flx-error-close{border:0;background:transparent;color:#aab0aa;font-size:24px;cursor:pointer}',
  '.flx-error-body{padding:20px}.flx-error-file{font:12px ui-monospace,monospace;color:#b6c2b6;overflow-wrap:anywhere;margin-bottom:6px}',
  '.flx-error-location{font:11px ui-monospace,monospace;color:#818981;margin-bottom:14px}',
  '.flx-error-message{margin:0 0 18px;padding:16px;background:#151815;border:1px solid #292e29;border-radius:8px;color:#f1dada;font:13px/1.65 ui-monospace,monospace;white-space:pre-wrap;overflow-wrap:anywhere;max-height:40vh;overflow:auto}',
  '.flx-error-actions{display:flex;gap:9px;flex-wrap:wrap}.flx-error-action{display:inline-flex;align-items:center;padding:8px 11px;border:1px solid #3a403a;border-radius:7px;background:#171b17;color:#e8ece8;text-decoration:none;font-size:12px;cursor:pointer}',
  '.flx-error-action.secondary{background:transparent;color:#aeb5ae}',
  '@media(max-width:600px){.flx-toast{right:12px;bottom:12px}.flx-error-backdrop{padding:10px}.flx-error-body{padding:14px}}'
].join('\\n');

export const FlxDevOverlay = {
  getContainer,
  showCompiling() {
    clearTimer();
    state.timeoutId = setTimeout(() => showStatus('Compiling', 'FLX is rebuilding affected modules…'), 160);
  },
  showSuccess(duration: number) {
    clearTimer();
    showStatus('Compiled', 'Ready in ' + Math.max(0, Math.round(duration)) + 'ms', 'success');\n    state.timeoutId = setTimeout(hide, 2000);
  },
  showError,
  hide,
  installStyles() {
    if (typeof document === 'undefined' || document.getElementById('__flx_dev_overlay_styles')) return;
    const style = element('style');
    style.id = '__flx_dev_overlay_styles';
    style.textContent = styles;
    document.head.appendChild(style);
  },
};

/** @deprecated Use FlxDevOverlay. */
export const VelixDevOverlay = FlxDevOverlay;
