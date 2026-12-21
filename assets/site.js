(function(){
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  /* refuse to run inside another site's frame */
  if (window.top !== window.self) { try { window.top.location = window.self.location.href; } catch (e) { document.documentElement.style.display = "none"; return; } }
  var BOOKS = {
    day2: {name:"Funeral & burial booklet", pages:["Cover","Order of service","Eulogy","Eulogy continued","Tribute from Nan","From her children","Family & friends","Back cover"], dir:"assets/pages/day2/"},
    day1: {name:"Homecoming & vigil", pages:["Front","Schedule"], dir:"assets/pages/day1/"}
  };
  var PHOTOS = [
    ["portrait","Forever graceful"],["smile","That smile"],["gate","Hands raised in praise"],
    ["joy","Full of joy"],["veranda","At home on the veranda","veranda_face"],["red","Elegant in red"],
    ["cardigan","Quiet strength"],["yellow","Mama"]
  ];
  var $ = function(s){return document.querySelector(s)};
  var toast = function(t){var e=$("#toast");e.textContent=t;e.classList.add("on");setTimeout(function(){
  /* refuse to run inside another site's frame */
  if (window.top !== window.self) { try { window.top.location = window.self.location.href; } catch (e) { document.documentElement.style.display = "none"; return; } }e.classList.remove("on")},2200)};

  /* sticky bar */
  var bar=$("#bar"); var onScroll=function(){bar.classList.toggle("solid", scrollY>40)}; addEventListener("scroll",onScroll,{passive:true}); onScroll();

  /* stars */
  var cv=$("#stars"), cx=cv.getContext("2d"), st=[], still=matchMedia("(prefers-reduced-motion: reduce)").matches;
  function size(){var r=cv.getBoundingClientRect();cv.width=r.width*devicePixelRatio;cv.height=r.height*devicePixelRatio;st=[];for(var i=0;i<Math.round(r.width*r.height/9000);i++)st.push([Math.random()*cv.width,Math.random()*cv.height,Math.random()*1.3+.3,Math.random()*6.28]);}
  function draw(t){cx.clearRect(0,0,cv.width,cv.height);for(var i=0;i<st.length;i++){var s=st[i];cx.globalAlpha=.25+.45*(.5+.5*Math.sin(t/1400+s[3]));cx.fillStyle="#C7D7F0";cx.beginPath();cx.arc(s[0],s[1],s[2]*devicePixelRatio,0,6.283);cx.fill();}if(!still)requestAnimationFrame(draw);}
  size(); addEventListener("resize",size); requestAnimationFrame(draw);

  /* keep the full name visible on every screen */
  var nm=document.querySelector(".hero h1 .last");
  function fitName(){nm.style.fontSize="";var box=nm.parentElement.clientWidth,need=nm.scrollWidth;if(need>box){var f=parseFloat(getComputedStyle(nm).fontSize);nm.style.fontSize=Math.floor(f*box/need*0.98)+"px";}}
  fitName(); addEventListener("resize",fitName); if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fitName); addEventListener("load",fitName);

  /* hero parallax */
  var cl=$("#cluster"), hero=document.querySelector(".hero");
  if(!still && matchMedia("(pointer:fine)").matches){
    hero.addEventListener("pointermove",function(e){var r=hero.getBoundingClientRect();cl.style.setProperty("--px",((e.clientX-r.left)/r.width-.5).toFixed(3));cl.style.setProperty("--py",((e.clientY-r.top)/r.height-.5).toFixed(3));});
    hero.addEventListener("pointerleave",function(){cl.style.setProperty("--px",0);cl.style.setProperty("--py",0);});
  } else if(!still){
    addEventListener("scroll",function(){var y=Math.min(scrollY/innerHeight,1);cl.style.setProperty("--py",(-y*.6).toFixed(3));},{passive:true});
  }

  /* candle */
  var cd=$("#candle"), ct=$("#candleText");
  function lit(on){cd.classList.toggle("lit",on);cd.setAttribute("aria-pressed",on);ct.innerHTML=on?"<b>Your candle is lit</b>Remembering Mama with you":"<b>Light a candle</b>Tap to remember Mama";}
  try{lit(localStorage.getItem("minnan-candle")==="1")}catch(e){}
  cd.onclick=function(){var on=!cd.classList.contains("lit");lit(on);try{localStorage.setItem("minnan-candle",on?"1":"0")}catch(e){}};

  /* live status and countdown, East Africa Time (UTC+3) */
  function eat(){return new Date(Date.now()+3*3600e3);} // read with getUTC*
  function eatDate(d,hm){var p=hm.split(":");return Date.UTC(+d.slice(0,4),+d.slice(5,7)-1,+d.slice(8,10),+p[0],+p[1])-3*3600e3;}
  function mark(){
    var now=Date.now();
    document.querySelectorAll(".sched").forEach(function(ul){
      var d=ul.dataset.day, items=[].slice.call(ul.querySelectorAll(".item"));
      items.forEach(function(li,i){
        var s=eatDate(d,li.dataset.t), nx=items[i+1], e=li.dataset.end?eatDate(d,li.dataset.end):(nx?eatDate(d,nx.dataset.t):s+3600e3);
        li.classList.toggle("live", now>=s && now<e); li.classList.toggle("done", now>=e);
      });
    });
    var d1=eatDate("2026-12-28","08:30"), d2=eatDate("2026-12-29","07:00"), end=eatDate("2026-12-29","14:15");
    var title=$("#nowTitle"), sub=$("#nowSub"), c=$("#count"), target=null;
    if(document.body.dataset.view==="day2"&&now<d2){title.textContent="Laying Mama to rest";sub.textContent="Funeral and burial begins Tuesday 29th December, 7:00 am";target=d2;}
    else if(now<d1){title.textContent="Bringing Mama home";sub.textContent="Homecoming begins Monday 28th December, 8:30 am";target=d1;}
    else if(now<d2){title.textContent="Homecoming and vigil";sub.textContent="Funeral and burial begins Tuesday 29th December, 7:00 am";target=d2;}
    else if(now<end){title.textContent="Funeral and burial today";sub.textContent="Anjego, Family Home · see the live programme below";}
    else {title.textContent="Forever in our hearts";sub.textContent="Thank you for walking with the family";}
    if(target){var s=Math.max(0,Math.floor((target-now)/1000)),u=[["Days",Math.floor(s/86400)],["Hrs",Math.floor(s%86400/3600)],["Min",Math.floor(s%3600/60)],["Sec",s%60]];
      c.innerHTML=u.map(function(x){return "<div><b>"+x[1]+"</b><small>"+x[0]+"</small></div>"}).join("");} else c.innerHTML="";
  }
  mark(); setInterval(mark,1000);

  /* booklet: one long page */
  var cur="day2", track=$("#track");
  var PDFS={day2:"assets/pdf/Burial-Programme-29-December-2026.pdf",day1:"assets/pdf/Homecoming-and-Vigil-Programme-28-December-2026.pdf"};
  function build(k){
    cur=k; var b=BOOKS[k];
    track.innerHTML=b.pages.map(function(p,i){return '<figure><figcaption><b>'+String(i+1).padStart(2,"0")+'</b>'+p+'</figcaption><img loading="'+(i<1?"eager":"lazy")+'" width="1200" height="1704" src="'+b.dir+'p-'+(i+1)+'.jpg" alt="'+b.name+", page "+(i+1)+": "+p+'" data-i="'+i+'"></figure>'}).join("");
    $("#bookPdf").href=PDFS[k]; $("#bookPdf").textContent=k==="day2"?"Download this booklet":"Download this programme";
    document.querySelectorAll(".tabs button").forEach(function(x){x.setAttribute("aria-selected", x.dataset.book===k)});
  }
  document.querySelectorAll(".tabs button").forEach(function(b){b.onclick=function(){build(b.dataset.book);var t=document.getElementById("booklet");if(t.getBoundingClientRect().top<0)t.scrollIntoView({behavior:"smooth"})}});
  build("day2");

  /* gallery spotlight */
  var frame=$("#frame"), comb=$("#comb"), gAt=0, gPlay=!still, gTimer=null, gVisible=false;
  frame.insertAdjacentHTML("afterbegin",PHOTOS.map(function(p,i){return '<img src="assets/img/'+p[0]+'.jpg" alt="'+p[1]+'" loading="'+(i<2?"eager":"lazy")+'">'}).join(""));
  comb.innerHTML=PHOTOS.map(function(p,i){return '<button type="button" role="listitem" data-g="'+i+'" aria-label="Show photo: '+p[1]+'"><img loading="lazy" src="assets/img/'+(p[2]||p[0])+'.jpg" alt=""></button>'}).join("");
  $("#gTot").textContent="/ "+String(PHOTOS.length).padStart(2,"0");
  function gShow(i){
    gAt=(i+PHOTOS.length)%PHOTOS.length;
    frame.querySelectorAll("img").forEach(function(im,k){im.classList.toggle("on",k===gAt)});
    comb.querySelectorAll("button").forEach(function(b,k){b.setAttribute("aria-current",k===gAt)});
    $("#gCap").textContent=PHOTOS[gAt][1]; $("#gNum").textContent=String(gAt+1).padStart(2,"0");
    var bar=$("#gBar"); bar.classList.remove("run"); void bar.offsetWidth; if(gPlay&&gVisible) bar.classList.add("run");
    clearTimeout(gTimer); if(gPlay&&gVisible) gTimer=setTimeout(function(){
  /* refuse to run inside another site's frame */
  if (window.top !== window.self) { try { window.top.location = window.self.location.href; } catch (e) { document.documentElement.style.display = "none"; return; } }gShow(gAt+1)},6000);
  }
  function gSetPlay(on){gPlay=on;$("#gPlay").setAttribute("aria-label",on?"Pause slideshow":"Play slideshow");
    $("#gPlayA").setAttribute("width",on?4:0);$("#gPlayB").setAttribute("width",on?4:0);
    var svg=$("#gPlay svg"); var tri=svg.querySelector("path"); if(!on&&!tri){svg.insertAdjacentHTML("beforeend",'<path d="M8 5l11 7-11 7z"/>')} if(on&&tri)tri.remove(); gShow(gAt);}
  comb.addEventListener("click",function(e){var b=e.target.closest("button");if(b){gSetPlay(false);gShow(+b.dataset.g)}});
  $("#gPrev").onclick=function(){gShow(gAt-1)}; $("#gNext").onclick=function(){gShow(gAt+1)};
  $("#gPlay").onclick=function(){gSetPlay(!gPlay)};
  if("IntersectionObserver" in window){new IntersectionObserver(function(es){gVisible=es[0].isIntersecting;gShow(gAt)},{threshold:.35}).observe(frame);} else {gVisible=true;}
  var gsx=null; frame.addEventListener("touchstart",function(e){gsx=e.touches[0].clientX},{passive:true});
  frame.addEventListener("touchend",function(e){if(gsx===null)return;var dx=e.changedTouches[0].clientX-gsx;gsx=null;if(Math.abs(dx)>40){e.preventDefault();gShow(gAt+(dx<0?1:-1))}});
  gSetPlay(gPlay);

  /* lightbox */
  var lb=$("#lb"), lbImg=$("#lbImg"), lbStage=$("#lbStage"), set=[], at=0, opener=null;
  function show(){var s=set[at];lbImg.src=s[0];lbImg.alt=s[1];$("#lbCap").textContent=(at+1)+" / "+set.length;lbStage.classList.remove("zoom");lbStage.scrollTo(0,0);}
  function open(list,i){set=list;at=i;opener=document.activeElement;show();if(lb.showModal)lb.showModal();else lb.setAttribute("open","");}
  function close(){lb.close?lb.close():lb.removeAttribute("open");if(opener)opener.focus();}
  track.addEventListener("click",function(e){var im=e.target.closest("img");if(!im)return;var b=BOOKS[cur];open(b.pages.map(function(p,i){return [b.dir+"p-"+(i+1)+".jpg",b.name+", page "+(i+1)+": "+p]}),+im.dataset.i);});
  function gOpen(){gSetPlay(false);open(PHOTOS.map(function(p){return ["assets/img/"+p[0]+".jpg",p[1]]}),gAt);}
  frame.addEventListener("click",gOpen); frame.addEventListener("keydown",function(e){if(e.key==="Enter"||e.key===" "){e.preventDefault();gOpen()}});
  lbImg.addEventListener("click",function(e){e.stopPropagation();lbStage.classList.toggle("zoom");});
  lbStage.addEventListener("click",function(e){if(e.target===lbStage)close();});
  $("#lbClose").onclick=close;
  $("#lbPrev").onclick=function(){at=(at-1+set.length)%set.length;show()};
  $("#lbNext").onclick=function(){at=(at+1)%set.length;show()};
  lb.addEventListener("keydown",function(e){if(e.key==="ArrowRight")$("#lbNext").click();if(e.key==="ArrowLeft")$("#lbPrev").click();});
  var sx=null; lbStage.addEventListener("touchstart",function(e){if(e.touches.length===1&&!lbStage.classList.contains("zoom"))sx=e.touches[0].clientX},{passive:true});
  lbStage.addEventListener("touchend",function(e){if(sx===null)return;var dx=e.changedTouches[0].clientX-sx;sx=null;if(Math.abs(dx)>50){(dx<0?$("#lbNext"):$("#lbPrev")).click()}});

  /* share */
  var url="https://naphymoro.github.io/minnan/";
  $("#shareBtn").onclick=function(){
    var data={title:"In loving memory of Jane Anyango Odhiambo (Min Nan)",text:"Programmes for the homecoming (28th December) and the funeral and burial (29th December 2026).",url:url};
    if(navigator.share){navigator.share(data).catch(function(){
  /* refuse to run inside another site's frame */
  if (window.top !== window.self) { try { window.top.location = window.self.location.href; } catch (e) { document.documentElement.style.display = "none"; return; } }});}
    else if(navigator.clipboard){navigator.clipboard.writeText(url).then(function(){
  /* refuse to run inside another site's frame */
  if (window.top !== window.self) { try { window.top.location = window.self.location.href; } catch (e) { document.documentElement.style.display = "none"; return; } }toast("Link copied")});}
    else prompt("Copy this link",url);
  };

  /* single-day view: #day1 or #day2 shows only that day */
  var DAYS={
    day1:{title:'<span class="hand">body collection, homecoming &amp;</span>Overnight vigil',sub:"Monday 28th December 2026 · Migori District Referral Hospital to Anjego, Family Home"},
    day2:{title:'<span class="hand">funeral &amp;</span>Burial service',sub:"Tuesday 29th December 2026 · Anjego, Family Home"}
  };
  var dayhead=$("#dayhead"), body=document.body, lastView=null;
  function route(){
    var hsh=(location.hash||"").slice(1), v=DAYS[hsh]?hsh:"home";
    if(v===lastView){ return; }
    lastView=v;
    if(v==="home"){
      body.classList.remove("focus"); body.removeAttribute("data-view"); dayhead.hidden=true;
      document.title="Jane Anyango Odhiambo (Min Nan) 1965 - 2026 | In loving memory";
    } else {
      body.classList.add("focus"); body.setAttribute("data-view",v); dayhead.hidden=false;
      $("#dhTitle").innerHTML=DAYS[v].title; $("#dhSub").textContent=DAYS[v].sub;
      build(v); mark();
      document.title=(v==="day1"?"Homecoming & vigil, 28 Dec":"Funeral & burial, 29 Dec")+" | Min Nan";
      window.scrollTo(0,0); requestAnimationFrame(function(){requestAnimationFrame(function(){window.scrollTo(0,0)})}); setTimeout(function(){window.scrollTo(0,0)},60);
    }
    document.querySelectorAll("[data-sw]").forEach(function(a){a.toggleAttribute("aria-current",a.dataset.sw===v);if(a.dataset.sw===v)a.setAttribute("aria-current","page")});
    document.querySelectorAll(".bar nav a").forEach(function(a){if(a.getAttribute("href")==="#"+v)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current");});
    document.querySelectorAll(".tabbar a").forEach(function(a){var on=a.dataset.tab===v; if(on)a.setAttribute("aria-current","page"); else a.removeAttribute("aria-current");});
  }
  addEventListener("hashchange",function(){
    var hsh=(location.hash||"").slice(1);
    if(!DAYS[hsh] && lastView!=="home"){ lastView=null; route(); var t=hsh&&document.getElementById(hsh); if(t) setTimeout(function(){t.scrollIntoView()},30); return; }
    route();
  });
  route();
  document.querySelectorAll("[data-open]").forEach(function(b){b.onclick=function(){
    if(location.hash.slice(1)===b.dataset.open){document.getElementById("booklet").scrollIntoView({behavior:"smooth"});}
    else {location.hash=b.dataset.open;}
  }});

  /* reveal */
  if("IntersectionObserver" in window){var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add("in");io.unobserve(x.target)}})},{threshold:.12});document.querySelectorAll(".reveal").forEach(function(e){io.observe(e)});}
  else document.querySelectorAll(".reveal").forEach(function(e){e.classList.add("in")});
})();
