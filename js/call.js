/* "You make the call": three scripted requests, Approve / Hold / Show me why. No network, no score.
   Without JavaScript every answer stays visible as plain text. */
(function(){
"use strict";
var list=document.getElementById("calls");if(!list)return;
var CH=[["approve","Approve"],["hold","Hold"],["why","Show me why"]],done=0;
[].forEach.call(list.querySelectorAll(".callc"),function(c){
 var res=c.querySelectorAll(".res"),row=document.createElement("div"),picked=false;
 [].forEach.call(res,function(r){r.hidden=true;r.setAttribute("role","status")});
 row.className="call-btns";
 CH.forEach(function(ch){
  var b=document.createElement("button");b.type="button";b.textContent=ch[1];b.className="btn"+(ch[0]==="why"?" ghost":"");
  b.onclick=function(){
   [].forEach.call(res,function(r){r.hidden=r.getAttribute("data-for")!==ch[0]});
   if(ch[0]!=="why"){
    c.classList.remove("ok","miss");c.classList.add(ch[0]===c.getAttribute("data-right")?"ok":"miss");
    [].forEach.call(row.querySelectorAll("button"),function(x){x.setAttribute("aria-pressed",String(x===b))});
    if(!picked){picked=true;done++;if(done===3){var e=document.getElementById("call-end");if(e)e.classList.add("lit")}}
   }
  };
  if(ch[0]!=="why")b.setAttribute("aria-pressed","false");
  row.appendChild(b);
 });
 c.querySelector(".det").after(row);
});
})();
