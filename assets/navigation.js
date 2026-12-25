/* Fort Collins Rescue Mission shared navigation. All links relative to this script's location. */
(function(){
"use strict";
const current=document.currentScript;
if(!current)return;
const base=new URL("../",current.src);
const local=p=>new URL(p,base).href;
const donate="https://my.denverrescuemission.org/denver-rescue-mission/checkout/fcrm-donate";
const links=[
["Who We Are","who-we-are/mission-vision.html",[["Our Mission & Vision","who-we-are/mission-vision.html"],["Our History","who-we-are/history.html"],["Financial Accountability","who-we-are/financial-accountability.html"],["Leadership","who-we-are/leadership.html"],["FAQ","who-we-are/faq.html"],["Locations","who-we-are/locations.html"],["Contact Us","who-we-are/contact.html"]]],
["What We Do","what-we-do.html",[["Homelessness in Northern Colorado","what-we-do/homelessness-in-denver.html"],["Programs","what-we-do.html#programs"],["Our Impact","what-we-do/impact.html"],["Stories of Changed Lives","stories-of-changed-lives.html"],["Videos","videos.html"],["Get Help","get-help.html"]]],
["Get Involved","get-involved.html",[["Overview","get-involved.html"],["Events","get-involved/events.html"],["Volunteer","get-involved/volunteer.html"],["Join Young Professionals","get-involved/young-professionals.html"],["Corporate Engagement","get-involved/corporate-engagement.html"],["Church Engagement","get-involved/church-partnerships.html"],["Careers","get-involved/careers.html"]]],
["Ways to Give","ways-to-give.html",[["More Than… / Homeless Resolution Center","ways-to-give/more-than.html"],["Overview","ways-to-give.html"],["Give Now",donate],["Give Monthly","ways-to-give/monthly-giving.html"],["Give Clothes & Food","ways-to-give/donate-items.html"],["Start a Fundraiser","ways-to-give/fundraise.html"],["Give a Vehicle","ways-to-give/vehicles.html"],["Tax Credit Programs","ways-to-give/tax-credit-programs.html"],["Donate Stock","ways-to-give/donate-stock.html"],["IRA Gifts","ways-to-give/ira-gifts.html"],["Employer Matching Gifts","ways-to-give/workplace-giving.html"],["Donor Advised Funds","ways-to-give/donor-advised-funds.html"],["Legacy Giving","ways-to-give/legacy-giving.html"],["Give Cryptocurrency","ways-to-give/cryptocurrency.html"],["FAQ’s and Facts","who-we-are/faq.html"],["Manage Monthly Giving","https://fortcollinsrescuemission.org/ways-to-give/give-monthly/poh-member-resources/"]]],
["Volunteer","get-involved/volunteer.html",[]],
["Stories","stories.html",[]],
["Get Help","get-help.html",[]]
];
function href(s){return /^https?:\/\//.test(s)?s:local(s)}
function anchor(label,url,cls){const a=document.createElement("a");a.textContent=label;a.href=href(url);if(cls)a.className=cls;return a}
const header=document.createElement("header");header.className="drm-site-header";header.setAttribute("data-drm-navigation","1");
const shell=document.createElement("div");shell.className="drm-nav-shell";
const brand=anchor("","index.html","drm-brand");brand.setAttribute("aria-label","Fort Collins Rescue Mission homepage");const logo=document.createElement("img");logo.src=local("assets/fcrm-images/logo.svg");logo.alt="Fort Collins Rescue Mission";logo.width=101;logo.height=90;brand.appendChild(logo);shell.appendChild(brand);
const toggle=document.createElement("button");toggle.type="button";toggle.className="drm-nav-toggle";toggle.setAttribute("aria-expanded","false");toggle.setAttribute("aria-controls","drm-main-nav");toggle.textContent="☰ Menu";shell.appendChild(toggle);
const nav=document.createElement("nav");nav.className="drm-nav";nav.id="drm-main-nav";nav.setAttribute("aria-label","Main navigation");
for(const [label,url,children] of links.slice(0,4)){const group=document.createElement("div");group.className="drm-nav-group drm-primary";const main=anchor(label,url,"drm-nav-heading");group.appendChild(main);
if(children.length){main.insertAdjacentHTML("beforeend",'<span class="drm-nav-arrow" aria-hidden="true">⌄</span>');
const drop=document.createElement("div");drop.className="drm-dropdown";drop.setAttribute("aria-label",label+" submenu");for(const [name,target] of children)drop.appendChild(anchor(name,target));group.appendChild(drop);
main.addEventListener("click",e=>{if(matchMedia("(max-width:1100px)").matches){e.preventDefault();const wasOpen=group.classList.contains("is-open");nav.querySelectorAll(".drm-nav-group").forEach(g=>g.classList.remove("is-open"));group.classList.toggle("is-open",!wasOpen)}});
group.addEventListener("keydown",e=>{if(e.key==="Escape"){group.classList.remove("is-open");main.focus()}});
}
nav.appendChild(group)}
shell.appendChild(nav);
const utilities=document.createElement("div");utilities.className="drm-nav-utilities";
for(const [label,url] of links.slice(4)){utilities.appendChild(anchor(label,url))}
const searchButton=document.createElement("button");searchButton.type="button";searchButton.className="drm-nav-search";searchButton.setAttribute("aria-label","Search website");searchButton.setAttribute("aria-expanded","false");searchButton.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.5"/><path d="m16 16 5 5"/></svg>';utilities.appendChild(searchButton);shell.appendChild(utilities);
shell.appendChild(anchor("DONATE",donate,"drm-nav-donate"));header.appendChild(shell);
const searchForm=document.createElement("form");searchForm.className="drm-search-form";searchForm.method="get";searchForm.action="https://fortcollinsrescuemission.org/";searchForm.setAttribute("role","search");const searchInput=document.createElement("input");searchInput.name="s";searchInput.type="search";searchInput.placeholder="Search Fort Collins Rescue Mission";searchInput.setAttribute("aria-label","Search Fort Collins Rescue Mission");const searchSubmit=document.createElement("button");searchSubmit.type="submit";searchSubmit.textContent="Search";searchForm.append(searchInput,searchSubmit);header.appendChild(searchForm);
searchButton.addEventListener("click",()=>{const open=searchForm.classList.toggle("is-open");searchButton.setAttribute("aria-expanded",String(open));if(open)searchInput.focus()});
toggle.addEventListener("click",()=>{const open=nav.classList.toggle("is-mobile-open");toggle.setAttribute("aria-expanded",String(open));toggle.textContent=open?"✕ Close":"☰ Menu"});
const old=document.querySelector("header");if(old)old.replaceWith(header);else document.body.insertBefore(header,document.body.firstChild);
const sheet=document.createElement("link");sheet.rel="stylesheet";sheet.href=local("assets/navigation.css");document.head.appendChild(sheet);
/* Remove trailing decorative arrow glyphs from button text, preserving nested icons and links. */
function cleanButtonArrows(){
 const items=document.querySelectorAll('a.btn,button.btn,a.button,button.button,a.button-primary,button.button-primary,a.cta-button,button.cta-button,a.drm-nav-donate,button[type="submit"],input[type="submit"],input[type="button"]');
 for(const el of items){
   if(el.matches('input')){el.value=el.value.replace(/\s*[↗↖↘↙→←➜➔➝➞❯›»]\s*$/u,'').trimEnd();continue;}
   const walker=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);
   let last=null;while(walker.nextNode())if(walker.currentNode.nodeValue.trim())last=walker.currentNode;
   if(last)last.nodeValue=last.nodeValue.replace(/\s*[↗↖↘↙→←➜➔➝➞❯›»]\s*$/u,'').trimEnd();
 }
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',cleanButtonArrows,{once:true});
else cleanButtonArrows();
/* Use the homepage's reference footer as the single footer on every prototype page.
   Keep the actual homepage footer unchanged. On interior pages replace old prototype
   footers, including the "Website redesign prototype" links, after strategy nav. */
function installReferenceFooter(){
  if(document.getElementById("drm-reference-footer"))return;
  const footer=document.createElement("footer");
  footer.id="drm-reference-footer";
  footer.style.cssText="background:#fff;width:100%;margin:0;padding:0;overflow:hidden;line-height:0;";
  const photo=document.createElement("img");
  photo.alt="Approved reference footer image";
  photo.src=local("assets/2610_DRM_Rebranding_Footer_01_webp.webp");
  photo.style.cssText="display:block;width:100%;height:auto;max-width:1904px;margin:0 auto;";
  footer.appendChild(photo);
  // Remove all legacy footer HTML from the rendered page, rather than displaying
  // both the old prototype block and the shared reference image.
  document.querySelectorAll("footer").forEach(oldFooter=>oldFooter.remove());
  document.body.appendChild(footer);
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",installReferenceFooter,{once:true});
else installReferenceFooter();


/* Global audience-facing five-strategy drawer: fixed right edge at 55% viewport height. */
function installSupportDrawer(){
  if(document.getElementById("drm-support-drawer"))return;
  const definitions=[
    ["Prevention","Keeping people housed","prevention","0004"],
    ["Dignity","Honoring every person","dignity","0003"],
    ["Recovery","Supporting lasting change","recovery","0002"],
    ["Readiness","Preparing for what's next","readiness","0001"],
    ["Housing","Building stability","housing","0000"]
  ];
  const drawer=document.createElement("aside");
  drawer.id="drm-support-drawer";
  drawer.className="drm-support-drawer";
  drawer.setAttribute("aria-label","Your support in action");
  drawer.innerHTML='<div class="drm-support-panel" id="drm-support-panel" aria-hidden="true">'
    +'<div class="drm-support-head"><div><span class="drm-support-kicker">YOUR SUPPORT IN ACTION</span><h2>Ending Homelessness Together</h2></div>'
    +'<button class="drm-support-close" type="button" aria-label="Close support panel">×</button></div>'
    +'<p class="drm-support-intro">See how your support helps neighbors find stability.</p>'
    +'<nav aria-label="Explore how we help" class="drm-support-links">'
    +definitions.map(([title,description,slug,iconNumber])=>'<a href="'+local("strategies/"+slug+".html")+'" class="drm-support-link">'
      +'<span class="drm-support-symbol" aria-hidden="true"><img src="'+local("assets/core-strategy-icons/2611_DRM_5-Strategies_white_"+iconNumber+"_Vector-Smart-Object.png")+'" alt="" width="36" height="36" loading="lazy"></span>'
      +'<span class="drm-support-copy"><strong>'+title+'</strong><small>'+description+'</small></span>'
      +'<span class="drm-support-chevron" aria-hidden="true">›</span></a>').join('')
    +'</nav><a class="drm-support-cta" href="'+local("what-we-do.html")+'">Explore What We Do <span aria-hidden="true">↗</span></a>'
    +'<a class="drm-support-cta drm-support-give" href="'+donate+'">Give Now <span aria-hidden="true">↗</span></a>'
    +'<a class="drm-support-help" href="'+local("get-help.html")+'">Get Help <span aria-hidden="true">↗</span></a></div>'
    +'<button class="drm-support-tab" type="button" aria-expanded="false" aria-controls="drm-support-panel" aria-label="Open Your Support in Action panel">'
    +'<span class="drm-support-tab-text">YOUR SUPPORT IN ACTION</span><span class="drm-support-tab-chevron" aria-hidden="true">›</span></button>';
  const style=document.createElement("style");
  style.id="drm-support-drawer-style";
  style.textContent="\n.drm-support-drawer{position:fixed;left:0;top:50%;transform:translate(-110%,-50%);z-index:950;display:flex;align-items:center;max-height:calc(100dvh - 20px);font-family:Arial,sans-serif;transition:transform .55s ease-out}\n.drm-support-drawer.is-visible{transform:translate(0,-50%)}\n.drm-support-drawer *{box-sizing:border-box}\n.drm-support-tab{position:relative;display:flex;align-items:center;justify-content:center;gap:12px;writing-mode:vertical-rl;text-orientation:mixed;min-height:226px;padding:12px;background:#FFC845;color:#202945;border:1px solid #FFC845;border-left:0;border-radius:0 10px 10px 0;box-shadow:3px 4px 16px #0003;cursor:pointer;font:700 12px/1.25 Arial,sans-serif;letter-spacing:.095em;white-space:nowrap}\n.drm-support-tab-text{transform:rotate(180deg);font-weight:700!important}\n.drm-support-tab:hover,.drm-support-tab:focus-visible{background:#f3bb2f}\n.drm-support-tab-chevron{position:absolute;right:1px;top:50%;transform:translateY(-50%);writing-mode:horizontal-tb;color:#202945;font-size:17px;font-weight:400;line-height:1}\n\n.drm-support-panel{width:310px;background:#202945;color:#fff;padding:15px 18px 14px;border-radius:0 10px 10px 0;box-shadow:8px 7px 25px #0004;max-height:calc(100dvh - 20px);overflow-y:visible;visibility:hidden;opacity:0;pointer-events:none;position:absolute;left:0;transform:translateX(-105%);transition:opacity .3s,transform .3s ease,visibility .3s}\n.drm-support-drawer.is-open .drm-support-panel{visibility:visible;opacity:1;pointer-events:auto;transform:translateX(0)}\n.drm-support-drawer.is-open .drm-support-tab{visibility:hidden;opacity:0;pointer-events:none}\n.drm-support-head{display:flex;align-items:flex-start;justify-content:space-between;gap:10px}\n.drm-support-head h2{color:#fff!important;font:700 22px/1.18 Arial,sans-serif!important;letter-spacing:-.025em!important;margin:8px 0 0!important}\n.drm-support-kicker{display:block;color:#FFC845!important;font:700 11px/1.4 Arial,sans-serif!important;letter-spacing:.09em}\n.drm-support-close{width:29px;height:29px;flex:none;border:0;background:#37415c;color:#fff;font:24px/1 Arial,sans-serif;border-radius:5px;cursor:pointer}\n.drm-support-close:hover,.drm-support-close:focus-visible{background:#862633}\n.drm-support-intro{color:#dde4f0!important;font:14px/1.5 Arial,sans-serif!important;margin:6px 0 8px!important}\n.drm-support-links{display:flex;flex-direction:column}\n.drm-support-link{display:flex;gap:13px;align-items:center;padding:7px 0;color:#fff!important;text-decoration:none!important;border-bottom:1px solid #47516c}\n.drm-support-link:hover .drm-support-copy strong,.drm-support-link:focus-visible .drm-support-copy strong{color:#FFC845}\n.drm-support-symbol{display:flex;align-items:center;justify-content:center;flex:none;width:38px;height:38px;background:#36415e;border-radius:9px;color:#fff}\n.drm-support-symbol img{display:block;width:32px;height:32px;max-width:100%;object-fit:contain}\n.drm-support-copy{display:flex;flex-direction:column;flex:1;gap:4px;min-width:0}\n.drm-support-copy strong{color:#fff;font:700 16px/1.25 Arial,sans-serif}\n.drm-support-copy small{color:#d6dcea;font:400 11px/1.35 Arial,sans-serif}\n.drm-support-chevron{color:#FFC845;font:25px/1 Arial,sans-serif}\n.drm-support-cta{display:block;margin-top:12px;background:transparent;color:#FFFFFF!important;border:3px solid #FFFFFF;text-align:center;text-decoration:none!important;padding:7px 8px;font:700 12px/1.3 Arial,sans-serif;text-transform:uppercase;letter-spacing:.04em}\n.drm-support-cta:not(.drm-support-give):hover,.drm-support-cta:not(.drm-support-give):focus-visible{background:#62b1bd!important;border-color:#62b1bd!important;color:#fff!important}\n.drm-support-give{margin-top:9px;background:#FFC845;color:#202945!important;border:3px solid #FFC845}\n.drm-support-give:hover,.drm-support-give:focus-visible{background:#62B1BD;border-color:#62B1BD;color:#fff!important}\n.drm-support-help{display:block;margin-top:10px;color:#FFFFFF!important;text-align:right;text-decoration:underline!important;text-decoration-thickness:1px;text-underline-offset:3px;font:700 14px/1.5 Arial,sans-serif}.drm-support-help span{display:inline-block;font-size:12px;vertical-align:baseline;text-decoration:none}\n.drm-support-help:hover,.drm-support-help:focus-visible{color:#FFC845!important}\n@media(max-width:600px){.drm-support-tab{min-height:0;padding:12px;font-size:10px;gap:6px}.drm-support-panel{width:min(310px,calc(100vw - 46px));max-height:calc(100dvh - 20px);padding:12px 14px}.drm-support-link{padding:9px 0}.drm-support-symbol{width:38px;height:38px}}\n@media(max-height:650px){.drm-support-panel{padding-top:10px;padding-bottom:10px}.drm-support-head h2{font-size:19px!important;margin-top:3px!important}.drm-support-intro{margin:4px 0!important}.drm-support-link{padding:4px 0}.drm-support-symbol{width:32px;height:32px}.drm-support-symbol img{width:27px;height:27px}.drm-support-cta{margin-top:7px;padding:5px 8px}.drm-support-give{margin-top:6px}.drm-support-help{margin-top:7px}}\n@media(max-height:480px){.drm-support-panel{max-height:calc(100dvh - 12px);overflow-y:auto}}\n@media(prefers-reduced-motion:reduce){.drm-support-drawer,.drm-support-panel,.drm-support-tab-chevron{transition:none}}\n";
  document.head.appendChild(style);
  document.body.appendChild(drawer);
  const tab=drawer.querySelector(".drm-support-tab");
  const panel=drawer.querySelector(".drm-support-panel");
  const close=drawer.querySelector(".drm-support-close");
  const setOpen=open=>{
    drawer.classList.toggle("is-open",open);
    tab.setAttribute("aria-expanded",String(open));
    tab.setAttribute("aria-label",open?"Close Your Support in Action panel":"Open Your Support in Action panel");
    panel.setAttribute("aria-hidden",String(!open));
    if("inert" in panel)panel.inert=!open;
    else panel.querySelectorAll("a,button").forEach(el=>{if(open)el.removeAttribute("tabindex");else el.setAttribute("tabindex","-1")});
  };
  setOpen(false);
  window.setTimeout(()=>drawer.classList.add("is-visible"),3000);
  tab.addEventListener("click",()=>setOpen(!drawer.classList.contains("is-open")));
  close.addEventListener("click",()=>{setOpen(false);tab.focus()});
  document.addEventListener("keydown",e=>{if(e.key==="Escape"&&drawer.classList.contains("is-open")){setOpen(false);tab.focus()}});
  document.addEventListener("pointerdown",e=>{if(drawer.classList.contains("is-open")&&!drawer.contains(e.target))setOpen(false)});
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",installSupportDrawer,{once:true});
else installSupportDrawer();

/* Normalize legacy newsletter markup to the shared What We Do presentation.
   Preserve the homepage's Burgundy design and do not change form endpoints. */
function styleStayConnectedSections(){
  const headings=document.querySelectorAll("main h2, main h3, section h2, section h3");
  for(const heading of headings){
    if(!/^stay connected[.!]?$/i.test(heading.textContent.trim()))continue;
    const section=heading.closest("section");
    if(!section)continue;
    section.classList.add("drm-stay-connected");
    if(document.body.classList.contains("drm-homepage"))continue;
    const form=section.querySelector("form");
    if(!form)continue;
    const inner=Array.from(section.children).find(el=>el.contains(heading)&&el.contains(form));
    if(inner)inner.classList.add("drm-stay-connected-inner");
    const eyebrow=section.querySelector('.eyebrow,.kicker,[class$="-eyebrow"],[class*="-eyebrow "]');
    if(eyebrow)eyebrow.classList.add("drm-stay-connected-eyebrow");
    const inputs=Array.from(form.querySelectorAll('input:not([type="hidden"]):not([type="submit"])'));
    if(inputs.length===3){
      let fields=inputs[0].parentElement;
      while(fields&&fields!==form&&!inputs.every(input=>fields.contains(input)))fields=fields.parentElement;
      if(fields)fields.classList.add("drm-stay-connected-fields");
    }
    section.querySelectorAll("p,small").forEach(el=>{
      if(/^(design preview\s*[—–-]\s*subscription form not connected\.?|this is a design preview\. connect the subscription form.*)$/i.test(el.textContent.trim()))el.classList.add("drm-stay-connected-preview-note");
    });
  }
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",styleStayConnectedSections,{once:true});
else styleStayConnectedSections();
const dividerScript=document.createElement("script");dividerScript.src=local("assets/section-dividers.js");dividerScript.defer=true;document.head.appendChild(dividerScript);
/* Load the demo-only color customizer from the shared navigation entry point. */
const colorLabScript=document.createElement("script");colorLabScript.src=local("assets/color-customizer.js");colorLabScript.async=false;document.head.appendChild(colorLabScript);
})();
/* FCRM phase 3 — localize visible copied templates, retain the original styling and
   image slots. Source mapping and gaps: FCRM-TEXT-LOCALIZATION.md.
   The original template HTML remains a baseline; this layer intentionally replaces
   unsafe or unavailable material before the demo is reviewed. */
(function(){
"use strict";
const script=document.currentScript;
const base=new URL("../",script.src);
const live="https://fortcollinsrescuemission.org/";
const give="https://my.denverrescuemission.org/denver-rescue-mission/checkout/fcrm-donate";
const page=decodeURIComponent(location.pathname).split(base.pathname).pop().replace(/^\//,"")||"index.html";
const paths={
"index.html":"","get-involved/events.html":"category/events/","ways-to-give/more-than.html":"morethan/","get-help.html":"get-help/","get-involved.html":"get-involved/","get-involved/careers.html":"careers/","get-involved/volunteer.html":"volunteer/","get-involved/internships.html":"volunteer/","get-involved/church-partnerships.html":"get-involved/","get-involved/corporate-engagement.html":"get-involved/","get-involved/young-professionals.html":"get-involved/",
"what-we-do.html":"what-we-do/how-we-help/","what-we-do/how-we-help.html":"what-we-do/how-we-help/","what-we-do/impact.html":"what-we-do/our-impact/","what-we-do/homelessness-in-denver.html":"what-we-do/homelessness-in-our-city/","stories.html":"blog/","stories-of-changed-lives.html":"category/stories-of-changed-lives/","videos.html":"blog/",
"who-we-are.html":"who-we-are/our-mission/","who-we-are/mission-vision.html":"who-we-are/our-mission/","who-we-are/history.html":"who-we-are/our-history/","who-we-are/financial-accountability.html":"who-we-are/financial-accountability/","who-we-are/leadership.html":"who-we-are/leadership/","who-we-are/locations.html":"who-we-are/locations/","who-we-are/contact.html":"who-we-are/contact-us/","who-we-are/development-team.html":"who-we-are/leadership/","who-we-are/faq.html":"who-we-are/faqs-and-facts/","who-we-are/faqs-and-facts.html":"who-we-are/faqs-and-facts/",
"ways-to-give.html":"ways-to-give/","ways-to-give/monthly-giving.html":"ways-to-give/give-monthly/","ways-to-give/donate-items.html":"ways-to-give/give-items/","ways-to-give/vehicles.html":"ways-to-give/give-a-vehicle/","ways-to-give/fundraise.html":"fundraise/","ways-to-give/workplace-giving.html":"ways-to-give/workplace-giving/","ways-to-give/tax-credit-programs.html":"ways-to-give/homeless-contribution-tax-credit/","ways-to-give/donate-stock.html":"ways-to-give/other-ways-to-give/donate-stock/","ways-to-give/ira-gifts.html":"ways-to-give/other-ways-to-give/ira-gifts/","ways-to-give/donor-advised-funds.html":"ways-to-give/other-ways-to-give/donor-advised-funds/","ways-to-give/legacy-giving.html":"legacy-giving/","ways-to-give/cryptocurrency.html":"ways-to-give/cryptocurrency/","ways-to-give/other-ways-to-give.html":"ways-to-give/",
"programs/prevention.html":"what-we-do/how-we-help/","programs/shelter-daytime-services.html":"get-help/","programs/new-life-program.html":"get-help/","programs/plrs-connection.html":"get-help/","programs/food-pantry-household-items.html":"get-help/","programs/caps.html":"get-help/","programs/bridge-family-shelter.html":"get-help/",
"strategies/prevention.html":"what-we-do/how-we-help/","strategies/dignity.html":"what-we-do/how-we-help/","strategies/recovery.html":"what-we-do/how-we-help/","strategies/readiness.html":"what-we-do/how-we-help/","strategies/housing.html":"what-we-do/how-we-help/"};
const source=live+(paths[page]||"");
const q=(s,r=document)=>r.querySelector(s), qa=(s,r=document)=>Array.from(r.querySelectorAll(s));
const norm=s=>(s||"").replace(/\s+/g," ").trim();
const heading=t=>qa("h1,h2,h3,h4").find(e=>norm(e.textContent)===t);
const set=(e,t)=>{if(e)e.textContent=t;};
const change=(a,b)=>set(heading(a),b);
const el=(tag,t)=>{const n=document.createElement(tag);if(t)n.textContent=t;return n;};
const link=(url,label)=>{const a=el("a",label);a.href=url;return a;};
const flag=(target,msg,url=source)=>{if(!target)return;const previous=qa(":scope > .fcrm-review-warning",target).find(x=>x.textContent.includes(msg));if(previous)return previous;const d=el("div");d.className="fcrm-review-warning";d.setAttribute("role","note");d.style.cssText="background:#fff2f2;color:#862633;border:2px solid #862633;padding:10px 14px;margin:12px 0;font-size:14px;font-weight:700;line-height:1.45;text-align:left;position:relative;z-index:2";d.append(el("span","Review required — "+msg+" "));d.append(link(url,"Official source"));target.append(d);return d;};
const copy=(target,paras)=>{if(!target)return;qa(":scope > p",target).forEach(e=>e.remove());const h=q("h1,h2,h3,h4",target);let previous=h;for(const p of paras){const e=el("p",p);if(previous){previous.after(e);previous=e;}else target.prepend(e);}};
const block=(title,paras,msg)=>{const h=heading(title);if(!h)return;copy(h.parentElement,paras);if(msg)flag(h.parentElement,msg);};
const official=(target,label="Check the current official information",url=source)=>{if(!target)return;const a=link(url,label);a.className="btn";target.append(a);};
const remove=(s,r=document)=>qa(s,r).forEach(e=>e.remove());
const safeSection=(selector,title,paras,msg,url=source)=>{const s=q(selector);if(!s)return;const root=q(":scope > div",s)||s;const h=q("h2,h3",root); const htag=h?.tagName.toLowerCase()||"h2";root.replaceChildren(el(htag,title),...paras.map(t=>el("p",t)));official(root,"View official details",url);if(msg)flag(root,msg,url);};
const claimSafe=(root,msg,url=source)=>{if(!root)return;root.replaceChildren(el("p",msg));official(root,"View current details",url);flag(root,"AI-generated placeholder / decision — this copied material has no verified local equivalent.",url);};
const stories=[
["The Track to Stability","Joe’s experience of finding stability through the Mission.","the-track-to-stability/"],
["Color in the Darkness","Eddie’s story of hope in difficult circumstances.","color-in-the-darkness/"],
["The Coin Flip","Dan’s story of change and a new beginning.","the-coin-flip/"],
["A Place at the Table","Read Wayne’s story on the Mission’s website.","a-place-at-the-table/"],
["The Mission in My Words: Russ Spicer","A perspective from the Fort Collins Mission community.","the-mission-in-my-words-russ-spicer/"],
["Letter from Our CEO: December 2026","Read the latest year-end message from our CEO.","letter-from-our-ceo-december-2026/"],
["The Mission in My Words: Paula Stearns","Read Paula’s story in her own words.","the-mission-in-my-words-paula-stearns/"]];
function storyCards(){let i=0;for(const card of qa(".drm-portrait-card,.homeless-story-card,.st-story")){const h=q("h3,h2",card);if(!h)continue;if(i>=stories.length){card.remove();continue;}const [t,d,u]=stories[i++];set(q("a",h)||h,t);set(q("p",card),d);const a=card.matches("a")?card:q("a",card);if(a)a.href=live+u;qa("a",card).forEach(a=>{a.href=live+u;if(a.hasAttribute("aria-label"))a.setAttribute("aria-label","Read story: "+t);if(a.classList.contains("st-btn"))a.textContent="Read story";});card.setAttribute("aria-label",t);card.dataset.storySlug=u.replace(/\/$/,"");card.dataset.keywords=t+" "+d;const key=["home-joe","home-eddie","home-dan","story-wayne","story-russ","story-ceo","story-paula"][i-1];const imageUrl=new URL("assets/fcrm-images/"+key+".webp",base).href;qa("img",card).forEach(im=>{im.src=imageUrl;im.alt="Photo from "+t;im.classList.add("is-loaded");im.removeAttribute("data-fcrm-image-review");});remove(".drm-portrait-card__initial",card);qa(".homeless-story-art",card).forEach(n=>n.style.backgroundImage='url("'+imageUrl+'")');qa(".drm-portrait-card__person,.drm-portrait-card__initial,.homeless-story-text > span,time,.st-eyebrow",card).forEach(n=>set(n,"Fort Collins story"));qa("[role=img]",card).forEach(n=>n.setAttribute("aria-label","Photo from "+t));}}
function statCards(selector,values){qa(selector).forEach((card,i)=>{if(!values[i]){card.remove();return;}const [n,l]=values[i];set(q("strong",card),n);set(q("span",card),l);remove("small",card);});}
function fallbackBody(title,paras,msg){
 const main=q("main")||document.body;const hero=Array.from(main.children).find(e=>e.matches("section,header")&&q("h1,h2",e))||main.firstElementChild;
 if(hero){const h=q("h1,h2",hero);set(h,title); if(h)copy(h.parentElement,paras);flag(h?.parentElement||hero,msg);official(h?.parentElement||hero);}
 const children=Array.from(main.children);
 for(const child of children){if(child===hero||child.matches("script,style,link")||child.className?.includes?.("subscribe")||q(".subscribe-form",child))continue;if(child.matches("section,article,div"))child.remove();}
}
function run(){
const main=q("main")||document.body;
document.title=document.title.replace(/Denver Rescue Mission|Denver/gi,m=>m.toLowerCase()==="denver"?"Northern Colorado":"Fort Collins Rescue Mission");
const desc=q('meta[name="description"]');if(desc)desc.content="Fort Collins Rescue Mission website redesign demo.";
storyCards();
switch(page){
case "index.html":
 block("Homelessness is complex.Our response is connected.",["No single service meets every need. In Northern Colorado, shelter, meals and case management connect people with support, while our five shared strategies guide the work."]);
 break;
case "get-help.html":{
 const data={
 shelter:["Men seeking a shelter bed can get on the waitlist at the Murphy Center on weekdays or call 970-689-2842. Bed assignments are made when space is available.","The Jefferson Street facility is unavailable following fire damage. Temporary arrangements may change; confirm the current location before traveling."],
 meals:["Overnight guests can receive breakfast and dinner. Please confirm current meal access with the Mission before visiting."],
 essentials:["For current information about essential support and referrals, contact the Mission at 970-224-4302."],
 "keep-home":["The Prevention Program works with schools to help eligible households facing housing instability through financial assistance and case management. Ask your school about referrals."],
 housing:["Case management helps overnight guests consider next steps and connect with community resources. Contact the Mission for intake information."],
 recovery:["The New Life Program is a provisional program connection for men seeking recovery from destructive habits. Check current availability and eligibility directly with the Mission."]};
 for(const [id,paras] of Object.entries(data)){const c=q("#"+id+" .gh-service-copy");if(!c)continue;copy(c,paras);remove(".gh-panel-actions",c);official(c,"Current service information",live+"get-help/");if(["shelter","essentials","housing","recovery"].includes(id))flag(c,id==="shelter"?"Conflicting temporary check-in and shuttle details appeared on the live site; use the current official instructions or call 970-689-2842.": "Local eligibility / service details need confirmation.");}
 block("Ready to explore a program?",["Contact the Mission directly for current intake and program information. The demo does not accept inquiries."]);
 block("Printable Service Guide",["A current local printable guide has not been verified. Use the official Get Help page for current information."],"AI-generated placeholder / decision — printable FCRM guide not verified.");
 block("Not sure where to start?",["Call 970-224-4302 for general questions or visit the current Get Help page."]);
 break;}
case "who-we-are/history.html":
 change("134 Years of Changing Lives in Denver","Serving Northern Colorado Since 2012");
 block("Our History",["Fort Collins Rescue Mission began in November 2012, continuing the work of the former Open Door Mission. Our ministry shares a long heritage of Christ-centered service."]);
 block("Serving Northern Colorado Since 2012",["The original Jefferson Street facility was renovated in 2012, including bathrooms, the kitchen and shelter capacity. Staff, volunteers and donors have supported the work since then."]);
 block("A legacy of service",["2012: Fort Collins Rescue Mission established. January 2027: The new Homeless Resolution Center is anticipated to open."]);
 remove("iframe,video",main);flag(q("main"),"Historical video and detailed timeline require FCRM-specific assets and milestones.");
 break;
case "who-we-are/locations.html":{
 const old=heading("Denver locations");if(old)old.closest(".loc-section-heading")?.remove();for(const card of qa(".loc-entry",main)){if(!/^(Fort Collins Rescue Mission|Homeless Resolution Center|Harvest Farm)$/.test(norm(q("h3",card)?.textContent)))card.remove();}block("Our Locations",["Find the Northern Colorado sites where the Mission serves neighbors and connects people to support."]);
 const list=q(".loc-list",main);const existing=qa(".loc-entry",main);
 if(existing.length===2){const farm=existing[0].cloneNode(true);farm.classList.remove("loc-closed");set(q("h3",farm),"Harvest Farm");const farmPhoto=q("img",farm);if(farmPhoto){farmPhoto.src=new URL("assets/fcrm-images/farm.webp",base);farmPhoto.alt="Harvest Farm in Wellington";}copy(q(".loc-entry-main",farm),["A 100-acre farm in Wellington operated by Fort Collins Rescue Mission. The site currently supports temporary services during the transition."]);remove(".loc-note,.loc-status",farm);const details=q(".loc-entry-details",farm);if(details){details.replaceChildren(el("strong","ADDRESS"),el("address","4240 E County Rd 66, Wellington, CO 80549"),link("tel:9702244302","970-224-4302"));}existing[0].after(farm);}
 block("Fort Collins Rescue Mission",["The Jefferson Street facility is temporarily closed after fire damage. Check current Get Help information for shelter and meal access."]);
 block("Homeless Resolution Center",["Opening anticipated January 2027. The new center will provide space for day services, overnight shelter and connections to community resources."]);
 const h=heading("Homeless Resolution Center");if(h){const de=q(".loc-entry-details",h.closest("article"));if(de){de.replaceChildren(el("strong","ADDRESS"),el("address","1355 Mason Street, Fort Collins, CO 80524"),link(live+"morethan/","Project updates"));}}
 flag(main,"Temporary shelter arrangements are changing; confirm current logistics on Get Help.",live+"get-help/");break;}
case "who-we-are/leadership.html":{
 const other=q(".lead-other");if(other){const wrap=q(".wrap",other)||other;wrap.replaceChildren(el("h2","Northern Colorado Leadership"));for(const [name,role,phone] of [["Seth Forwood","Executive Director of Northern Colorado","970-224-4302"],["Paula Ordaz","Director of Fort Collins Rescue Mission","970-492-6225"],["Mary Vivo","Director of Philanthropy, Northern Colorado","970-419-7686"]]){const n=el("div");n.className="lead-profile-copy";const im=el("img");im.src=new URL("assets/fcrm-images/leader-"+name.split(" ")[0].toLowerCase()+".webp",base);im.alt=name;im.loading="lazy";im.style.cssText="width:150px;max-width:100%;height:auto;object-fit:cover;margin-bottom:12px";n.append(im,el("h3",name),el("p",role),link("tel:"+phone,phone));wrap.append(n);}}
 const b=q(".lead-board");if(b){const wrap=q(".wrap",b)||b;wrap.replaceChildren(el("h2","Board of Directors"),el("p","The Mission’s board oversees stewardship and governance."));official(wrap,"Official financial accountability information",live+"who-we-are/financial-accountability/");const roster=el("ul");roster.className="lead-board-list";for(const [name,role] of [["Tom Tucker","Board Chair"],["Jon Gettings","Board Vice Chair"],["Stuart Pattison","Treasurer; Finance Committee"],["Jonathan Holmes","Board Secretary"],["Kreg Brown","Finance Committee"],["Richard Carvill","Advancement Committee Chair"],["Rob Dunn III","Northern Colorado Committee Chair"],["Cathy Goss","Finance Committee"],["Dustin Hailey","Board member"],["Leif Houkom","Finance Committee"],["Mauri Resseguie","Board member"]]){const item=el("li");item.append(el("strong",name),el("span",role));roster.append(item);}wrap.append(roster);}
 for(const h of [heading("Seth Forwood"),heading("Kyle McPherson")])if(h?.closest("article"))h.closest("article").remove();
 flag(main,"Local leadership photographs are sourced from the official leadership page.");
 break;}
case "what-we-do/impact.html":
 change("Changing Lives in 2026","Our Impact in 2025");
 statCards(".ip-top-stat,.ip-stat-card",[["185","Individuals obtained more stable housing"],["3,522","Hours of case management"],["127,146","Meals"],["67,204","Nights of shelter"],["63","New Life Program graduates"],["93%","NLP one-year housing success rate"],["494","Hours of counseling"],["10,038","Volunteer hours"]]);
 set(q(".ip-snapshot-period"),"2025 — figures shown on the local impact page");
 qa("p",main).filter(e=>/FY2026|since 1892|first ten months|Impact Report 2026/i.test(e.textContent)).forEach(e=>set(e,"Source: Fort Collins Rescue Mission’s published 2025 impact page."));
 statCards(".ip-progress-stat",[["176","Individuals obtained or maintained employment"],["185","Individuals obtained more stable housing"]]);
 safeSection(".ip-story","Support for housing stability",["Prevention assistance and housing-focused support help neighbors move toward stability."],"AI-generated placeholder / decision — a local prevention story and specific impact figures have not been verified.");
 flag(main,"Latest local impact page is labeled 2025; no 2026 FCRM figures verified.");break;
case "what-we-do/homelessness-in-denver.html":
 block("The faces and families behind homelessness.",["Northern Colorado faces complex housing challenges. The following figures are those displayed on the current Fort Collins Rescue Mission homelessness page."]);
 statCards(".stat-section .stat",[["960","People experiencing homelessness"],["23%","Experience chronic homelessness"],["412","Average days homeless at a time"],["75%","Experiencing homelessness for the first time"]]);
 qa("p",main).filter(e=>/Point-in-Time Count|January 2026/i.test(e.textContent)).forEach(e=>set(e,"The local page reports that more than 30% of people experiencing homelessness are unsheltered."));
 flag(q(".stat-section"),"The local page does not identify the PIT survey year. Verify the latest Northern Colorado PIT report before publication.","https://www.nocococ.org/data-reports");break;
case "get-involved/volunteer.html":{
 block("Make a difference with your time.",["Serve alongside Fort Collins Rescue Mission through meal service, spiritual support, education and job skills, administration and other available roles."]);
 block("Your service changes lives.",["Volunteers help prepare and serve meals and build supportive relationships. The live site lists new Homeless Resolution Center opportunities. Visit the official site for current availability."]);qa("p",main).filter(e=>/young person|sort donations/i.test(e.textContent)).forEach(e=>set(e,"Volunteers provide meal service and other support in our community. Check current local roles."));block("There's more than one way to serve.",["Explore the local volunteer opportunities below. The official volunteer page currently reports a technical sign-up issue; contact Volunteer Services through that page."]);
 for(const title of ["Warehouse Support","Youth","Special Projects"]){const h=heading(title);if(h){const c=h.closest("article")||h.parentElement;flag(c,"AI-generated placeholder / decision — this category has not been confirmed locally.");if(title==="Warehouse Support"){set(h,"New HRC Opportunities");copy(h.parentElement,["Explore new volunteer roles at the Homeless Resolution Center."]);}else c.closest("a")?.remove();}}
 block("Bring your group. Make a difference.",["Groups are needed for meal service; larger groups may divide into smaller teams or serve on different days. Check current shift requirements."]);
 qa("details",main).forEach(d=>{const s=q("summary",d);if(!s)return;const label=s.textContent;while(s.nextSibling)s.nextSibling.remove();d.append(el("p","Check the official Fort Collins volunteer page for current scheduling, eligibility and requirements."));official(d,"Current volunteer information",live+"volunteer/");});
 flag(main,"The live page reports a temporary signup issue. Do not treat copied sign-up, age or shift restrictions as current.");
 break;}
case "who-we-are/contact.html":
 fallbackBody("Contact Us",["For general information, call 970-224-4302. Fort Collins Rescue Mission’s current contact address is 4240 E County Rd 66, Wellington, CO 80549. For giving, volunteering and other questions, use the official contact page."],"Local department-specific contacts, mailing and forms need confirmation; official contact page is authoritative.");break;
case "ways-to-give/donate-items.html":
 fallbackBody("Give items that help neighbors",["Please check the current accepted-items list and drop-off instructions before donating. Temporary drop-off arrangements are at Harvest Farm in Wellington during the transition. The local contact page says furniture donations are not accepted."],"AI-generated placeholder / decision — detailed accepted-item categories, pickup arrangements and hours require local verification.");break;
case "ways-to-give/tax-credit-programs.html":
 fallbackBody("Homeless Contribution Tax Credit",["The Mission’s 2026 HCTC allocation was exhausted November 24. According to its official notice, eligible gifts on or after January 1, 2027 may qualify again. Review the official page before giving."],"No credit is available for the remainder of 2026. Verify future availability and eligibility with the official source; no sensitive data is collected here.");break;
case "ways-to-give/donate-stock.html":
 fallbackBody("Donate Stock",["Fort Collins Rescue Mission’s official stock giving page identifies LPL Financial as its brokerage partner. Contact the Mission or follow the verified transfer instructions on that page."],"Exact account numbers and tax-related instructions were not copied; use only the official source.");break;
case "ways-to-give/cryptocurrency.html":
 fallbackBody("Give cryptocurrency. Change lives.",["The Mission’s official page identifies Engiven as its cryptocurrency giving provider. Follow the official instructions to learn about available options."],"No cryptocurrency payment flow is provided in this demo.");break;
case "ways-to-give/ira-gifts.html":case "ways-to-give/donor-advised-funds.html":case "ways-to-give/workplace-giving.html":
 fallbackBody(q("h1",main)?.textContent||"Ways to Give",["Explore this giving option on the Fort Collins Rescue Mission website."],"AI-generated placeholder / decision — full official page text could not be retrieved. Do not use copied account or tax instructions.");break;
case "ways-to-give/vehicles.html":case "ways-to-give/legacy-giving.html":case "ways-to-give/fundraise.html":
 fallbackBody(q("h1",main)?.textContent||"Ways to Give",["Support Fort Collins Rescue Mission through this giving option. Visit the current official page for details and next steps."],"AI-generated placeholder / decision — local procedures and detailed content still need verification.");break;
case "ways-to-give/monthly-giving.html":
 block("Your monthly gift makes more possible.",["Pathways of Hope provides ongoing support for emergency meals and shelter, essentials, recovery, counseling, job and life-skills development and housing support."]);
 flag(main,"Monthly checkout and detailed donor-specific amounts need verification. Use the current FCRM monthly giving page.",live+"ways-to-give/give-monthly/");break;
case "ways-to-give.html":
 block("Every gift matters.",["Make a gift through the Fort Collins WeGive checkout, or visit the official giving page for other options."]);
 break;
case "who-we-are/financial-accountability.html":
 block("Annual reports, audits & Form 990s",["Fort Collins Rescue Mission shares financial and administrative oversight with its affiliated nonprofit. The local financial accountability page links to the 2025 year in review and shared financial materials."]);
 flag(main,"Shared financial and governance documents must be accessed through the official local financial accountability page.");break;
case "who-we-are/development-team.html":
 fallbackBody("Meet Our Development Team",["Mary Vivo, Director of Philanthropy, Northern Colorado — 970-419-7686."],"Additional local development staff not listed on the source leadership page.");break;
case "who-we-are/faq.html":case "who-we-are/faqs-and-facts.html":
 fallbackBody("FAQs and Facts",["Explore giving, volunteering and service information through the official Fort Collins FAQs and Facts page."],"AI-generated placeholder / decision — copied FAQs and account instructions require local review.");break;
case "get-involved/careers.html":
 fallbackBody("Why Work at Fort Collins Rescue Mission?",["Join a Christ-centered nonprofit serving people experiencing homelessness and poverty in Northern Colorado. Visit the official careers page for available positions."],"Benefits, employment videos and specific hiring information are not yet verified locally.");break;
case "get-involved/church-partnerships.html":case "get-involved/corporate-engagement.html":case "get-involved/young-professionals.html":case "get-involved/internships.html":
 fallbackBody(q("h1",main)?.textContent||q("h2",main)?.textContent||"Get involved",["Connect with Fort Collins Rescue Mission to explore how you, your group or organization can support neighbors."],"AI-generated placeholder / decision — copied engagement structure has no verified current local equivalent. Sponsorship amounts, boards, logos and events are withheld.");break;
case "programs/bridge-family-shelter.html":
 fallbackBody("Explore local programs",["Visit the Get Help page for current Fort Collins Rescue Mission services."],"This copied program is not offered locally and is not part of navigation.",live+"get-help/");break;
case "programs/caps.html":case "programs/food-pantry-household-items.html":
 fallbackBody("Find practical support",["Contact Fort Collins Rescue Mission for current food, shelter and community resource information."],"AI-generated placeholder / decision — the specific copied program was not confirmed on the local site.");break;
case "programs/shelter-daytime-services.html":
 fallbackBody("Shelter & Daytime Services",["Fort Collins Rescue Mission provides shelter and meals to men experiencing homelessness. Overnight guests may receive case management. The Jefferson Street facility is temporarily closed; consult Get Help or call 970-689-2842 for bed waitlist information."],"Temporary service details conflict across the live site; verify current locations and hours before traveling.");break;
case "programs/new-life-program.html":
 fallbackBody("A new life starts here.",["New Life Program remains a provisional program connection for men seeking recovery. Connect with the Mission to learn about current recovery options and visit Pathways of Life Recovery Services for additional information."],"AI-generated placeholder / decision — program naming, eligibility, intake and local details are provisional.");official(q("main section"),"Pathways of Life Recovery Services","https://plrscolorado.com/");break;
case "programs/prevention.html":
 fallbackBody("Prevention",["The school-partnership Prevention Program offers financial assistance and case management to eligible families facing housing instability."],"AI-generated placeholder / decision — local eligibility, district list and numerical outcomes were not verified.");break;
case "programs/plrs-connection.html":
 fallbackBody("Pathways of Life Recovery Services",["Learn more about counseling and recovery support through Pathways of Life Recovery Services."],"AI-generated placeholder / decision — specific local referral procedures require confirmation.");official(q("main section"),"Visit PLRS","https://plrscolorado.com/");break;
case "videos.html":fallbackBody("See the Mission in action",["See stories and updates from Fort Collins Rescue Mission."],"AI-generated placeholder / decision — local video gallery assets await verification.");break;
case "stories-of-changed-lives.html": {const h=heading("Read the latest stories");if(h){const c=h.parentElement;copy(c,["Read stories from the Fort Collins Mission community."]);remove("a",c);for(const [title,desc,path] of stories){const row=el("p");row.append(link(live+path,title));c.append(row);}}} case "stories.html":flag(main,"Story links point to the live FCRM blog; remaining descriptions and image matching require review.");break;
}
if(page==="index.html"){for(const a of qa(".drm-involved-card a")){const t=a.textContent;if(/volunteer/i.test(t))a.href=new URL("get-involved/volunteer.html",base);else if(/monthly/i.test(t))a.href=new URL("ways-to-give/monthly-giving.html",base);else if(/donate/i.test(t))a.href=new URL("ways-to-give/donate-items.html",base);}qa(".drm-stories-carousel__wrap a").filter(a=>/more stories/i.test(a.textContent)).forEach(a=>a.href=live+"category/stories-of-changed-lives/");}
if(page==="get-help.html"){const p=qa("p",main).find(e=>/Questions about services/i.test(e.textContent));if(p){p.replaceChildren(el("strong","Questions about services? "),link("tel:9702244302","970-224-4302"));}for(const a of qa("a",main)){if(/printable service guide/i.test(a.textContent)){a.textContent="Current service information";a.href=live+"get-help/";}}}
if(page==="who-we-are/mission-vision.html"){const h=heading("Our Mission");if(h)copy(h.parentElement,["Our Christ-centered mission responds to physical and spiritual needs so that people can rebuild self-sufficient lives. Our vision is to end homelessness in Northern Colorado, one life at a time."]);flag(main,"Shared doctrine and core values should be reviewed against the local mission page.");}
if(page==="what-we-do/how-we-help.html"){block("How We Help",["Meals and overnight shelter meet urgent needs. Recovery, case management and prevention help people pursue longer-term stability. The Prevention Program partners with schools to support households at risk of losing housing."]);official(q("main"),"Read the official program overview",live+"what-we-do/how-we-help/");}
if(page==="what-we-do.html"){for(const card of qa(".program-card")){const h=q("h3",card);if(!h)continue;const t=h.textContent;if(/Bridge|Food Pantry/i.test(t)){card.remove();continue;}if(/Licensed Counseling/i.test(t)){set(h,"Pathways of Life Recovery Services");set(q("a",card),"Learn more");q("a",card).href="https://plrscolorado.com/";}}}
if(page.startsWith("strategies/"))flag(main,"AI-generated placeholder / decision — shared strategic framing retained; local program and example specifics require review.");
if(["get-involved.html","what-we-do/how-we-help.html","who-we-are.html","ways-to-give/other-ways-to-give.html"].includes(page))flag(main,"AI-generated placeholder / decision — shared overview layout retained; confirm remaining local module details.");
/* Remove copied Bridge links/cards everywhere, including utility routes. */
for(const a of qa("a[href]")){if(/bridge-family-shelter/i.test(a.getAttribute("href")||"")){const card=a.closest("article,.card,.program-link,.tile,li");if(card&&card!==main)card.remove();else a.remove();}}
for(const h of qa("h2,h3,h4",main)){if(/\bBridge\b/i.test(h.textContent)){const card=h.closest("article,.card,.tile,li");if(card)card.remove();else set(h,"Local housing support");}}
/* Sanitize source-specific details rather than invent local counterparts.
   Preserve shared generic copy. Flag unsupported local facts beside the block. */
const replaceBrand=t=>t.replace(/Metro Denver and Northern Colorado|Denver metro area|metro Denver|seven-county Denver region/gi,"Northern Colorado").replace(/Denver Rescue Mission/gi,"Fort Collins Rescue Mission").replace(/Pillars of Life Recovery Services/g,"Pathways of Life Recovery Services").replace(/\bDenver\b/gi,"Northern Colorado");
const risk=/\b(?:Lawrence Street|The Crossing|Ministry Outreach Center|48th Avenue|Smith Road|Park Avenue West|Maddix|Audrianna|CAPs|Commodity Assistance Partners|Bridge(?: & Family Shelter)?|303[ .)-]?\d{3}[ .-]?\d{4}|EIN|\b(?:1892|134 years|FY2026)\b)/i;
const roots=qa("p,li,summary,address,blockquote,figcaption",main).filter(n=>!n.closest(".fcrm-review-warning"));
for(const n of roots){if(!n.isConnected)continue;const t=norm(n.textContent);if(risk.test(t)){n.textContent="Local details not confirmed. Refer to the official Fort Collins Rescue Mission website.";flag(n.parentElement,"AI-generated placeholder / decision — removed unsupported copied service or factual details.");}}
/* Factual monetary/phone/transaction details must not carry over automatically. */
for(const a of qa("a[href]")){const orig=a.getAttribute("href")||"",t=norm(a.textContent);
 if(!a.closest(".drm-dropdown")&&/join pathways|join now|give monthly|monthly gift/i.test(t)&&/checkout|donat|give|join/i.test(orig)){a.href=live+"ways-to-give/give-monthly/";continue;}
 if(/^tel:/i.test(orig)&&/303/.test(orig)){a.href="tel:9702244302";a.textContent="970-224-4302";flag(a.parentElement,"General FCRM contact substituted; department-specific number not verified.");continue;}
 if(/^mailto:/i.test(orig)&&/denrescue|denver/i.test(orig)){a.href=live+"who-we-are/contact-us/";set(a,"Contact the Mission");continue;}
 if(/plrscolorado|pathwaysofliferecovery/i.test(orig)){a.href="https://plrscolorado.com/";continue;}
 if(/checkout\//i.test(orig)||/\b(donate now|give now|make a gift|give today|donate today)\b/i.test(t)){a.href=/monthly|recurring|pathways of hope/i.test(t+" "+orig)?live+"ways-to-give/give-monthly/":give;continue;}
 if(/volunteer\.denverrescuemission|paylocity/i.test(orig)){a.href=/paylocity/i.test(orig)?live+"careers/":live+"volunteer/";continue;}
 if(/mdhi\.org/i.test(orig)){a.href="https://www.nocococ.org/data-reports";a.textContent="Northern Colorado Continuum of Care data and reports";continue;}
 if(/denverrescuemission\.org|denvergov\.org|denrescue\.formstack|denrescue\.org|denver%2c|Denver%20/i.test(orig)&&orig!==give){let mapped;try{const old=new URL(orig,location.href).pathname.replace(/^\//,"");mapped=Object.values(paths).includes(old)?live+old:null;}catch{} a.href=mapped||source;continue;}
 if(/\b(donate|give)\b/i.test(t)&&/^(?:#|javascript:)/.test(orig)&&!/items|monthly|stock|vehicle|cryptocurrency/i.test(t)){a.href=give;continue;}
 if(/\.pdf(?:\?|$)/i.test(orig)&&page==="get-help.html"){a.href=live+"get-help/";set(a,"Official service information");}
}
for(const f of qa("form")){if(f.classList.contains("drm-search-form"))continue;f.removeAttribute("action");f.addEventListener("submit",e=>e.preventDefault(),true);qa("button[type=submit],input[type=submit]",f).forEach(b=>{b.disabled=true;});flag(f,"Demo form disabled — no information is submitted.");}
for(const v of qa("iframe,video",main)){if(!v.closest(".fcrm-review-warning")){v.remove();}}
const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;while(n=walker.nextNode()){if(n.parentElement.closest("script,style,.fcrm-review-warning"))continue;let t=replaceBrand(n.nodeValue);if(/\bBridge\b/i.test(t))t=t.replace(/\bBridge(?: & Family Shelter)?\b/gi,"local housing support");if(page==="what-we-do/impact.html")t=t.replace(/FY2026|FY 2026/g,"2025");if(page==="what-we-do/homelessness-in-denver.html")t=t.replace(/2026 Point-in-Time Count/gi,"local published statistics");n.nodeValue=t;}
for(const im of qa("img[alt]")){if(im.closest("#drm-reference-footer"))continue;if(im.src.includes("/fcrm-images/")){const imageAlt={"career-hero":"Three people outdoors smiling together","clothes":"Clothing donation icon","drop-off":"Open donation box icon","event":"Two people speaking at a Conversations on a Bench event","farm":"Harvest Farm buildings in Wellington","financial-hero":"Group of volunteers gathered around a table","food":"Food donation basket icon","giving-crypto":"Hands holding a cryptocurrency token","giving-hero":"Person in a cap featured on the Mission giving page","giving-items":"Man featured on the Mission’s give-items page","giving-legacy":"Two people talking near a window","giving-monthly":"Person bundled in a blue blanket","giving-monthly-update":"Volunteers working together in a kitchen","giving-stock":"Person wearing a purple shirt in a doorway with arms extended","giving-vehicle":"Front of a donated vehicle","giving-workplace":"Two people smiling together","help-hero":"Person featured on the Fort Collins Get Help page","help-photo":"Warning triangle icon","help-recovery":"Man featured in the local New Life Program section","help-recovery2":"Man featured in the local recovery program information","home-banner":"Fort Collins Rescue Mission Christmas campaign banner","home-car":"Person standing beside a blue car","home-giving":"Two people in conversation","home-meals":"Person enjoying a meal at the Mission","home-prevention":"Family featured on the local prevention page","home-recovery":"Person standing near an outdoor structure","home-volunteer":"Volunteer wearing an apron at a food service counter","homeless-hero":"Person in winter clothing","household":"Household donations icon","hrc-photo":"Exterior photograph of the Homeless Resolution Center","hrc-render":"Architectural rendering of the Homeless Resolution Center","hrc-open":"Community open house graphic","hygiene":"Hygiene donation icon","impact-case":"Photo accompanying local case-management impact figures","impact-employment":"Portrait accompanying local employment impact figures","impact-hero":"Smiling person featured on the impact page","involved-careers":"People collaborating in an office","involved-hero":"Volunteers working together in a kitchen","involved-volunteer":"Volunteer in a kitchen","jefferson":"Exterior of the Jefferson Street Mission facility","mission-community":"People gathered around a table","mission-hero":"Person wearing a cap outside","prevention":"Group of people outside a building on the Mission prevention page","recovery":"Man seated on stairs in the Mission recovery section","services":"People gathered around a meal table","story-prevention":"Family featured in the local prevention story","vehicle":"Vehicle donation icon","volunteer-admin":"Volunteer working at a desktop computer","volunteer-court":"Person carrying a plate of food","volunteer-education":"People meeting at a table for education and job skills","volunteer-hero":"Group of Mission volunteers in a kitchen","volunteer-hrc":"Exterior photograph of the Homeless Resolution Center","volunteer-meals":"Volunteers preparing meals in a kitchen","volunteer-sorting":"Volunteer sorting donated clothing","volunteer-spiritual":"Person playing a guitar","volunteer-vocational":"Two people working together","logo":"Fort Collins Rescue Mission","review-required":"Local photograph needed — review required"};const key=im.src.split("/").pop().split(".")[0];if(imageAlt[key]&&(!im.alt||/^(Fort Collins Rescue Mission — |Volunteer \d+|Give Items \d+|Get Involved \d+|Get Help \d+)/i.test(im.alt)))im.alt=imageAlt[key];continue;}im.alt=replaceBrand(im.alt);}
for(const a of qa("[aria-label],[title]")){for(const attr of ["aria-label","title"])if(a.hasAttribute(attr))a.setAttribute(attr,replaceBrand(a.getAttribute(attr)));}
if(page!=="website-design-standards.html"){
 const note=q('meta[name="fcrm-image-review"]');
 if(note){const warning=flag(main,"AI-generated image placement decision — "+note.content);if(warning)main.prepend(warning);}
 for(const im of qa('img[data-fcrm-image-review],img[src*="review-required.webp"]',main)){
  if(!im.getClientRects().length)continue;
  const msg=im.src.includes("review-required.webp")?"AI-generated placeholder — no verified local equivalent for this image; review required.":"AI-generated image placement decision — sourced local illustration; exact correspondence to this content is not verified.";
  const container=im.closest("figure,article")||im.parentElement;if(container)flag(container,msg);
 }
}
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",run,{once:true});else run();
})();
