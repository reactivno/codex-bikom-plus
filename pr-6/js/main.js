const menu=document.querySelector(".menu"),nav=document.querySelector("#navigation");
menu.addEventListener("click",()=>{const open=menu.getAttribute("aria-expanded")!=="true";menu.setAttribute("aria-expanded",String(open));nav.classList.toggle("open",open)});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&menu.getAttribute("aria-expanded")==="true"){menu.setAttribute("aria-expanded","false");nav.classList.remove("open");menu.focus()}});
document.addEventListener("click",e=>{if(!nav.contains(e.target)&&!menu.contains(e.target)){menu.setAttribute("aria-expanded","false");nav.classList.remove("open")}});
for(const a of nav.querySelectorAll("a"))if(a.pathname===location.pathname)a.setAttribute("aria-current","page");
// Keep short Russian prepositions and conjunctions with their following word.
const walker=document.createTreeWalker(document.querySelector("main"),NodeFilter.SHOW_TEXT);let node;while(node=walker.nextNode()){if(!["SCRIPT","STYLE"].includes(node.parentElement.tagName))node.nodeValue=node.nodeValue.replace(/(^|\s)([ВвСсКкУуОоИиАа]|[Нн]а|[Пп]о|[Ии]з|[Зз]а|[Оо]т|[Дд]о|[Нн]е) /g,"$1$2\u00a0")}

// Acknowledgement applies across all pages; closing dismisses only for this tab session.
const cookieBanner=document.querySelector(".cookie-banner");
const cookieAccept=document.querySelector(".cookie-accept");
const cookieClose=document.querySelector(".cookie-close");
const cookieReopen=document.querySelector(".cookie-reopen");
function readCookieFlag(store,key){try{return store.getItem(key)}catch{return null}}
function writeCookieFlag(store,key,value){try{store.setItem(key,value)}catch{/* Remain usable when browser storage is unavailable. */}}
function updateCookieSpace(){document.documentElement.style.setProperty("--cookie-height",`${cookieBanner.hidden?0:cookieBanner.offsetHeight}px`)}
function showCookieNotice(){cookieBanner.hidden=false;document.body.classList.add("cookie-visible");updateCookieSpace()}
function hideCookieNotice(){cookieBanner.hidden=true;document.body.classList.remove("cookie-visible");updateCookieSpace()}
// No analytics or advertising cookies are loaded by this site.
if(!readCookieFlag(localStorage,"bikom-cookie-ack-v1")&&!readCookieFlag(sessionStorage,"bikom-cookie-dismissed-v1"))showCookieNotice();
cookieAccept.addEventListener("click",()=>{writeCookieFlag(localStorage,"bikom-cookie-ack-v1","acknowledged");hideCookieNotice();cookieReopen.focus({preventScroll:true})});
cookieClose.addEventListener("click",()=>{writeCookieFlag(sessionStorage,"bikom-cookie-dismissed-v1","dismissed");hideCookieNotice();cookieReopen.focus({preventScroll:true})});
cookieReopen.addEventListener("click",()=>{showCookieNotice();cookieAccept.focus({preventScroll:true})});
if(typeof ResizeObserver!=="undefined")new ResizeObserver(updateCookieSpace).observe(cookieBanner);
window.addEventListener("resize",updateCookieSpace);
