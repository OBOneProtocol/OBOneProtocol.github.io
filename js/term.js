/* Hidden terminal. Press ` (backtick) anywhere, or click the ~/ in the header twice.
   Every answer is read from this page, so the terminal never says anything the page does not. */
(function(){
"use strict";
var box,out,inp,last=null,hist=[],hp=0;
function $(s,r){return(r||document).querySelector(s)}
function $$(s,r){return[].slice.call((r||document).querySelectorAll(s))}
function own(o,k){return Object.prototype.hasOwnProperty.call(o,k)}
function txt(n){return n?n.textContent.replace(/\s+/g," ").trim():""}
function line(s,c){var p=document.createElement("div");if(c)p.className=c;p.textContent=s;out.appendChild(p);return p}
function link(label,href,dl){var p=line("","t-l"),a=document.createElement("a");a.href=href;a.textContent=label;if(dl)a.setAttribute("download","");p.appendChild(a);return a}
function go(id){var el=document.getElementById(id);close();if(el)el.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"})}
function cards(sel){return $$(sel).map(function(a){return txt($("h3",a))})}
var FILES={
 "about.txt":function(){line(txt($(".hero h1")));line(txt($(".hero .sub")))},
 "skills.txt":function(){$$("#skills .card").forEach(function(c){var h=$("h3",c);if(h)line(txt(h)+": "+txt($("p",c)));else line(txt(c))})},
 "contact.txt":function(){line(txt($("#contact .lead")));$$("#contact .btns a").forEach(function(a){link(txt(a),a.getAttribute("href"))})},
 "resume.pdf":function(){link("resume.pdf (download)","resume.pdf",true)}
};
var CMDS={
 help:["list commands",function(){Object.keys(CMDS).forEach(function(k){if(CMDS[k][0])line(("  "+k+"            ").slice(0,14)+CMDS[k][0])});line("Tab completes. Up and down walk the history. Esc closes.","t-d")}],
 whoami:["who runs this site",function(){line("jesse-obymako");line(txt($(".hero .eyebrow")),"t-d")}],
 ls:["list files",function(){line(Object.keys(FILES).join("   "));line("also try: projects, merged, whoami, help","t-d")}],
 cat:["print a file: cat about.txt",function(a){var f=own(FILES,a[0])?FILES[a[0]]:null;if(f)f();else line("cat: "+(a[0]||"")+": no such file. Try ls.","t-e")}],
 projects:["the public projects",function(){cards("#work .card.feat").forEach(function(n){line("  "+n)});link("open Selected work","#work").onclick=function(e){e.preventDefault();go("work")}}],
 merged:["fixes merged upstream",function(){var m=cards("#work .grid .card");m.forEach(function(n){line("  "+n)});line(m.length+" listed. Each card on the page links to the pull request.","t-d")}],
 "git log":["same as merged",function(){CMDS.merged[1]()}],
 resume:["download the resume",function(){FILES["resume.pdf"]()}],
 contact:["how to reach me",function(){FILES["contact.txt"]()}],
 "sudo hire jesse":["",function(){line("[sudo] no password needed for this one.","t-g");FILES["contact.txt"]()}],
 workshop:["jump to the machine you can take apart",function(){go("workshop")}],
 theme:["switch light and dark",function(){var b=$("#theme");if(b)b.click();line("theme: "+document.documentElement.getAttribute("data-theme"))}],
 clear:["clear the screen",function(){out.textContent=""}],
 exit:["close the terminal",function(){close()}]
};
function run(raw){
 var s=raw.trim().replace(/\s+/g," ");line("$ "+s,"t-p");if(!s)return;
 hist.push(s);hp=hist.length;
 var low=s.toLowerCase(),k=own(CMDS,low)?low:low.split(" ")[0];
 if(k==="sudo"&&low!=="sudo hire jesse"){line("Nice try. This account can only read.","t-e");return}
 if(own(CMDS,k)){CMDS[k][1](low===k?[]:s.split(" ").slice(1));}
 else line(s.split(" ")[0]+": command not found. Type help.","t-e");
 out.scrollTop=out.scrollHeight;
}
function complete(){var v=inp.value.toLowerCase(),pool=Object.keys(CMDS).filter(function(k){return CMDS[k][0]}).concat(Object.keys(FILES).map(function(f){return"cat "+f}));var m=pool.filter(function(k){return k.indexOf(v)===0});if(m.length===1)inp.value=m[0];else if(m.length>1)line(m.join("   "),"t-d")}
function build(){
 box=document.createElement("div");box.id="hterm";box.setAttribute("role","dialog");box.setAttribute("aria-modal","true");box.setAttribute("aria-label","Terminal");box.hidden=true;
 box.innerHTML='<div class="ht-win"><div class="term-h ht-h"><i></i><i></i><i></i><span>jesse@oboneprotocol: ~</span><button type="button" class="ht-x" aria-label="Close terminal">&times;</button></div><div class="ht-out" aria-live="polite"></div><form class="ht-in"><label for="ht-cmd">$</label><input id="ht-cmd" type="text" maxlength="80" autocomplete="off" spellcheck="false" autocapitalize="off" aria-label="Command"></form></div>';
 document.body.appendChild(box);out=$(".ht-out",box);inp=$("#ht-cmd",box);
 $(".ht-x",box).onclick=close;
 box.addEventListener("mousedown",function(e){if(e.target===box)close()});
 $(".ht-in",box).onsubmit=function(e){e.preventDefault();var v=inp.value;inp.value="";run(v)};
 inp.addEventListener("keydown",function(e){
  if(e.key==="Escape"){e.preventDefault();close()}
  else if(e.key==="Tab"){e.preventDefault();complete()}
  else if(e.key==="ArrowUp"&&hp>0){e.preventDefault();inp.value=hist[--hp]}
  else if(e.key==="ArrowDown"){e.preventDefault();hp=Math.min(hist.length,hp+1);inp.value=hist[hp]||""}
 });
 box.addEventListener("keydown",function(e){if(e.key!=="Tab"||e.target===inp)return;var f=$$("button,input,a[href]",box),i=f.indexOf(document.activeElement);if(e.shiftKey&&i<=0){e.preventDefault();f[f.length-1].focus()}else if(!e.shiftKey&&i===f.length-1){e.preventDefault();f[0].focus()}});
 line("You found the terminal. Type help, or try: cat about.txt. Esc closes.","t-g");
}
function open(){if(!box)build();if(!box.hidden)return;last=document.activeElement;box.hidden=false;document.documentElement.classList.add("ht-on");inp.focus()}
function close(){if(!box||box.hidden)return;box.hidden=true;document.documentElement.classList.remove("ht-on");if(last&&last.focus)last.focus()}
document.addEventListener("keydown",function(e){
 if(e.key!=="`"||e.ctrlKey||e.metaKey||e.altKey)return;
 var t=e.target,tag=t&&t.tagName;
 if(tag==="INPUT"||tag==="TEXTAREA"||(t&&t.isContentEditable)){if(t.id!=="ht-cmd")return}
 e.preventDefault();if(box&&!box.hidden)close();else open();
});
var brand=$(".brand"),taps=0,tt;
if(brand)brand.addEventListener("click",function(){taps++;clearTimeout(tt);tt=setTimeout(function(){taps=0},600);if(taps===2){taps=0;open()}});
var hint=$("#term-hint");if(hint)hint.addEventListener("click",function(e){e.preventDefault();open()});
})();
