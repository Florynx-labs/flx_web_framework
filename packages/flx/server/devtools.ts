/**
 * FLX 27 development inspector.
 * Only renders in development and reports browser-observed/runtime-injected data.
 */
import { VERSION } from '../version.js';

export interface DevToolsContext {
  version?: string;
  port?: number;
  host?: string;
  nodeVersion?: string;
  reactVersion?: string;
  tsVersion?: string;
}
export interface DevToolsState {
  status: 'idle' | 'rendering' | 'compiling' | 'navigating' | 'error';
  route?: string;
  timestamp?: number;
  error?: string;
}
function escapeHtml(value: unknown): string {
  return String(value ?? '').replace(/[&<>"']/g, character => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[character] || character);
}

export function generateDevToolsHtml(isDev: boolean, ctx: DevToolsContext = {}): string {
  if (!isDev) return '';
  const version = escapeHtml(ctx.version ?? VERSION);
  const host = escapeHtml(ctx.host ?? 'localhost');
  const port = Number.isFinite(ctx.port) ? Number(ctx.port) : 3000;
  const nodeVersion = escapeHtml(ctx.nodeVersion ?? process.version.replace(/^v/, ''));
  const reactVersion = escapeHtml(ctx.reactVersion ?? '—');
  const tsVersion = escapeHtml(ctx.tsVersion ?? '—');

  return \`
<style>
#__flx-devtools{font:13px ui-sans-serif,system-ui,-apple-system,"Segoe UI",sans-serif;color:#ecefec}
#__flx-devtools *{box-sizing:border-box}
#__flx-devtools-button{position:fixed;left:16px;bottom:16px;z-index:2147482000;width:42px;height:42px;border-radius:50%;border:1px solid #00d982;background:#0b0d0b;color:#00d982;box-shadow:0 5px 22px #0009;cursor:pointer;font-weight:800;font-size:13px}
#__flx-devtools-panel{display:none;position:fixed;left:16px;bottom:68px;z-index:2147482000;width:min(390px,calc(100vw - 32px));max-height:min(620px,calc(100vh - 92px));overflow:auto;background:#0c0e0c;border:1px solid #343a34;border-radius:12px;box-shadow:0 24px 80px #000b}
.__flx-dt-head{display:flex;align-items:center;justify-content:space-between;padding:13px 15px;border-bottom:1px solid #292e29}
.__flx-dt-brand{font-weight:750;letter-spacing:-.02em}
.__flx-dt-badge{font:11px ui-monospace,monospace;color:#00d982;margin-left:8px}
.__flx-dt-close{background:transparent;border:0;color:#9ba29b;font-size:20px;cursor:pointer}
.__flx-dt-tabs{display:flex;border-bottom:1px solid #292e29}
.__flx-dt-tab{flex:1;padding:10px 4px;background:transparent;border:0;border-bottom:2px solid transparent;color:#909890;font-size:12px;cursor:pointer}
.__flx-dt-tab[aria-selected="true"]{color:#00d982;border-bottom-color:#00d982}
.__flx-dt-content{padding:14px;display:none}
.__flx-dt-content.active{display:block}
.__flx-dt-label{margin:0 0 8px;color:#858d85;font-size:10px;letter-spacing:.1em;text-transform:uppercase}
.__flx-dt-row{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:10px 11px;margin-bottom:7px;background:#141714;border:1px solid #252b25;border-radius:7px}
.__flx-dt-key{color:#aeb5ae}
.__flx-dt-value{color:#f0f2f0;font:12px ui-monospace,monospace;text-align:right;overflow-wrap:anywhere}
.__flx-dt-muted{color:#818981;font-size:11px;line-height:1.5}
.__flx-dt-log{padding:9px 10px;margin:6px 0;background:#141714;border:1px solid #292e29;border-radius:7px;overflow-wrap:anywhere}
.__flx-dt-log strong{display:block;margin-bottom:4px;color:#ff8585;font-size:11px}
.__flx-dt-log span{color:#c8cec8;font:11px/1.5 ui-monospace,monospace;white-space:pre-wrap}
.__flx-dt-empty{padding:24px 8px;text-align:center;color:#7d857d;font-size:12px}
.__flx-dt-foot{padding:10px 14px;border-top:1px solid #292e29;display:flex;justify-content:space-between;gap:10px;color:#7f877f;font:10px ui-monospace,monospace}
@media(max-width:600px){#__flx-devtools-panel{left:8px;bottom:60px;width:calc(100vw - 16px)}#__flx-devtools-button{left:10px;bottom:10px}}
</style>
<div id="__flx-devtools">
  <button id="__flx-devtools-button" type="button" aria-label="Open FLX DevTools" title="FLX DevTools v\${version}">FLX</button>
  <section id="__flx-devtools-panel" aria-label="FLX DevTools">
    <header class="__flx-dt-head"><div><span class="__flx-dt-brand">FLX DevTools</span><span class="__flx-dt-badge">v\${version}</span></div><button class="__flx-dt-close" id="__flx-dt-close" type="button" aria-label="Close">×</button></header>
    <nav class="__flx-dt-tabs" aria-label="Inspector sections">
      <button class="__flx-dt-tab" type="button" data-tab="route" aria-selected="true">Route</button>
      <button class="__flx-dt-tab" type="button" data-tab="performance" aria-selected="false">Performance</button>
      <button class="__flx-dt-tab" type="button" data-tab="diagnostics" aria-selected="false">Diagnostics</button>
      <button class="__flx-dt-tab" type="button" data-tab="info" aria-selected="false">Info</button>
    </nav>
    <div class="__flx-dt-content active" data-panel="route">
      <p class="__flx-dt-label">Current location</p>
      <div class="__flx-dt-row"><span class="__flx-dt-key">Path</span><span class="__flx-dt-value" id="__flx-dt-route">/</span></div>
      <div class="__flx-dt-row"><span class="__flx-dt-key">Query string</span><span class="__flx-dt-value" id="__flx-dt-query">—</span></div>
      <div class="__flx-dt-row"><span class="__flx-dt-key">Document</span><span class="__flx-dt-value" id="__flx-dt-title">—</span></div>
      <p class="__flx-dt-muted">Route details reflect the active URL. Segment metadata will be shown when the FLX router exposes its manifest.</p>
    </div>
    <div class="__flx-dt-content" data-panel="performance">
      <p class="__flx-dt-label">Web performance</p>
      <div class="__flx-dt-row"><span class="__flx-dt-key">FCP</span><span class="__flx-dt-value" id="__flx-dt-fcp">—</span></div>
      <div class="__flx-dt-row"><span class="__flx-dt-key">LCP</span><span class="__flx-dt-value" id="__flx-dt-lcp">—</span></div>
      <div class="__flx-dt-row"><span class="__flx-dt-key">CLS</span><span class="__flx-dt-value" id="__flx-dt-cls">—</span></div>
      <div class="__flx-dt-row"><span class="__flx-dt-key">TTFB</span><span class="__flx-dt-value" id="__flx-dt-ttfb">—</span></div>
      <div class="__flx-dt-row"><span class="__flx-dt-key">Last compile</span><span class="__flx-dt-value" id="__flx-dt-build">—</span></div>
      <p class="__flx-dt-muted">Metrics use browser Performance APIs when supported.</p>
    </div>
    <div class="__flx-dt-content" data-panel="diagnostics">
      <p class="__flx-dt-label">Runtime diagnostics</p>
      <div id="__flx-dt-logs"><div class="__flx-dt-empty">No runtime errors detected.</div></div>
      <button id="__flx-dt-clear" type="button" class="__flx-dt-tab" style="width:auto;border:1px solid #343a34;border-radius:6px;margin-top:8px">Clear diagnostics</button>
    </div>
    <div class="__flx-dt-content" data-panel="info">
      <p class="__flx-dt-label">Runtime environment</p>
      <div class="__flx-dt-row"><span class="__flx-dt-key">Framework</span><span class="__flx-dt-value">FLX \${version}</span></div>
      <div class="__flx-dt-row"><span class="__flx-dt-key">Node.js</span><span class="__flx-dt-value">\${nodeVersion}</span></div>
      <div class="__flx-dt-row"><span class="__flx-dt-key">React</span><span class="__flx-dt-value">\${reactVersion}</span></div>
      <div class="__flx-dt-row"><span class="__flx-dt-key">TypeScript</span><span class="__flx-dt-value">\${tsVersion}</span></div>
      <div class="__flx-dt-row"><span class="__flx-dt-key">Mode</span><span class="__flx-dt-value">Development</span></div>
    </div>
    <footer class="__flx-dt-foot"><span>\${host}:\${port}</span><span id="__flx-dt-connection">HMR connecting…</span></footer>
  </section>
</div>
<script>
(function(){
  var root=document.getElementById('__flx-devtools');
  if(!root||root.dataset.initialized==='true')return;
  root.dataset.initialized='true';
  var panel=root.querySelector('#__flx-devtools-panel'),button=root.querySelector('#__flx-devtools-button');
  function setOpen(open){panel.style.display=open?'block':'none';button.setAttribute('aria-expanded',String(open));}
  button.addEventListener('click',function(){setOpen(panel.style.display!=='block');});
  root.querySelector('#__flx-dt-close').addEventListener('click',function(){setOpen(false);});
  document.addEventListener('keydown',function(event){if(event.key==='Escape')setOpen(false);});
  root.querySelectorAll('[data-tab]').forEach(function(tab){tab.addEventListener('click',function(){
    var name=tab.getAttribute('data-tab');
    root.querySelectorAll('[data-tab]').forEach(function(item){item.setAttribute('aria-selected',String(item===tab));});
    root.querySelectorAll('[data-panel]').forEach(function(item){item.classList.toggle('active',item.getAttribute('data-panel')===name);});
  });});
  function updateRoute(){
    root.querySelector('#__flx-dt-route').textContent=location.pathname;
    root.querySelector('#__flx-dt-query').textContent=location.search||'—';
    root.querySelector('#__flx-dt-title').textContent=document.title||'—';
  }
  updateRoute();window.addEventListener('popstate',updateRoute);
  var diagnostics=[],logs=root.querySelector('#__flx-dt-logs');
  function addDiagnostic(label,message){
    diagnostics.unshift({label:label,message:String(message||'Unknown error')});diagnostics=diagnostics.slice(0,20);
    logs.replaceChildren();
    diagnostics.forEach(function(item){var row=document.createElement('div');row.className='__flx-dt-log';var heading=document.createElement('strong');heading.textContent=item.label;var detail=document.createElement('span');detail.textContent=item.message;row.append(heading,detail);logs.append(row);});
  }
  window.addEventListener('error',function(event){addDiagnostic('Runtime error',event.message+' ('+(event.filename||'unknown')+':'+(event.lineno||0)+')');});
  window.addEventListener('unhandledrejection',function(event){var reason=event.reason;addDiagnostic('Unhandled promise rejection',reason&&reason.stack||reason&&reason.message||String(reason));});
  root.querySelector('#__flx-dt-clear').addEventListener('click',function(){diagnostics=[];logs.replaceChildren();var empty=document.createElement('div');empty.className='__flx-dt-empty';empty.textContent='No runtime errors detected.';logs.append(empty);});
  function fmt(value){return value<1000?Math.round(value)+'ms':(value/1000).toFixed(2)+'s';}
  function observe(type,callback){try{if(typeof PerformanceObserver==='undefined'||!PerformanceObserver.supportedEntryTypes||!PerformanceObserver.supportedEntryTypes.includes(type))return;new PerformanceObserver(function(list){callback(list.getEntries());}).observe({type:type,buffered:true});}catch(_){}}
  observe('paint',function(entries){var entry=entries.find(function(item){return item.name==='first-contentful-paint';});if(entry)root.querySelector('#__flx-dt-fcp').textContent=fmt(entry.startTime);});
  observe('largest-contentful-paint',function(entries){var entry=entries[entries.length-1];if(entry)root.querySelector('#__flx-dt-lcp').textContent=fmt(entry.startTime);});
  var cls=0;observe('layout-shift',function(entries){entries.forEach(function(entry){if(!entry.hadRecentInput)cls+=entry.value;});root.querySelector('#__flx-dt-cls').textContent=cls.toFixed(3);});
  observe('navigation',function(entries){var entry=entries[0];if(entry)root.querySelector('#__flx-dt-ttfb').textContent=fmt(entry.responseStart-entry.requestStart);});
  var build=root.querySelector('#__flx-dt-build'),connection=root.querySelector('#__flx-dt-connection');
  var socket;try{socket=new WebSocket((location.protocol==='https:'?'wss://':'ws://')+location.host+'/__velix_hmr');}catch(_){}
  if(socket){
    socket.addEventListener('open',function(){connection.textContent='HMR connected';});
    socket.addEventListener('close',function(){connection.textContent='HMR disconnected';});
    socket.addEventListener('error',function(){connection.textContent='HMR connection error';});
    socket.addEventListener('message',function(event){try{var data=JSON.parse(event.data);if(data.type==='compile-done')build.textContent=Math.round(data.duration)+'ms';else if(data.type==='compile-error')addDiagnostic('Build error',data.message);}catch(_){}});
  }else connection.textContent='HMR unavailable';
})();
</script>\`;
}
