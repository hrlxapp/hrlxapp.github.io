/* HRLX: language selection on existing public routes. No localized HTML routes. */
(() => {
  "use strict";
  const BASE = "/localization/";
  const VERSION = "20261222-01";
  const KEY = "hrlx-global-lang";
  const root = document.documentElement;
  const normalize = pathname => pathname.replace(/\/index\.html$/, "/").replace(/\/+/g, "/");
  const path = normalize(location.pathname);
  const productMatch = path.match(/^\/(photo-care|media-converter)\/(en\/)?$/);
  const page = productMatch ? productMatch[1] : path === "/" ? "home" : path === "/livekey/" ? "livekey" :
    path.match(/^\/(support|privacy|terms)\/$/)?.[1];
  if (!page) return;
  const getStorage = key => { try { return localStorage.getItem(key); } catch (_) { return null; } };
  const setStorage = (key, value) => { try { localStorage.setItem(key, value); } catch (_) {} };
  const json = async file => {
    const response = await fetch(BASE + file + "?v=" + VERSION, {credentials: "same-origin"});
    if (!response.ok) throw new Error("Localization resource unavailable: " + response.status);
    return response.json();
  };
  const productRoute = (name, code) => "/" + name + "/" + (code === "ar" ? "" : "en/");
  const isNative = code => code === "ar" || code === "en";
  const query = new URL(location.href).searchParams;
  const currentBase = () => root.lang === "ar" ? "ar" : "en";
  function persist(code) {
    setStorage(KEY, code);
    setStorage("hrlx-lang", code === "ar" ? "ar" : "en");
  }
  function languageURL(code) {
    const url = new URL(location.href);
    if (productMatch) url.pathname = productRoute(page, code);
    url.searchParams.set("lang", code);
    return url;
  }
  function navigate(code, replace = false) {
    persist(code);
    const url = languageURL(code);
    if (replace) location.replace(url.href);
    else location.assign(url.href);
  }
  function setLegacyBase(code) {
    if (productMatch || page === "livekey") return;
    const legacy = code === "ar" ? "ar" : "en";
    const button = document.getElementById(page === "home" ?
      (legacy === "ar" ? "btnAr" : "btnEn") : legacy);
    if (button && root.lang !== legacy) button.click();
  }
  function homeTranslation(t, h) {
    const map = {
      "nav.menu":t.menu,"nav.products":t.products,"nav.features":t.about,"nav.support":t.support,"nav.cta":t.explore,
      "hero.eyebrow":t.eyebrow,"hero.tagline":t.tagline,"hero.desc":t.desc,"hero.cta1":t.explore,"hero.cta2":t.aboutCta,
      "products.eyebrow":"HRLX · "+t.products,"products.title":t.appsTitle,"products.desc":t.appsDesc,"products.details":t.details,
      "products.app0.tag":t.photoTag,"products.app0.desc":t.photoDesc,"products.app1.tag":t.mediaTag,"products.app1.desc":t.mediaDesc,
      "benefits.eyebrow":t.why,"benefits.title":t.distinct,"benefits.desc":t.benefitDesc,
      "benefits.t1":t.t1,"benefits.d1":t.d1,"benefits.t2":t.t2,"benefits.d2":t.d2,"benefits.t3":t.t3,"benefits.d3":t.d3,
      "footer.blurb":t.footerBlurb,"footer.productsLabel":t.products,"footer.companyLabel":t.company,
      "footer.privacy":h.privacyAction,"footer.terms":h.termsAction,"footer.copy":"© 2026 HRLX"
    };
    document.querySelectorAll("[data-i18n]").forEach(el => {
      const key=el.getAttribute("data-i18n");
      if (Object.prototype.hasOwnProperty.call(map,key)) el.textContent=map[key];
    });
    const overview=document.querySelector("#productBar .pb-item.active");
    if(overview) overview.textContent=t.overview;
    document.getElementById("hamburgerBtn")?.setAttribute("aria-label",t.menu);
    document.getElementById("mobileMenuClose")?.setAttribute("aria-label",t.close);
    document.title="HRLX | "+t.tagline;
  }
  function hubTranslation(t) {
    const data={back:t.back,title:t[page+"Title"],intro:t[page+"Intro"],action:t[page+"Action"],contact:t[page+"Contact"]};
    document.querySelectorAll("[data-key]").forEach(el=>{
      const key=el.getAttribute("data-key");
      if(Object.prototype.hasOwnProperty.call(data,key))el.textContent=data[key];
    });
    document.querySelectorAll("[data-desc]").forEach(el=>{
      el.textContent=el.getAttribute("data-desc")==="0"?t.photo:t.media;
    });
    document.querySelector("section.apps")?.setAttribute("aria-label",data.title);
    document.title=data.title+" | HRLX";
  }
  // DOM strings decode HTML entities exactly once, just as the browser parsed the source.
  const decode = value => {
    const el=document.createElement("textarea");
    el.innerHTML=value;
    return el.value;
  };
  function productTranslation(entry) {
    if(!entry || !entry.strings)throw new Error("Missing product translation");
    const map=new Map(Object.entries(entry.strings).map(([key,value])=>[decode(key),value]));
    const found=new Set(), changes=[];
    const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
    for(let node=walker.nextNode();node;node=walker.nextNode()){
      if(node.parentElement?.closest("script,style,noscript,template"))continue;
      const raw=node.nodeValue, key=raw.trim();
      if(map.has(key)){
        found.add(key);
        changes.push(()=>{node.nodeValue=raw.replace(key,()=>map.get(key));});
      }
    }
    document.body.querySelectorAll("[aria-label],[alt],[title]").forEach(el=>{
      for(const attr of ["aria-label","alt","title"]){
        const key=el.getAttribute(attr);
        if(key!==null&&map.has(key)){
          found.add(key); changes.push(()=>el.setAttribute(attr,map.get(key)));
        }
      }
    });
    if(found.size!==map.size)throw new Error("Product translation source mismatch: "+[...map.keys()].filter(key=>!found.has(key)).join(", "));
    changes.forEach(apply=>apply());
    document.title=entry.title;
  }
  function rewriteLinks(code) {
    document.querySelectorAll("a[href]").forEach(a=>{
      const raw=a.getAttribute("href");
      if(!raw || raw.startsWith("#"))return;
      try {
        const url=new URL(raw,location.href);
        if(url.origin!==location.origin)return;
        const p=normalize(url.pathname);
        const match=p.match(/^\/(photo-care|media-converter)\/(?:en\/)?$/);
        if(match)url.pathname=productRoute(match[1],code);
        else if(!/^\/(?:support\/|privacy\/|terms\/|livekey\/)?$/.test(p))return;
        // Keep all public routes intact; only the language preference travels with navigation.
        if(query.has("lang")||!isNative(code))url.searchParams.set("lang",code);
        else url.searchParams.delete("lang");
        a.setAttribute("href",url.pathname+url.search+url.hash);
      } catch (_) {}
    });
  }
  async function formatFlow050(code, catalog) {
    if (page !== "media-converter") return;
    const els = [...document.querySelectorAll("[data-ff-key]")];
    if (!els.length) return;

    const entry = catalog[code];
    if (!entry || els.some(el => typeof entry[el.dataset.ffKey] !== "string"))
      throw new Error("Incomplete FormatFlow 0.5.0 localization");
    els.forEach(el => { el.textContent = entry[el.dataset.ffKey]; });
    if (!isNative(code)) document.title = "FormatFlow | " + entry.headline;
    const legalLocale = {"ar":"ar","ru":"ru","es-ES":"es-ES","pt-BR":"pt-BR","fr":"fr-FR","de":"de-DE","tr":"tr","ja":"ja","ko":"ko","zh-Hans":"zh-Hans"}[code];
    document.querySelectorAll('a[href*="/media-converter-legal/"]').forEach(a => {
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin) return;
      const match = url.pathname.match(/\/(support|privacy|terms|data)\.html$/);
      if (!match) return;
      url.pathname = "/media-converter-legal/" + (legalLocale ? legalLocale + "/" : "") + match[1] + ".html";
      a.href = url.href;
    });
  }
  function picker(locales, selected, label) {
    const original=document.querySelector(page==="home"||page==="livekey"?".lang-switch":productMatch?".lang-switch":".lang");
    if(!original)return;
    const container=document.createElement("div");
    container.className="hrlx-language-picker";
    const select=document.createElement("select");
    select.setAttribute("aria-label",label||"Language");
    locales.forEach(locale=>{
      const option=document.createElement("option");
      option.value=locale.code;
      option.textContent=locale.name;
      option.lang=locale.code;
      option.dir=locale.dir;
      select.append(option);
    });
    select.value=selected;
    select.addEventListener("change",()=>navigate(select.value));
    container.append(select);
    original.replaceWith(container);
  }
  async function start() {
    const locales=await json("locale-list.json");
    const find=value=>typeof value==="string"&&locales.find(l=>l.code.toLowerCase()===value.toLowerCase());
    const chosen=find(query.get("lang"))||find(getStorage(KEY))||find(currentBase())||find("ar");
    if(productMatch && path!==productRoute(page,chosen.code)){
      navigate(chosen.code,true);
      return;
    }
    setLegacyBase(chosen.code);
    let selected=currentBase(), label=selected==="ar"?"اللغة":"Language";
    try {
      const data=await json("messages/"+chosen.path+".json");
      if(data.code!==chosen.code)throw new Error("Locale resource mismatch");
      const ffCatalog = page === "media-converter" && document.querySelector("[data-ff-key]") ? await json("formatflow-050.json") : null;
      if (ffCatalog && [...document.querySelectorAll("[data-ff-key]")].some(el => typeof ffCatalog[chosen.code]?.[el.dataset.ffKey] !== "string")) throw new Error("Incomplete FormatFlow 0.5.0 localization");
      if(!isNative(chosen.code)){
        if(productMatch)productTranslation(data.products[page]);
        else if(page==="home")homeTranslation(data.home,data.hub);
        else if(page!=="livekey")hubTranslation(data.hub);
      }
      if(page==="home" || page==="livekey"){
        try {
          const response=await fetch(BASE+"livekey.json?v=20261227-benefits",{credentials:"same-origin"});
          if(!response.ok)throw new Error("Missing LiveKey catalog");
          const entry=(await response.json())[chosen.code];
          const elements=[...document.querySelectorAll("[data-lk-key]")];
          if(!entry || elements.some(el=>typeof entry[el.dataset.lkKey]!=="string"))throw new Error("Incomplete LiveKey catalog");
          elements.forEach(el=>{el.textContent=entry[el.dataset.lkKey];});
          if(page==="livekey"){
            document.querySelectorAll("[data-lk-hub]").forEach(el=>{el.textContent=data.hub[el.dataset.lkHub]||el.textContent;});
            document.title="LiveKey | "+entry.tag+" · HRLX";
            document.getElementById("menuBtn")?.setAttribute("aria-label",entry.menu);
            document.getElementById("menuClose")?.setAttribute("aria-label",entry.close);
          }
        } catch(error) {
          if(page==="livekey")throw error;
          console.error("[LiveKey localization]",error);
        }
      }
      root.lang=chosen.code;
      root.dir=chosen.dir;
      selected=chosen.code;
      label=data.hub.language;
      persist(chosen.code);
      rewriteLinks(chosen.code);
      await formatFlow050(chosen.code, ffCatalog);
      // The original canonical URLs and sitemap are retained. Query-language variants
      // remain out of search until linguistic and visual review is complete.
      if(query.has("lang")&&!isNative(chosen.code)){
        const meta=document.createElement("meta");
        meta.name="robots";meta.content="noindex,follow";document.head.append(meta);
      }
    } catch(error) {
      console.error("[HRLX localization]",error);
      // Keep the original language usable if a catalog fails to load or match.
      root.lang=selected;root.dir=selected==="ar"?"rtl":"ltr";
    }
    picker(locales,selected,label);
  }
  start().catch(error=>console.error("[HRLX localization]",error));
})();

