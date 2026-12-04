/* Cofrinho: mini jogo do porquinho (só celular, até 900 px). Arquivo separado de propósito: se o index.html falhar, a página continua inteira. */
(function(){
if(window.__cfLoaded)return;window.__cfLoaded=1;
var topo=document.getElementById('topo');var header=topo&&topo.querySelector(':scope>header');if(!header)return;
var st=document.createElement('style');st.id='cf-css';st.textContent="\n/* ===== Cofrinho (mini jogo do porquinho) \u00b7 s\u00f3 celular ===== */\na:has(>.pv),a:has(>.pv):focus,a:has(>.pv):active{-webkit-tap-highlight-color:transparent;outline:none;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}\n#cfplay{display:none}\n#cfbar,#cfcream{display:none}\n@media (max-width:900px){\n#topo>header{transition:margin-bottom .6s cubic-bezier(.65,0,.35,1)}\n#cfplay{display:inline-flex;align-items:center;border:2px solid #102532;background:transparent;color:#102532;font:500 14px Roboto,system-ui,sans-serif;padding:0 18px;min-height:44px;box-sizing:border-box;border-radius:999px;cursor:pointer;-webkit-tap-highlight-color:transparent}\n#topo.gopen>header{margin-bottom:210px;transition:margin-bottom 1s cubic-bezier(.3,1.28,.45,1)}\n#topo.gopen .nav-links{opacity:0;pointer-events:none;transition:opacity .3s}\n#topo .pig-l,#topo .pig-r,#topo .moeda-m{transition:margin-top .6s cubic-bezier(.65,0,.35,1)}\n#topo .moeda-m[style*=\"top: 350px\"]{top:calc(216px + 34.3vw) !important;width:calc(22vw - 10px) !important}\n#topo .moeda-m[style*=\"top: 152px\"]{left:calc(-7vw + 22px) !important;top:152px !important}\n#topo.gz .moeda-m[style*=\"top: 152px\"]{z-index:11 !important;pointer-events:none}\n#topo.gz .pig-l{z-index:12 !important;pointer-events:none}\n#topo.gopen .moeda-m[style*=\"top: 152px\"]{margin-top:140px;transition:margin-top 1s cubic-bezier(.3,1.28,.45,1)}\n#topo.gopen .pig-l{margin-top:40px;transition:margin-top 1s cubic-bezier(.3,1.28,.45,1)}\n#topo.gopen .pig-r,#topo.gopen .moeda-m[style*=\"top: 350px\"]{margin-top:210px;transition:margin-top 1s cubic-bezier(.3,1.28,.45,1)}\n#cfcream{display:block;position:absolute;left:0;right:0;top:0;height:108px;z-index:-1;pointer-events:none;background:linear-gradient(#FFF8E8,#FFF8E8) top/100% calc(100% - 18px) no-repeat;transition:height .6s cubic-bezier(.65,0,.35,1)}\n#topo.gopen #cfcream{height:318px;transition:height 1s cubic-bezier(.3,1.28,.45,1)}\n#cfbar{display:block;position:absolute;left:0;right:0;top:0;height:108px;z-index:6;pointer-events:none;touch-action:pan-y;transition:height .6s cubic-bezier(.65,0,.35,1);font-family:Roboto,system-ui,sans-serif;color:#102532;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}\n#cfbar.open{height:318px;pointer-events:auto;touch-action:none;transition:height 1s cubic-bezier(.3,1.28,.45,1)}\n#cfbar *{-webkit-tap-highlight-color:transparent}\n#cfhud{position:absolute;left:24px;top:24px;opacity:0;transform:translateY(8px);transition:opacity .4s .5s,transform .4s .5s;pointer-events:none}\n#cfbar.open #cfhud{opacity:1;transform:none}\n#cfbar.ended #cfhud{opacity:0;transition:opacity .25s}\n#cfhud small{display:block;font-size:11px;font-weight:700;letter-spacing:.09em;text-transform:uppercase;color:#102532;opacity:.55}\n#cfhud b{display:block;font-size:40px;line-height:1.05;font-weight:900;letter-spacing:-.03em}\n#cflives{display:flex;gap:6px;margin-top:6px}\n#cflives i{width:12px;height:12px;border-radius:50%;background:#F6B003;box-shadow:inset 0 -2px 0 rgba(0,0,0,.18);transition:transform .25s,opacity .25s,background .25s}\n#cflives i.off{background:#102532;opacity:.18;transform:scale(.7)}\n#cfpig{display:none;position:absolute;left:0;top:0;width:63px;height:52px;will-change:transform;z-index:3;touch-action:none}\n#cfpig img,.cfghost img{display:block;width:100%;height:100%;object-fit:contain;object-position:50% 100%;pointer-events:none;-webkit-user-drag:none}\n#cfpig img{transform-origin:50% 100%}\n.cfghost{position:absolute;left:0;top:0;width:63px;height:52px;pointer-events:none;will-change:transform,opacity;opacity:0;z-index:2}\n#cfsh{position:absolute;left:0;top:0;width:52px;height:8px;border-radius:50%;background:#0B1B24;opacity:.22;pointer-events:none;z-index:1;display:none}\n.cfcoin{position:absolute;left:0;top:0;width:4.4px;height:22px;pointer-events:none;will-change:transform;z-index:4}\n.cfcoin img{display:block;width:100%;height:100%}\n.cfplus{position:absolute;left:0;top:0;font:900 14px/1 Roboto,system-ui,sans-serif;color:#102532;pointer-events:none;z-index:6;opacity:0}\n#cfover{position:absolute;left:0;right:0;top:70px;text-align:center;opacity:0;pointer-events:none;transform:translateY(8px);transition:opacity .35s,transform .35s;z-index:7}\n#cfover.on{opacity:1;pointer-events:auto;transform:none}\n#cfover b{display:block;font-size:26px;font-weight:900;letter-spacing:-.02em}\n#cfover p{margin:6px 0 14px;font-size:14px;font-weight:500;opacity:.75}\n#cfover button{height:42px;padding:0 20px;margin:0 4px;border:0;border-radius:999px;font:700 15px/42px Roboto,system-ui,sans-serif;cursor:pointer}\n#cfagain{background:#102532;color:#F6B003}\n#cfclose,#cfswap{background:transparent;color:#102532;box-shadow:inset 0 0 0 2px #102532}\n#cfover .row2{margin-top:10px}\n#cfover .row2 button{height:34px;line-height:34px;font-size:14px;padding:0 14px}\n#cfpick{position:absolute;left:0;right:0;top:34px;text-align:center;opacity:0;pointer-events:none;transform:translateY(10px);transition:opacity .35s,transform .35s;z-index:8}\n#cfpick.on{opacity:1;pointer-events:auto;transform:none}\n#cfpick b{display:block;font-size:22px;font-weight:900;letter-spacing:-.02em}\n#cfpick p{margin:4px 0 0;font-size:13px;font-weight:500;opacity:.65}\n#cfpick .cfopts{display:flex;justify-content:center;gap:34px;margin-top:22px}\n#cfpick button{position:relative;border:0;background:transparent;padding:0 0 18px;width:104px;font:700 14px Roboto,system-ui,sans-serif;color:#102532;cursor:pointer;transition:transform .15s}\n#cfpick button:active{transform:scale(.94)}\n#cfpick button{isolation:isolate;overflow:visible;padding-top:14px;margin-top:-14px}\n#cfpick .cfpg{position:relative;display:block;width:96px;margin:0 auto 16px}\n#cfpick .cfpg img{display:block;width:100%;height:auto;pointer-events:none}\n#cfpick .cfpg::after{content:\"\";position:absolute;left:12%;right:12%;bottom:-4px;height:7px;border-radius:50%;background:#0B1B24;opacity:.2;z-index:-1}\n#cfx{position:absolute;right:14px;top:14px;width:40px;height:40px;border:0;border-radius:50%;background:transparent;box-shadow:inset 0 0 0 2px #102532;color:#102532;font:700 22px/40px Roboto,system-ui,sans-serif;padding:0;cursor:pointer;opacity:0;pointer-events:none;transition:opacity .3s;z-index:9}\n#cfbar.open #cfx{opacity:1;pointer-events:auto;transition:opacity .4s .5s}\n#cfx:active{transform:scale(.92)}\n#cfbar.picking #cfhud,#cfbar.picking #cflives{opacity:0}\n#cftip{position:absolute;left:0;right:0;top:150px;text-align:center;font-size:14px;font-weight:700;opacity:0;transition:opacity .4s;pointer-events:none;z-index:7}\n#cftip.on{opacity:.75}\n\n\n#cfpick .cfpg{margin-bottom:34px}\n#cfpick .cfpg img{transform-origin:50% 100%;animation:cfpulo1 .78s linear infinite;animation-delay:0s}\n#cfpick button+button .cfpg img{animation-name:cfpulo2}\n#cfpick .cfpg::after{left:50%;right:auto;width:52px;margin-left:0;bottom:-22px;height:13px;animation:cfpulo1s .78s linear infinite;transform:translateX(-50%)}\n#cfpick button+button .cfpg::after{animation-name:cfpulo2s}\n#cfpick .cfopts{margin-top:58px}\n@keyframes cfpulo1{0.0%{transform:translateY(-43.9px) scale(1.009,1.011)}3.846%{transform:translateY(-45.7px) scale(1.009,0.916)}7.692%{transform:translateY(-44.4px) scale(1.009,0.958)}11.538%{transform:translateY(-42.5px) scale(1.009,1.011)}15.385%{transform:translateY(-41.6px) scale(1.009,1.021)}19.231%{transform:translateY(-40.7px) scale(1.009,1.011)}23.077%{transform:translateY(-39.3px) scale(1.009,1.021)}26.923%{transform:translateY(-37.5px) scale(1.009,1.021)}30.769%{transform:translateY(-35.7px) scale(1.009,1.011)}34.615%{transform:translateY(-32.9px) scale(1.009,1.021)}38.462%{transform:translateY(-29.7px) scale(1.009,1.021)}42.308%{transform:translateY(-25.6px) scale(1.009,1.021)}46.154%{transform:translateY(-20.1px) scale(1.009,1.021)}50.0%{transform:translateY(-12.8px) scale(1.009,1.021)}53.846%{transform:translateY(-5.0px) scale(1.009,0.863)}57.692%{transform:translateY(0.0px) scale(1.009,0.568)}61.538%{transform:translateY(-22.0px) scale(1.009,0.768)}65.385%{transform:translateY(-32.9px) scale(1.0,0.821)}69.231%{transform:translateY(-38.0px) scale(0.982,0.884)}73.077%{transform:translateY(-40.2px) scale(0.91,0.947)}76.923%{transform:translateY(-41.6px) scale(0.784,0.989)}80.769%{transform:translateY(-42.1px) scale(0.532,1.042)}84.615%{transform:translateY(-41.6px) scale(0.784,1.105)}88.462%{transform:translateY(-40.7px) scale(0.91,1.168)}92.308%{transform:translateY(-39.8px) scale(0.982,1.221)}96.154%{transform:translateY(-41.6px) scale(1.0,1.126)}100.0%{transform:translateY(-43.9px) scale(1.009,1.011)}}\n@keyframes cfpulo1s{0.0%{transform:translateX(-50%) scale(1.000,1.000);opacity:0.120}3.846%{transform:translateX(-50%) scale(1.000,1.000);opacity:0.120}7.692%{transform:translateX(-50%) scale(1.000,1.000);opacity:0.120}11.538%{transform:translateX(-50%) scale(1.000,1.000);opacity:0.120}15.385%{transform:translateX(-50%) scale(1.034,1.000);opacity:0.126}19.231%{transform:translateX(-50%) scale(1.052,1.000);opacity:0.129}23.077%{transform:translateX(-50%) scale(1.069,1.000);opacity:0.133}26.923%{transform:translateX(-50%) scale(1.103,1.000);opacity:0.139}30.769%{transform:translateX(-50%) scale(1.138,1.000);opacity:0.145}34.615%{transform:translateX(-50%) scale(1.190,1.000);opacity:0.154}38.462%{transform:translateX(-50%) scale(1.259,1.000);opacity:0.167}42.308%{transform:translateX(-50%) scale(1.328,1.000);opacity:0.180}46.154%{transform:translateX(-50%) scale(1.431,1.000);opacity:0.198}50.0%{transform:translateX(-50%) scale(1.569,1.000);opacity:0.223}53.846%{transform:translateX(-50%) scale(1.759,1.000);opacity:0.258}57.692%{transform:translateX(-50%) scale(2.069,1.500);opacity:0.314}61.538%{transform:translateX(-50%) scale(1.552,1.000);opacity:0.220}65.385%{transform:translateX(-50%) scale(1.310,1.000);opacity:0.176}69.231%{transform:translateX(-50%) scale(1.172,1.000);opacity:0.151}73.077%{transform:translateX(-50%) scale(1.086,1.000);opacity:0.136}76.923%{transform:translateX(-50%) scale(1.052,1.000);opacity:0.129}80.769%{transform:translateX(-50%) scale(1.017,1.000);opacity:0.123}84.615%{transform:translateX(-50%) scale(1.000,1.000);opacity:0.120}88.462%{transform:translateX(-50%) scale(1.000,1.000);opacity:0.120}92.308%{transform:translateX(-50%) scale(1.000,1.000);opacity:0.120}96.154%{transform:translateX(-50%) scale(1.000,1.000);opacity:0.120}100.0%{transform:translateX(-50%) scale(1.000,1.000);opacity:0.120}}\n@keyframes cfpulo2{0.0%{transform:translateY(-13.5px) scale(1.0,1.0)}3.846%{transform:translateY(-5.6px) scale(1.0,0.845)}7.692%{transform:translateY(0.0px) scale(1.0,0.567)}11.538%{transform:translateY(-22.3px) scale(1.0,0.763)}15.385%{transform:translateY(-33.5px) scale(0.984,0.814)}19.231%{transform:translateY(-39.1px) scale(0.951,0.866)}23.077%{transform:translateY(-41.4px) scale(0.836,0.928)}26.923%{transform:translateY(-42.8px) scale(0.623,0.969)}30.769%{transform:translateY(-42.8px) scale(0.213,1.031)}34.615%{transform:translateY(-42.8px) scale(0.615,1.082)}38.462%{transform:translateY(-41.8px) scale(0.844,1.144)}42.308%{transform:translateY(-40.9px) scale(0.82,1.196)}46.154%{transform:translateY(-42.8px) scale(0.967,1.103)}50.0%{transform:translateY(-45.1px) scale(1.0,0.99)}53.846%{transform:translateY(-47.0px) scale(1.0,0.897)}57.692%{transform:translateY(-45.1px) scale(1.0,0.948)}61.538%{transform:translateY(-43.7px) scale(1.0,0.99)}65.385%{transform:translateY(-42.8px) scale(1.0,1.0)}69.231%{transform:translateY(-41.8px) scale(1.0,0.99)}73.077%{transform:translateY(-40.5px) scale(1.0,1.0)}76.923%{transform:translateY(-38.6px) scale(1.0,1.0)}80.769%{transform:translateY(-36.7px) scale(1.0,1.0)}84.615%{transform:translateY(-33.9px) scale(1.0,1.0)}88.462%{transform:translateY(-30.7px) scale(1.0,1.0)}92.308%{transform:translateY(-26.5px) scale(1.0,1.0)}96.154%{transform:translateY(-20.9px) scale(1.0,1.0)}100.0%{transform:translateY(-13.5px) scale(1.0,1.0)}}\n@keyframes cfpulo2s{0.0%{transform:translateX(-50%) scale(1.569,1.000);opacity:0.223}3.846%{transform:translateX(-50%) scale(1.759,1.000);opacity:0.258}7.692%{transform:translateX(-50%) scale(2.069,1.500);opacity:0.314}11.538%{transform:translateX(-50%) scale(1.552,1.000);opacity:0.220}15.385%{transform:translateX(-50%) scale(1.310,1.000);opacity:0.176}19.231%{transform:translateX(-50%) scale(1.172,1.000);opacity:0.151}23.077%{transform:translateX(-50%) scale(1.086,1.000);opacity:0.136}26.923%{transform:translateX(-50%) scale(1.052,1.000);opacity:0.129}30.769%{transform:translateX(-50%) scale(1.017,1.000);opacity:0.123}34.615%{transform:translateX(-50%) scale(1.000,1.000);opacity:0.120}38.462%{transform:translateX(-50%) scale(1.000,1.000);opacity:0.120}42.308%{transform:translateX(-50%) scale(1.000,1.000);opacity:0.120}46.154%{transform:translateX(-50%) scale(1.000,1.000);opacity:0.120}50.0%{transform:translateX(-50%) scale(1.000,1.000);opacity:0.120}53.846%{transform:translateX(-50%) scale(1.000,1.000);opacity:0.120}57.692%{transform:translateX(-50%) scale(1.000,1.000);opacity:0.120}61.538%{transform:translateX(-50%) scale(1.000,1.000);opacity:0.120}65.385%{transform:translateX(-50%) scale(1.034,1.000);opacity:0.126}69.231%{transform:translateX(-50%) scale(1.052,1.000);opacity:0.129}73.077%{transform:translateX(-50%) scale(1.069,1.000);opacity:0.133}76.923%{transform:translateX(-50%) scale(1.103,1.000);opacity:0.139}80.769%{transform:translateX(-50%) scale(1.138,1.000);opacity:0.145}84.615%{transform:translateX(-50%) scale(1.190,1.000);opacity:0.154}88.462%{transform:translateX(-50%) scale(1.259,1.000);opacity:0.167}92.308%{transform:translateX(-50%) scale(1.328,1.000);opacity:0.180}96.154%{transform:translateX(-50%) scale(1.431,1.000);opacity:0.198}100.0%{transform:translateX(-50%) scale(1.569,1.000);opacity:0.223}}\n}";document.head.appendChild(st);
header.insertAdjacentHTML('beforeend',"<div id=\"cfcream\" aria-hidden=\"true\"></div>\n<div id=\"cfbar\" aria-label=\"Jogo do cofrinho\">\n  <div id=\"cfhud\"><small>moedas guardadas</small><b id=\"cfsc\">0</b><div id=\"cflives\"><i></i><i></i><i></i></div></div>\n  <div id=\"cftip\">Arraste o porquinho para pegar as moedas</div>\n  <div id=\"cfpick\"><b>Escolha seu porquinho</b><p>Toque em um para come\u00e7ar</p><div class=\"cfopts\"><button type=\"button\" data-p=\"azul\"><span class=\"cfpg\"><img src=\"img/porco-azul.png\" alt=\"\"></span>Azul</button><button type=\"button\" data-p=\"laranja\"><span class=\"cfpg\"><img src=\"img/porco-laranja.png\" alt=\"\"></span>Laranja</button></div></div>\n  <div id=\"cfover\"><b id=\"cfov-t\">Guardou 0 moedas</b><p id=\"cfov-p\">Cofrinho cheio de vontade.</p><button id=\"cfagain\" type=\"button\">Jogar de novo</button><div class=\"row2\"><button id=\"cfswap\" type=\"button\">Trocar porquinho</button><button id=\"cfclose\" type=\"button\">Fechar</button></div></div>\n  <button id=\"cfx\" type=\"button\" aria-label=\"Fechar o jogo\">&times;</button>\n  <div id=\"cfsh\"></div>\n  <div id=\"cfpig\"><img id=\"cfpimg\" src=\"img/porco-azul.png\" alt=\"\" draggable=\"false\"></div>\n  <div id=\"cfassets\" style=\"display:none\"><img data-k=\"azul\" src=\"img/porco-azul.png\" alt=\"\"><img data-k=\"laranja\" src=\"img/porco-laranja.png\" alt=\"\"><img data-k=\"moeda\" src=\"img/moeda-vert.png\" alt=\"\"></div>\n</div>");
var nav=header.querySelector('nav');if(nav)nav.insertAdjacentHTML('beforeend',"<button id=\"cfplay\" type=\"button\">Jogar</button>");
})();
(function(){
var mq=window.matchMedia&&matchMedia('(max-width:900px)');
var topo=document.getElementById('topo'),bar=document.getElementById('cfbar'),pv=document.querySelector('.pv');
if(!topo||!bar||!pv)return;
var pig=document.getElementById('cfpig'),pimg=document.getElementById('cfpimg'),sh=document.getElementById('cfsh');
var sc=document.getElementById('cfsc'),lives=[].slice.call(document.querySelectorAll('#cflives i')),over=document.getElementById('cfover'),tip=document.getElementById('cftip'),pickEl=document.getElementById('cfpick');
var A={};[].forEach.call(document.querySelectorAll('#cfassets img'),function(i){A[i.getAttribute('data-k')]=i});
function src(k){return A[k].src}
var CLICKS=7,clicks=0,clickT=0,open=false,running=false;
var PW=63,PH=52,SCALE_OPEN=1.18,OPEN_H=318,CLOSED_H=108;
var BW=0,state='closed',closeTimer=0;
var x=0,tx=0,vx=0,hist=[],GHOSTS=9,ghosts=[];
for(var i=0;i<GHOSTS;i++){var g=document.createElement('div');g.className='cfghost';g.innerHTML='<img alt="" draggable="false">';bar.appendChild(g);ghosts.push(g)}
var coins=[],score=0,miss=0,spawnIn=0,last=0,squash=0,dragging=false;
function measure(){BW=bar.clientWidth}
addEventListener('resize',measure);
function baseX(){var r=pv.getBoundingClientRect(),b=bar.getBoundingClientRect();return r.left-b.left+(r.width-PW)/2}
function setSkin(k){pimg.src=src(k);ghosts.forEach(function(g){g.firstChild.src=src(k)})}
function showPick(){state='pick';pig.style.opacity=0;sh.style.display='none';bar.classList.add('picking');bar.classList.remove('ended');over.classList.remove('on');coins.forEach(function(c){c.el.remove()});coins=[];setTimeout(function(){if(state==='pick')pickEl.classList.add('on')},550)}
function choose(k){setSkin(k);pickEl.classList.remove('on');bar.classList.remove('picking');pig.style.opacity=1;sh.style.display='block';squash=1;reset();tip.classList.add('on');setTimeout(function(){tip.classList.remove('on')},3200)}
[].forEach.call(pickEl.querySelectorAll('button'),function(b){b.addEventListener('click',function(e){e.stopPropagation();choose(b.getAttribute('data-p'))})});
pickEl.addEventListener('pointerdown',function(e){e.stopPropagation()});
function openBar(){
  if(open)return;clearTimeout(closeTimer);open=true;measure();x=tx=baseX();hist=[];
  pv.style.visibility='hidden';pig.style.display='block';setSkin(pv.getAttribute('data-skin')||'azul');
  topo.classList.add('gopen','gz');bar.classList.add('open');showPick();
  if(!running){running=true;last=performance.now();requestAnimationFrame(frame)}
}
function closeBar(){
  open=false;pickEl.classList.remove('on');bar.classList.remove('picking');pig.style.opacity=1;sh.style.display='block';setSkin(pv.getAttribute('data-skin')||'azul');
  topo.classList.remove('gopen');bar.classList.remove('open');state='closed';clicks=0;over.classList.remove('on');bar.classList.remove('ended');dragging=false;
  coins.forEach(function(c){c.el.remove()});coins=[];
  setTimeout(function(){if(!open)topo.classList.remove('gz')},1200);
  closeTimer=setTimeout(function(){if(open)return;pv.style.visibility='';pig.style.display='none';sh.style.display='none';running=false},760);
}
function reset(){coins.forEach(function(c){c.el.remove()});coins=[];score=0;miss=0;sc.textContent=0;lives.forEach(function(l){l.classList.remove('off')});spawnIn=1.1;over.classList.remove('on');bar.classList.remove('ended');state='play'}
// 7 toques no porquinho do topo abrem o jogo (só no celular)
document.getElementById('cfplay').addEventListener('click',function(e){e.preventDefault();secreto()});
function px(e){var r=bar.getBoundingClientRect();return e.clientX-r.left}
bar.addEventListener('pointerdown',function(e){if(!open||state!=='play')return;dragging=true;tx=px(e)-PW/2;try{bar.setPointerCapture(e.pointerId)}catch(_){}});
bar.addEventListener('pointermove',function(e){if(dragging&&open&&state==='play')tx=px(e)-PW/2});
['pointerup','pointercancel'].forEach(function(n){bar.addEventListener(n,function(){dragging=false})});
addEventListener('keydown',function(e){if(!open||state!=='play')return;if(e.key==='ArrowLeft')tx-=70;if(e.key==='ArrowRight')tx+=70});
document.getElementById('cfagain').addEventListener('click',function(e){e.stopPropagation();reset()});
document.getElementById('cfswap').addEventListener('click',function(e){e.stopPropagation();showPick();pickEl.classList.add('on')});
document.getElementById('cfclose').addEventListener('click',function(e){e.stopPropagation();closeBar()});
var cfx=document.getElementById('cfx');cfx.addEventListener('pointerdown',function(e){e.stopPropagation()});cfx.addEventListener('click',function(e){e.stopPropagation();closeBar()});
addEventListener('keydown',function(e){if(open&&e.key==='Escape')closeBar()});
function spawn(){
  var el=document.createElement('div');el.className='cfcoin';el.innerHTML='<img alt="" draggable="false">';el.firstChild.src=src('moeda');bar.appendChild(el);
  var half=PW*SCALE_OPEN/2+22,cx=half+Math.random()*(BW-2*half)-2.2;
  coins.push({el:el,x:cx,y:-10,vy:0,ph:Math.random()*6.28,fs:2.2+Math.random()*1.6,caught:false,ct:0,cr:0});
}
function popup(px,py){
  var p=document.createElement('div');p.className='cfplus';p.textContent='+1';bar.appendChild(p);
  var a=p.animate([{opacity:0,transform:'translate('+px+'px,'+py+'px)'},{opacity:1,transform:'translate('+px+'px,'+(py-14)+'px)',offset:.2},{opacity:0,transform:'translate('+px+'px,'+(py-38)+'px)'}],{duration:650,easing:'ease-out'});
  a.onfinish=function(){p.remove()};
}
function lose(){
  miss++;var l=lives[miss-1];if(l)l.classList.add('off');
  if(miss>=3){state='over';document.getElementById('cfov-t').textContent='Guardou '+score+(score===1?' moeda':' moedas');
    document.getElementById('cfov-p').textContent=score>=25?'Cofrinho cheio. Você é rápido!':score>=10?'Boa! O porquinho agradece.':'Tenta de novo, ele ainda tem fome.';
    over.classList.add('on');dragging=false;bar.classList.add('ended');coins.forEach(function(c){c.el.style.transition='opacity .3s';c.el.style.opacity=0;(function(el){setTimeout(function(){el.remove()},320)})(c.el)});coins=[]}
}
function frame(t){
  if(!running)return;
  var dt=Math.min(.033,(t-last)/1000||0);last=t;
  var H=bar.getBoundingClientRect().height,sc2=open?SCALE_OPEN:1;
  var pw=PW*sc2,ph=PH*sc2,by=H-20;
  if(!open)tx=baseX();
  tx=Math.max(22,Math.min(BW-pw-22,tx));
  var prev=x;x+=(tx-x)*Math.min(1,dt*(open?16:30));vx=(x-prev)/Math.max(dt,.001);
  if(!open)x=baseX();
  hist.unshift(x);if(hist.length>40)hist.length=40;
  var sp=Math.min(1,Math.abs(vx)/900);
  if(state==='play'&&open){
    var spd=120+Math.min(130,score*3.2),gap=Math.max(.42,.95-score*.014);
    spawnIn-=dt;if(spawnIn<=0){spawn();spawnIn=gap*(.75+Math.random()*.5)}
    var top=by-ph;
    for(var i=coins.length-1;i>=0;i--){
      var c=coins[i];
      if(c.caught){c.ct+=dt/.22;var k=Math.min(1,c.ct);
        var cx=x+pw/2-2.2,cy=top+ph*.5;
        c.el.style.transform='translate('+(c.x+(cx-c.x)*k)+'px,'+(c.y+(cy-c.y)*k)+'px) rotate('+(c.cr*(1-k))+'deg) scaleX('+(1-k*.45)+')';
        if(k>=1){c.el.remove();coins.splice(i,1)}continue}
      c.vy=spd;c.y+=c.vy*dt;c.ph+=c.fs*dt;
      var rock=Math.sin(c.ph)*12,sway=Math.sin(c.ph*.8+1)*2.5;c.cr=rock;
      c.el.style.transform='translate('+(c.x+sway)+'px,'+c.y+'px) rotate('+rock+'deg)';
      var ccx=c.x+sway+2.2,ccy=c.y+22;
      if(ccy>=top+ph*.10&&ccy<=top+ph*.6&&Math.abs(ccx-(x+pw/2))<pw*.30){
        c.caught=true;c.ct=0;c.el.style.zIndex=2;c.x=c.x+sway;score++;sc.textContent=score;squash=1;popup(x+pw/2-8,top-4);
        sc.animate([{transform:'scale(1)'},{transform:'scale(1.18)'},{transform:'scale(1)'}],{duration:200,easing:'ease-out'});
      }else if(c.y>by+6){
        c.el.remove();coins.splice(i,1);lose();if(state==='over')break;
      }
    }
  }
  var lean=Math.max(-12,Math.min(12,vx/70)),sx=1,sy=1;
  if(squash>0){sx=1+.14*squash;sy=1-.16*squash;squash=Math.max(0,squash-dt*6)}
  var stretch=1+sp*.1;
  pig.style.transform='translate('+x+'px,'+(by-ph)+'px) scale('+sc2+')';
  pig.style.transformOrigin='0 0';
  pimg.style.transform='rotate('+lean+'deg) scale('+(sx*stretch)+','+sy+')';
  sh.style.transform='translate('+(x+pw*.14)+'px,'+(by-3)+'px) scaleX('+(pw/52*.86)+')';
  for(var g=0;g<GHOSTS;g++){
    var hx=hist[Math.min(hist.length-1,g+1)]||x,off=hx-x,a=(open&&sp>.1)?(.30-g*.03)*Math.min(1,(sp-.08)*2):0,st=ghosts[g];
    st.style.opacity=Math.max(0,a);
    st.style.transform='translate('+(x+off)+'px,'+(by-ph*.88)+'px) scale('+(sc2*(1+g*.03))+','+(sc2*.88)+')';
    st.style.filter='blur('+(.3+g*.28)+'px)';
  }
  requestAnimationFrame(frame);
}
// código secreto (igual ao do painel): teclado ↑ ↑ ↓ ↓ ← → ← → B A · toque: deslizar ↑ ↑ ↓ ↓ ← → ← → e tocar 2 vezes
function secreto(){if(open||!mq||!mq.matches)return;try{window.scrollTo({top:0,behavior:'smooth'})}catch(_){window.scrollTo(0,0)}setTimeout(openBar,open?0:250)}
var KK=['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a'],kp=0,kT=0;
addEventListener('keydown',function(e){
  if(open)return;var t=e.target&&e.target.tagName;if(t==='INPUT'||t==='TEXTAREA'||t==='SELECT')return;
  var now=Date.now();if(now-kT>4000)kp=0;kT=now;
  var k=e.key.length===1?e.key.toLowerCase():e.key;
  if(k===KK[kp]){kp++;if(kp===KK.length){kp=0;secreto()}}else kp=(k===KK[0])?1:0;
});
var KT=['U','U','D','D','L','R','L','R','T','T'],tp=0,tUlt=0,t0x=0,t0y=0,t0t=0;
document.addEventListener('touchstart',function(e){if(open||e.touches.length!==1)return;t0x=e.touches[0].clientX;t0y=e.touches[0].clientY;t0t=Date.now()},{passive:true});
document.addEventListener('touchend',function(e){
  if(open||!e.changedTouches.length)return;
  var dx=e.changedTouches[0].clientX-t0x,dy=e.changedTouches[0].clientY-t0y,ax=Math.abs(dx),ay=Math.abs(dy),now=Date.now(),g=null;
  if(ax<12&&ay<12&&now-t0t<350)g='T';else if(Math.max(ax,ay)>=45)g=ax>ay?(dx>0?'R':'L'):(dy>0?'D':'U');
  if(!g)return;if(now-tUlt>6000)tp=0;tUlt=now;
  if(g===KT[tp]){tp++;if(tp===KT.length){tp=0;secreto()}}else tp=(g===KT[0])?1:0;
},{passive:true});
window.__g={open:openBar,state:function(){return state},score:function(){return score},coins:function(){return coins},setTx:function(v){tx=v;dragging=false},pig:function(){return x},choose:choose};
})();
