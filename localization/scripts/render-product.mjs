export function esc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;");}
export function renderProduct(template,p,l,available,translations,hub){
 const t=translations[p]?.[l.code],h=hub[l.code];const map=t?.strings??null;
 let html=template;
 if(map){
  // Process HTML text and visible SVG text, but do not touch code, CSS, JSON, or tag attributes except accessibility text.
  const protectedBlocks=[];html=html.replace(/<(script|style)\b[\s\S]*?<\/\1>|<!--[\s\S]*?-->/gi,x=>{protectedBlocks.push(x);return `\u0001${protectedBlocks.length-1}\u0002`;});
  const found=new Set();html=html.replace(/>([^<>]+)</g,(all,raw)=>{const key=raw.trim();if(!Object.prototype.hasOwnProperty.call(map,key))return all;found.add(key);return ">"+raw.replace(key,()=>esc(map[key]))+"<";});
  html=html.replace(/\b(aria-label|alt|title)="([^"]+)"/g,(all,k,v)=>{if(!Object.prototype.hasOwnProperty.call(map,v))return all;found.add(v);return `${k}="${esc(map[v])}"`;});
  for(const k of Object.keys(map))if(!found.has(k))throw Error("Unused source key "+p+" "+l.code+" "+k);
  html=html.replace(/\u0001(\d+)\u0002/g,(_,i)=>protectedBlocks[Number(i)]);
  html=html.replace(/<title>[\s\S]*?<\/title>/,`<title>${esc(t.title)}</title>`).replace(/(<meta (?:name="description"|property="og:description"|name="twitter:description") content=")[^"]*"/g,(_,a)=>a+esc(t.description)+'"').replace(/(<meta (?:property="og:title"|name="twitter:title") content=")[^"]*"/g,(_,a)=>a+esc(t.title)+'"');
 }
 html=html.replace(/<html lang="[^"]+" dir="[^"]+">/,`<html lang="${l.code}" dir="${l.dir}">`).replace(/<link rel="(?:canonical|alternate)"[^>]*>/g,"").replace(/<meta property="og:(?:url|locale)"[^>]*>/g,"").replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/g,"").replace("</head>",'<meta name="robots" content="noindex,nofollow"></head>');
 const menu=`<details class="locale-picker"><summary aria-label="${esc(h.language)}">${esc(l.name)}</summary><nav aria-label="${esc(h.language)}">${available.map(x=>`<a href="../../${x.path}/${p}/" lang="${x.code}" hreflang="${x.code}" dir="${x.dir}"${x.code===l.code?' aria-current="page"':''}>${esc(x.name)}</a>`).join("")}</nav></details>`;
 html=html.replace(/<nav class="lang-switch"[^>]*>[\s\S]*?<\/nav>/,menu);
 html=html.replace(/href="\/"/g,'href="../"').replace(/href="\/(photo-care|media-converter)\/(?:en\/)?"/g,(_,x)=>`href="../${x}/"`).replace(/href="\/media-converter\/(en\/)?guides\/([^"]+)"/g,(_,lang,rest)=>`href="https://hrlxapp.github.io/media-converter/${l.code==="ar"?"":"en/"}guides/${rest}"`);
 html=html.replace(/(["'])\/(assets|css)\//g,"$1../../$2/");
 html=html.replace("</head>",`<style>.locale-picker{position:relative;flex-shrink:0}.locale-picker summary{cursor:pointer;display:flex;align-items:center;min-height:44px;padding:8px 13px;border:1px solid var(--border);border-radius:999px;background:var(--surface);color:var(--text);font:inherit;font-size:13px}.locale-picker nav{position:absolute;inset-inline-end:0;top:100%;margin-top:6px;max-height:60vh;width:min(240px,75vw);overflow:auto;background:var(--surface);border:1px solid var(--border);border-radius:16px;padding:5px;box-shadow:0 12px 32px #0008}.locale-picker nav a{display:flex;align-items:center;min-height:44px;padding:8px 12px;border-radius:10px}.locale-picker a[aria-current=page]{background:#22242A}.locale-picker a:focus-visible,.locale-picker summary:focus-visible{outline:2px solid var(--accent);outline-offset:-2px}.locale-preview-notice{max-width:760px;margin:0 auto;padding:0 20px 20px;text-align:center;font-size:13px;color:var(--text-2)}@media(max-width:420px){.locale-picker summary{max-width:36vw;overflow-wrap:anywhere}}</style></head>`);
 html=html.replace("</main>",`<p class="locale-preview-notice">${esc(h.externalNotice)}</p></main>`);
 if(!html.includes('content="noindex,nofollow"')||/rel="canonical"|application\/ld\+json|class="lang-switch"/.test(html)||!html.includes('href="../"'))throw Error("Preview metadata/route "+p+"/"+l.code);
 return html;
}
