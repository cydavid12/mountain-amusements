var e={bounce:{name:`Bounce house`,plural:`bounce houses`,one:`a bounce house`},slides:{name:`Inflatable slide or combo`,plural:`inflatable slides and combos`,one:`an inflatable slide or combo`},popcorn:{name:`Popcorn machine`,plural:`popcorn machines`,one:`a popcorn machine`},cotton:{name:`Cotton candy machine`,plural:`cotton candy machines`,one:`a cotton candy machine`},sno:{name:`Sno-cone machine`,plural:`sno-cone machines`,one:`a sno-cone machine`},arcade:{name:`Arcade game`,plural:`arcade games`,one:`an arcade game`},vending:{name:`Vending machine`,plural:`vending machines`,one:`a vending machine`}},t=[`bounce`,`slides`,`popcorn`,`cotton`,`sno`,`arcade`,`vending`],n=[[175,330],[425,330],[675,330],[925,330],[175,590],[425,590],[675,590],[925,590]],r=`#1d2a44`;function i(e=78){return`<ellipse cx="0" cy="6" rx="${e}" ry="12" fill="#1d2a44" opacity=".16"/>`}function a(e,t){return`${i(70)}
  <circle cx="-42" cy="-8" r="16" fill="#f2b705" stroke="${r}" stroke-width="4"/>
  <circle cx="42" cy="-8" r="16" fill="#f2b705" stroke="${r}" stroke-width="4"/>
  <circle cx="-42" cy="-8" r="5" fill="${r}"/>
  <circle cx="42" cy="-8" r="5" fill="${r}"/>
  <rect x="-62" y="-78" width="124" height="58" rx="8" fill="${e}" stroke="${r}" stroke-width="4"/>
  <rect x="-70" y="-88" width="140" height="16" rx="4" fill="${t}" stroke="${r}" stroke-width="3.5"/>
  <path d="M-48 -78 v58 M-16 -78 v58 M16 -78 v58 M48 -78 v58" stroke="#fff6e0" stroke-width="5" opacity=".85"/>`}var o={bounce:function(){return`${i(86)}
  <rect x="-78" y="-78" width="156" height="78" rx="16" fill="#e23d4a" stroke="${r}" stroke-width="4"/>
  <rect x="-70" y="-70" width="18" height="62" rx="6" fill="#f2b705"/>
  <rect x="52" y="-70" width="18" height="62" rx="6" fill="#f2b705"/>
  <path d="M-78 -70 Q0 -128 78 -70 Z" fill="#1f7a8c" stroke="${r}" stroke-width="4"/>
  <path d="M-50 -78 Q0 -112 50 -78" fill="none" stroke="#f7e7b0" stroke-width="6"/>
  <rect x="-28" y="-52" width="56" height="52" rx="26" fill="#fff6e0" stroke="${r}" stroke-width="3.5"/>
  <circle cx="-58" cy="-118" r="13" fill="#f2b705" stroke="${r}" stroke-width="3"/>
  <circle cx="58" cy="-118" r="13" fill="#e23d4a" stroke="${r}" stroke-width="3"/>
  <rect x="-70" y="-132" width="24" height="36" rx="6" fill="#f2b705" stroke="${r}" stroke-width="3"/>
  <rect x="46" y="-132" width="24" height="36" rx="6" fill="#e23d4a" stroke="${r}" stroke-width="3"/>
  <path d="M-70 -132 l12 -16 12 16" fill="#1f7a8c" stroke="${r}" stroke-width="3"/>
  <path d="M46 -132 l12 -16 12 16" fill="#1f7a8c" stroke="${r}" stroke-width="3"/>
  <rect x="-8" y="-168" width="16" height="28" fill="#fff6e0" stroke="${r}" stroke-width="3"/>
  <path d="M8 -166 l22 8 -22 8z" fill="#e23d4a" stroke="${r}" stroke-width="2"/>`},slides:function(){return`${i(92)}
  <path d="M-86 -8 L-20 -8 L28 -118 L78 -118 L78 -78 L18 -8 L86 -8 L86 0 L-86 0 Z" fill="#1f7a8c" stroke="${r}" stroke-width="4" stroke-linejoin="round"/>
  <path d="M-8 -20 L36 -112 L62 -112 L18 -16 Z" fill="#f4d27a" stroke="${r}" stroke-width="3"/>
  <rect x="-90" y="-86" width="78" height="78" rx="14" fill="#e23d4a" stroke="${r}" stroke-width="4"/>
  <path d="M-90 -78 Q-51 -122 -12 -78 Z" fill="#f2b705" stroke="${r}" stroke-width="3.5"/>
  <rect x="-68" y="-52" width="34" height="44" rx="16" fill="#fff6e0" stroke="${r}" stroke-width="3"/>
  <circle cx="62" cy="-132" r="10" fill="#e23d4a" stroke="${r}" stroke-width="3"/>
  <path d="M28 -118 h50" stroke="${r}" stroke-width="4"/>`},popcorn:function(){return`${a(`#e23d4a`,`#f2b705`)}
  <rect x="-46" y="-150" width="92" height="64" rx="6" fill="#d7f1f4" stroke="${r}" stroke-width="4"/>
  <circle cx="-22" cy="-112" r="9" fill="#fff4c8" stroke="${r}" stroke-width="2"/>
  <circle cx="-4" cy="-124" r="11" fill="#ffe08a" stroke="${r}" stroke-width="2"/>
  <circle cx="16" cy="-110" r="9" fill="#fff4c8" stroke="${r}" stroke-width="2"/>
  <circle cx="2" cy="-104" r="8" fill="#f6c453" stroke="${r}" stroke-width="2"/>
  <rect x="-54" y="-168" width="108" height="20" rx="4" fill="#e23d4a" stroke="${r}" stroke-width="3"/>
  <path d="M-40 -158 h18 M-8 -158 h18 M24 -158 h16" stroke="#fff6e0" stroke-width="4"/>`},cotton:function(){return`${a(`#1f7a8c`,`#f2b705`)}
  <rect x="-40" y="-128" width="80" height="42" rx="6" fill="#fff6e0" stroke="${r}" stroke-width="3.5"/>
  <circle cx="0" cy="-108" r="14" fill="#f7c6d4" stroke="${r}" stroke-width="3"/>
  <path d="M-34 -150 q-18 -8 -8 -28 q8 -16 24 -8 q8 -20 28 -12 q18 -8 26 8 q20 2 14 22 q8 16 -10 22 q-8 14 -26 6 q-16 12 -30 0 q-18 2 -18 -10z" fill="#f4a0b8" stroke="${r}" stroke-width="3.5"/>
  <path d="M-16 -146 q10 -10 22 -2" fill="none" stroke="#fff" stroke-width="4" opacity=".7"/>
  <rect x="28" y="-168" width="6" height="36" fill="#c9a36a" stroke="${r}" stroke-width="2"/>`},sno:function(){return`${a(`#f2b705`,`#e23d4a`)}
  <path d="M-36 -92 h72 l-10 28 h-52 z" fill="#fff6e0" stroke="${r}" stroke-width="3"/>
  <path d="M-28 -118 q28 -36 56 0 z" fill="#bfe7f2" stroke="${r}" stroke-width="3.5"/>
  <path d="M-10 -128 q12 -8 22 2" fill="none" stroke="#fff" stroke-width="4"/>
  <rect x="-8" y="-150" width="16" height="18" rx="3" fill="#e23d4a" stroke="${r}" stroke-width="2.5"/>
  <circle cx="-22" cy="-100" r="6" fill="#e23d4a"/>
  <circle cx="20" cy="-98" r="6" fill="#1f7a8c"/>`},arcade:function(){return`${i(58)}
  <path d="M-48 -8 h96 l-8 -150 h-80 z" fill="#1f7a8c" stroke="${r}" stroke-width="4" stroke-linejoin="round"/>
  <path d="M-40 -150 h80 l6 -22 h-92 z" fill="#e23d4a" stroke="${r}" stroke-width="3.5"/>
  <rect x="-30" y="-132" width="60" height="46" rx="4" fill="#102033" stroke="${r}" stroke-width="3"/>
  <rect x="-22" y="-124" width="18" height="12" fill="#f2b705"/>
  <rect x="4" y="-116" width="16" height="18" fill="#7ddea0"/>
  <circle cx="8" cy="-104" r="5" fill="#e23d4a"/>
  <rect x="-34" y="-74" width="68" height="28" rx="4" fill="#f2b705" stroke="${r}" stroke-width="3"/>
  <circle cx="-12" cy="-60" r="6" fill="#e23d4a" stroke="${r}" stroke-width="2"/>
  <circle cx="12" cy="-60" r="6" fill="#1d2a44"/>
  <rect x="-6" y="-58" width="4" height="16" fill="${r}"/>
  <circle cx="-4" cy="-74" r="5" fill="#e23d4a"/>
  <rect x="-28" y="-36" width="56" height="16" rx="3" fill="#fff6e0" stroke="${r}" stroke-width="2.5"/>`},vending:function(){let e=[0,1,2,3].map(e=>[0,1,2].map(t=>`<rect x="${-28+t*16}" y="${-154+e*26}" width="12" height="18" rx="2" fill="${[`#f2b705`,`#1f7a8c`,`#fff6e0`,`#f4a0b8`][(e+t)%4]}" stroke="${r}" stroke-width="1.6"/>`).join(``)).join(``);return`${i(52)}
  <rect x="-46" y="-176" width="92" height="176" rx="10" fill="#e23d4a" stroke="${r}" stroke-width="4"/>
  <rect x="-34" y="-162" width="52" height="118" rx="4" fill="#d7f1f4" stroke="${r}" stroke-width="3"/>
  <rect x="22" y="-150" width="14" height="70" rx="3" fill="#f2b705" stroke="${r}" stroke-width="2.5"/>
  <circle cx="29" cy="-64" r="7" fill="#fff6e0" stroke="${r}" stroke-width="2.5"/>
  ${e}
  <rect x="-30" y="-34" width="60" height="16" rx="3" fill="#1d2a44"/>`}};function s(e){let t=[`#e23d4a`,`#f2b705`,`#1f7a8c`,`#fff6e0`],n=`<path d="M20 ${e} Q550 ${e+28} 1080 ${e}" fill="none" stroke="${r}" stroke-width="3"/>`;for(let i=0;i<18;i++){let a=40+i*58,o=e+Math.sin(i/17*Math.PI)*22;n+=`<path d="M${a} ${o} l22 0 l-11 28 z" fill="${t[i%4]}" stroke="${r}" stroke-width="2"/>`}return n}function c(e,t){return`<g transform="translate(${e} 150)">
    <path d="M0 70 L70 8 L140 70 Z" fill="${t}" stroke="${r}" stroke-width="3"/>
    <path d="M22 70 L70 26 L118 70" fill="#fff6e0"/>
    <rect x="8" y="70" width="124" height="58" fill="#fff6e0" stroke="${r}" stroke-width="3"/>
    <path d="M8 78 h124" stroke="${t}" stroke-width="8"/>
    <rect x="52" y="92" width="36" height="36" rx="4" fill="#f2b705" stroke="${r}" stroke-width="2.5"/>
  </g>`}function l({slots:t,setting:i=`outdoor`,selected:a=-1}){let l=n.map(([e,n],i)=>{let o=t[i],s=a===i;return`<g class="spot" data-spot="${i}">
      <ellipse cx="${e}" cy="${n+8}" rx="96" ry="30" fill="${s?`#f2b705`:`#fff6e0`}" stroke="${s?`#e23d4a`:r}" stroke-width="${s?5:3}" stroke-dasharray="${o?`0`:`8 7`}"/>
      <text x="${e}" y="${n+15}" text-anchor="middle" font-family="Outfit, sans-serif" font-size="20" font-weight="700" fill="${r}" opacity="${o?0:.72}">${i+1}</text>
    </g>`}).join(``),u=t.map((t,r)=>{if(!t)return``;let[i,a]=n[r];return`<g class="placed" data-spot="${r}" data-kind="${t}" transform="translate(${i} ${a})" tabindex="0" role="button" aria-label="${e[t].name} on spot ${r+1}">${function(e){return`<g class="piece">${o[e]()}</g>`}(t)}</g>`}).join(``);return`<svg class="scene" viewBox="0 0 1100 680" role="img" aria-label="Illustrated ${i} midway">${i===`indoor`?`
  <rect width="1100" height="680" fill="#f3e2c4"/>
  <rect width="1100" height="248" fill="#f6ead6"/>
  <rect y="236" width="1100" height="16" fill="#c9a36a"/>
  <g fill="#d7eef6" stroke="${r}" stroke-width="4">
    <rect x="64" y="52" width="156" height="96" rx="6"/>
    <rect x="880" y="52" width="156" height="96" rx="6"/>
  </g>
  <path d="M142 52 v96 M64 100 h156 M958 52 v96 M880 100 h156" stroke="${r}" stroke-width="3"/>
  <rect y="252" width="1100" height="428" fill="#d7a15a"/>
  <g stroke="#c48a45" stroke-width="3" opacity=".75">
    ${Array.from({length:12},(e,t)=>`<path d="M0 ${292+t*34} H1100"/>`).join(``)}
  </g>
  <path d="M70 310 H1030" stroke="#f2b705" stroke-width="6" opacity=".65"/>
  <path d="M120 650 H980" stroke="#e23d4a" stroke-width="5" opacity=".45"/>
  ${s(22)}
  <rect x="470" y="78" width="160" height="22" rx="10" fill="#fff6e0" stroke="${r}" stroke-width="3"/>
  <ellipse cx="550" cy="128" rx="54" ry="14" fill="#f2b705" opacity=".45"/>`:`
  <rect width="1100" height="680" fill="#8fd0ea"/>
  <circle cx="990" cy="86" r="40" fill="#f2b705" stroke="${r}" stroke-width="4"/>
  <g fill="#fff" opacity=".92">
    <ellipse cx="180" cy="92" rx="54" ry="22"/>
    <ellipse cx="220" cy="78" rx="36" ry="20"/>
    <ellipse cx="500" cy="70" rx="48" ry="18"/>
  </g>
  <path d="M0 250 Q180 176 340 246 T700 230 T1100 250 L1100 310 L0 310 Z" fill="#5f9d62"/>
  <path d="M0 292 Q260 252 520 296 T1100 284 L1100 680 L0 680 Z" fill="#78b866"/>
  <path d="M40 318 Q550 372 1060 318 L1090 680 L10 680 Z" fill="#e7c98a"/>
  ${s(34)}
  ${c(28,`#e23d4a`)}
  ${c(932,`#1f7a8c`)}`}${l}${u}</svg>`}var u=document.querySelector(`#scene`),d=document.querySelector(`#town`),f=document.querySelector(`#date`),p=document.querySelector(`#message`),m=document.querySelector(`#status`),h=document.querySelector(`#move-status`),g=[`bounce`,`slides`,`popcorn`,`cotton`,`sno`,`arcade`,null,null],_=`outdoor`,v=-1,y=()=>{let e=new Date;return e.getFullYear()+`-`+String(e.getMonth()+1).padStart(2,`0`)+`-`+String(e.getDate()).padStart(2,`0`)};function b(e){return g.filter(t=>t===e).length}function x(t,n){return n===1?e[t].one:n+` `+e[t].plural}function S(){u.innerHTML=l({slots:g,setting:_,selected:v}),t.forEach(e=>{document.querySelector(`[data-qty="${e}"]`).textContent=String(b(e))});let e=document.querySelector(`#running`);e.innerHTML=``;let n=t.filter(e=>b(e)).map(e=>{let t=g.map((t,n)=>t===e?n+1:null).filter(Boolean);return x(e,b(e)).replace(/^a /,``).replace(/^an /,``)+` · spot`+(t.length>1?`s `:` `)+t.join(`, `)});n.length||n.push(`Nothing on the midway yet`),n.forEach(t=>{let n=document.createElement(`li`);n.textContent=t.charAt(0).toUpperCase()+t.slice(1),e.appendChild(n)});let r=document.createElement(`li`);r.textContent=(_===`indoor`?`Indoor`:`Outdoor`)+` setting`,e.appendChild(r),C(),u.querySelectorAll(`.placed`).forEach(e=>{e.addEventListener(`click`,()=>{v=Number(e.dataset.spot),S();let t=u.querySelector(`.placed[data-spot="${v}"]`);t&&t.focus()}),e.addEventListener(`keydown`,t=>{let n={ArrowLeft:`left`,ArrowRight:`right`,ArrowUp:`up`,ArrowDown:`down`};n[t.key]&&(t.preventDefault(),v=Number(e.dataset.spot),w(T(n[t.key])))}),e.addEventListener(`pointerdown`,t=>{v=Number(e.dataset.spot);let n=t.clientX,r=t.clientY,i=e=>{if(window.removeEventListener(`pointerup`,i),Math.hypot(e.clientX-n,e.clientY-r)<12)return;let t=function(e,t){let n=u.querySelector(`svg`);if(!n)return-1;let r=n.createSVGPoint();r.x=e,r.y=t;let i=n.getScreenCTM();if(!i)return-1;let a=r.matrixTransform(i.inverse()),o=-1,s=120;return[[175,330],[425,330],[675,330],[925,330],[175,590],[425,590],[675,590],[925,590]].forEach(([e,t],n)=>{let r=Math.hypot(a.x-e,a.y-t);r<s&&(s=r,o=n)}),o}(e.clientX,e.clientY);t>=0&&w(t)};window.addEventListener(`pointerup`,i)})}),u.querySelectorAll(`.spot`).forEach(e=>{e.addEventListener(`click`,()=>{let t=Number(e.dataset.spot);v>=0&&g[v]&&!g[t]&&w(t)})})}function C(){m.textContent=``,document.querySelector(`#item-err`).textContent=``,document.querySelector(`#town-err`).textContent=``,document.querySelector(`#date-err`).textContent=``,document.querySelector(`#form-err`).textContent=``;let e=t.filter(e=>b(e)),n=[];if(e.length||(document.querySelector(`#item-err`).textContent=`Add at least one rental.`,n.push(`item`)),d.value||n.push(`town`),f.value?f.value<y()&&(document.querySelector(`#date-err`).textContent=`Choose today or a later date.`,n.push(`past`)):n.push(`date`),n.length){p.value=``;return}let r=e.map(e=>x(e,b(e))),i=d.value===`Surrounding area`?`in a surrounding area`:`in `+d.value,a=_===`indoor`?`an indoor setup`:`an outdoor setup`;p.value=`Hi Mountain Amusements and Rentals! I'd like to ask about `+function(e){return e.length===1?e[0]:e.slice(0,-1).join(`, `)+` and `+e[e.length-1]}(r)+` for `+a+` `+i+` on `+function(e){let[t,n,r]=e.split(`-`).map(Number);return!t||!n||!r?``:new Date(t,n-1,r).toLocaleDateString(`en-US`,{month:`long`,day:`numeric`,year:`numeric`})}(f.value)+`. Is that date available?`}function w(t){if(v<0||!g[v]){h.textContent=`Select a rental on the midway first.`;return}if(t<0||t>7||t===v)return;let n=v,r=g[t];g[t]=g[n],g[n]=r,v=t,h.textContent=e[g[t]].name+` moved to spot `+(t+1)+`.`,S();let i=u.querySelector(`.placed[data-spot="${t}"]`);i&&i.focus()}function T(e){if(v<0)return-1;let t=v%4,n=Math.floor(v/4);return e===`left`?t>0?v-1:v:e===`right`?t<3?v+1:v:e===`up`?n>0?v-4:v:e===`down`&&n<1?v+4:v}f.min=y(),document.querySelectorAll(`[data-plus]`).forEach(e=>e.addEventListener(`click`,()=>function(e){let t=g.findIndex(e=>!e);t<0?document.querySelector(`#item-err`).textContent=`The illustration has eight spots. Remove something to add another.`:(g[t]=e,v=t,S())}(e.dataset.plus))),document.querySelectorAll(`[data-minus]`).forEach(e=>e.addEventListener(`click`,()=>function(e){for(let t=g.length-1;t>=0;t--)if(g[t]===e){g[t]=null,v===t&&(v=-1),S();return}}(e.dataset.minus))),document.querySelectorAll(`[data-setting]`).forEach(e=>e.addEventListener(`click`,()=>{_=e.dataset.setting,document.querySelectorAll(`[data-setting]`).forEach(t=>t.setAttribute(`aria-pressed`,String(t===e))),S()})),document.querySelectorAll(`[data-move]`).forEach(e=>e.addEventListener(`click`,()=>w(T(e.dataset.move)))),d.addEventListener(`change`,()=>C()),f.addEventListener(`input`,()=>C()),f.addEventListener(`change`,()=>C()),document.querySelector(`#copy`).addEventListener(`click`,async()=>{if(t.some(e=>b(e))||(document.querySelector(`#item-err`).textContent=`Add at least one rental.`),d.value||(document.querySelector(`#town-err`).textContent=`Choose a town.`),f.value||(document.querySelector(`#date-err`).textContent=`Choose a date.`),!p.value)m.textContent=`Add the missing details before copying.`;else try{await navigator.clipboard.writeText(p.value),m.textContent=`Copied.`}catch{p.focus(),p.select(),m.textContent=`Select the message and copy it.`}}),S();