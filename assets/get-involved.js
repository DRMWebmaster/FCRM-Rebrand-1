/* The homepage stories carousel interaction and featured-image loading. */
(function(){
"use strict";
const root=document.querySelector(".drm-stories-carousel");
if(!root)return;
const viewport=root.querySelector(".drm-stories-carousel__viewport");
const cards=[...root.querySelectorAll(".drm-portrait-card")];
const prev=root.querySelector('[data-story-dir="-1"]'),next=root.querySelector('[data-story-dir="1"]');
function gap(){return parseFloat(getComputedStyle(root.querySelector(".drm-stories-carousel__track")).gap)||20}
function step(){return cards[0]?.getBoundingClientRect().width+gap()||300}
function update(){
 const max=viewport.scrollWidth-viewport.clientWidth;
 prev.disabled=viewport.scrollLeft<5;
 next.disabled=viewport.scrollLeft>=max-5;
}
for(const btn of [prev,next])btn.addEventListener("click",()=>viewport.scrollBy({left:Number(btn.dataset.storyDir)*step(),behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"}));
viewport.addEventListener("scroll",update,{passive:true});
window.addEventListener("resize",update);
viewport.addEventListener("keydown",event=>{
 if(event.key!=="ArrowRight"&&event.key!=="ArrowLeft")return;
 event.preventDefault();
 viewport.scrollBy({left:(event.key==="ArrowRight"?1:-1)*step(),behavior:"smooth"});
});
update();
/* Local FCRM story photographs assigned by navigation.js. */
})();
