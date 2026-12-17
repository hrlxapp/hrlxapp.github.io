import fs from 'node:fs';
import {renderHome} from './render-home.mjs';
import {renderProduct} from './render-product.mjs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'../..');
const locales=JSON.parse(fs.readFileSync(path.join(root,'localization/locales.json'),'utf8')).locales;
const catalog=JSON.parse(fs.readFileSync(path.join(root,'localization/hub-catalog.json'),'utf8'));
const homeCatalog=JSON.parse(fs.readFileSync(path.join(root,'localization/home-catalog.json'),'utf8'));
const homeKeys=["menu","close","products","about","support","explore","overview","eyebrow","tagline","desc","aboutCta","appsTitle","appsDesc","details","photoTag","photoDesc","mediaTag","mediaDesc","why","distinct","benefitDesc","t1","d1","t2","d2","t3","d3","footerBlurb","company"];
const productCatalog=JSON.parse(fs.readFileSync(path.join(root,'localization/product-catalog.json'),'utf8'));
const productPages=['photo-care','media-converter'];
// A new locale must match every source translation key, not just contain a catalog object.
for(const p of productPages){const reference=Object.keys(productCatalog[p].ja.strings).sort();for(const [code,entry] of Object.entries(productCatalog[p])){const keys=Object.keys(entry.strings??{}).sort();if(!locales.some(l=>l.code===code)||JSON.stringify(keys)!==JSON.stringify(reference)||keys.some(k=>typeof entry.strings[k]!=='string'||!entry.strings[k].trim())||!entry.title?.trim()||!entry.description?.trim())throw Error('Incomplete product catalog '+p+' '+code);}}
const productLocales=locales.filter(l=>['ar','en'].includes(l.code)||productPages.every(p=>productCatalog[p]?.[l.code]));
const fields=["language","back","photo","media","supportTitle","supportIntro","supportAction","supportContact","privacyTitle","privacyIntro","privacyAction","privacyContact","termsTitle","termsIntro","termsAction","termsContact","externalNotice"];
function render(template,page,locale,locales,catalog){
const esc=s=>String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;");
const t=catalog[locale.code], data={back:t.back,title:t[page+"Title"],intro:t[page+"Intro"],action:t[page+"Action"],contact:t[page+"Contact"]};
let html=template.replace(/<html lang="[^"]+" dir="[^"]+">/,`<html lang="${locale.code}" dir="${locale.dir}">`);
html=html.replace(/<title>[\s\S]*?<\/title>/,`<title>${esc(data.title)} | HRLX</title>`).replace(/<meta name="description" content="[^"]*">/,`<meta name="description" content="${esc(data.intro)}">`).replace(/<meta property="og:title" content="[^"]*">/,`<meta property="og:title" content="${esc(data.title)} | HRLX">`).replace(/<meta property="og:description" content="[^"]*">/,`<meta property="og:description" content="${esc(data.intro)}">`).replace(/<link rel="canonical" href="[^"]*">/,"<meta name=\"robots\" content=\"noindex,nofollow\">");
html=html.replace(/<script>const labels=[\s\S]*?<\/script>/,"");
html=html.replace(/(data-key="([^"]+)">)[^<]*(<)/g,(_,a,k,b)=>{if(!(k in data))throw Error("Unknown template key "+k);return a+esc(data[k])+b;}).replace(/(data-desc="([01])">)[^<]*(<)/g,(_,a,k,b)=>a+esc(k==="0"?t.photo:t.media)+b);
html=html.replace(/<section class="apps" aria-label="[^"]*">/,`<section class="apps" aria-label="${esc(data.title)}">`);
const options=locales.map(l=>`<a href="../../${l.path}/${page}/" lang="${l.code}" hreflang="${l.code}" dir="${l.dir}"${l.code===locale.code?' aria-current="page"':''}>${esc(l.name)}</a>`).join("");
// From /<locale>/<page>/, ../../ reaches the preview root.
const menu=`<details class="locale-picker"><summary aria-label="${esc(t.language)}">${esc(locale.name)}</summary><nav aria-label="${esc(t.language)}">${options}</nav></details>`;
html=html.replace(/<div class="lang">[\s\S]*?<\/div>/,menu);
html=html.replace(/href="\/"/g,'href="../"');
html=html.replace('src="/assets/images/brand/hrlx-purple.png"','src="../../assets/images/brand/hrlx-purple.png"');
html=html.replace('</style>',`.locale-picker{position:relative;max-width:65%;font:inherit}.locale-picker summary{cursor:pointer;min-height:44px;display:flex;align-items:center;padding:8px 14px;border:1px solid var(--border);border-radius:20px;background:var(--surface)}.locale-picker nav{position:absolute;inset-inline-end:0;top:100%;margin-top:6px;width:min(240px,75vw);max-height:60vh;overflow:auto;background:var(--surface);border:1px solid var(--border);border-radius:14px;padding:5px;box-shadow:0 12px 32px #0008}.locale-picker a{display:flex;align-items:center;min-height:44px;padding:8px 12px;border-radius:10px}.locale-picker a[aria-current=page]{background:#22242A}.locale-picker summary:focus-visible{outline:2px solid var(--brand)}.external-notice{font-size:14px;margin:0 0 20px}</style>`);
html=html.replace('</section><section class="contact">',`</section><p class="external-notice">${esc(t.externalNotice)}</p><section class="contact">`);
if(/<script>const labels=|data-key="[^"]+"><|rel="canonical"/.test(html)||!html.includes('content="noindex,nofollow"')||!html.includes(esc(data.title)))throw Error("Invalid preview "+locale.code+"/"+page);
return html;
}
const pages=['support','privacy','terms'];
const seen=new Set(); for(const l of locales){if(!/^[a-z]{2,3}(?:-[A-Za-z0-9]{2,8})*$/.test(l.code)||l.path!==l.code.toLowerCase()||seen.has(l.path)||!['ltr','rtl'].includes(l.dir))throw Error('Invalid locale '+l.code);seen.add(l.path);const t=catalog[l.code];if(!t||fields.some(k=>typeof t[k]!=='string'||!t[k].trim())||Object.keys(t).length!==fields.length)throw Error('Incomplete catalog '+l.code);}
if(Object.keys(catalog).length!==locales.length)throw Error('Catalog and manifest differ');
for(const l of locales){const t=homeCatalog[l.code];if(!t||homeKeys.some(k=>typeof t[k]!=='string'||!t[k].trim())||Object.keys(t).length!==homeKeys.length)throw Error('Incomplete homepage '+l.code);}
if(Object.keys(homeCatalog).length!==locales.length)throw Error('Home catalog and manifest differ');
const output=path.join(root,'.localization-preview');
let count=0;
for(const page of pages){const template=fs.readFileSync(path.join(root,page,'index.html'),'utf8');for(const locale of locales){const html=render(template,page,locale,locales,catalog);const target=path.join(output,locale.path,page,'index.html');fs.mkdirSync(path.dirname(target),{recursive:true});fs.writeFileSync(target,html);count++;}}
const homeTemplate=fs.readFileSync(path.join(root,'index.html'),'utf8');
for(const locale of locales){const html=renderHome(homeTemplate,locale,locales,homeCatalog,catalog,productLocales);const target=path.join(output,locale.path,'index.html');fs.mkdirSync(path.dirname(target),{recursive:true});fs.writeFileSync(target,html);count++;}
for(const page of productPages){for(const locale of productLocales){const source=path.join(root,page,locale.code==='ar'?'index.html':'en/index.html');const html=renderProduct(fs.readFileSync(source,'utf8'),page,locale,productLocales,productCatalog,catalog);const target=path.join(output,locale.path,page,'index.html');fs.mkdirSync(path.dirname(target),{recursive:true});fs.writeFileSync(target,html);count++;}}
fs.cpSync(path.join(root,'assets'),path.join(output,'assets'),{recursive:true});
fs.cpSync(path.join(root,'css'),path.join(output,'css'),{recursive:true});
fs.writeFileSync(path.join(output,'index.html'),'<!doctype html><html lang="en"><meta charset="utf-8"><meta name="robots" content="noindex,nofollow"><title>HRLX localization preview</title><main><a href="./en/">English</a> · <a href="./ar/" lang="ar">العربية</a></main></html>');
fs.writeFileSync(path.join(output,'robots.txt'),'User-agent: *\nDisallow: /\n');
console.log(JSON.stringify({locales:locales.length,pages:count,status:'preview-only'},null,2));
