// ==UserScript==
// @name         X No Ads
// @namespace    bartopanzer.x-no-ads
// @version      0.1
// @license      MIT
// @homepageURL  https://github.com/bartopanzer/x-no-ads
// @supportURL   https://github.com/bartopanzer/x-no-ads/issues
// @description  Hides promoted posts and in-feed ads on X (Twitter), logged in or logged out.
// @name:it         X No Ads
// @description:it  Nasconde i post sponsorizzati e gli annunci nel feed di X (Twitter), da loggato e non.
// @name:es         X No Ads
// @description:es  Oculta las publicaciones promocionadas y los anuncios del feed de X (Twitter), con o sin sesión iniciada.
// @name:fr         X No Ads
// @description:fr  Masque les posts sponsorisés et les publicités du fil X (Twitter), connecté ou non.
// @name:de         X No Ads
// @description:de  Blendet gesponserte Beiträge und Werbung im X-Feed (Twitter) aus, eingeloggt oder nicht.
// @match        https://x.com/*
// @match        https://twitter.com/*
// @run-at       document-start
// @grant        none
// @noframes
// ==/UserScript==

(() => {
'use strict';
console.log('[X No Ads] script loaded');
const AD_LABELS=new Set(['ad','ads','promoted','promoted by','promoted tweet','annuncio','sponsorizzato','promosso','anuncio','promocionado','publicité','sponsorisé','anzeige','gesponsert','anúncio','patrocinado','reklama','sponzorováno','promowane','広告','프로모션','广告','推广']);
const norm=s=>s.replace(/\s+/g,' ').trim().toLowerCase();
function isAd(root){
  if(root.querySelector('[data-testid="placementTracking"]'))return true;
  const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
  let node;
  while((node=walker.nextNode())){const t=node.nodeValue;if(t&&t.length<40&&AD_LABELS.has(norm(t)))return true;}
  return false;
}
function hideAds(){
  document.querySelectorAll('article, [data-testid="cellInnerDiv"]').forEach(el=>{
    if(el.dataset.adChecked==='hidden'||!isAd(el))return;
    const target=el.closest('[data-testid="cellInnerDiv"]')||el;
    target.style.setProperty('display','none','important');
    el.dataset.adChecked='hidden';
    console.log('[X No Ads] ad hidden');
  });
}
let timer=null;
new MutationObserver(()=>{if(timer)return;timer=setTimeout(()=>{timer=null;hideAds();},100);}).observe(document.documentElement,{childList:true,subtree:true,characterData:true});
setInterval(hideAds,1000);
hideAds();
})();
