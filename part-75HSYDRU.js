import{b as I,c as T,f as H}from"./part-IEHPYXWL.js";import{a as A,f as L}from"./part-W4KFPJNJ.js";import{d as S,f as q,g as C,i as h,k,s as M}from"./part-WA3VGJTA.js";import"./part-AYHZPDM5.js";function W(r){let s=sessionStorage,d=k(s.blade)?s.blade:"rapier",l=Math.max(1,Math.min(7,parseInt(s.rivals,10)||3)),u=s.format==="classic"?"classic":"party",n,t,f,i,c,o=document.querySelector("#popup");function y(){t.querySelector("#bladeName").textContent=h[d].name,L(t.querySelector("#loadout canvas"),d,"#aa3121")}function g(a){o.innerHTML=`<div class="row"><h2>選擇兵器</h2><button class="close" data-do="close" aria-label="關閉">×</button></div>
   ${I(a)}
   <button class="primary" id="equip">帶上${h[a].name}</button>`,T(o),o.querySelectorAll("[data-gear]").forEach(e=>e.onclick=()=>g(e.dataset.gear)),o.querySelector("#equip").onclick=()=>{d=s.blade=a,y(),o.close()},o.open||o.showModal()}function v(){t.querySelectorAll("[data-format]").forEach(a=>a.setAttribute("aria-pressed",a.dataset.format===u)),t.querySelector("#matchInfo").textContent=u==="party"?"搶鏢　◆　傳雷　◆　守擂　／　各 30 秒":"90 秒內擊倒最多對手，落崖也會扣血",t.querySelector("#rivalCount").textContent=l+" 名",t.querySelector("[data-do=fewer]").disabled=l===1,t.querySelector("[data-do=more]").disabled=l===7}r.lobby=a=>{n||=H(a.send),n.reset(),i=c=null,{ui:t,icon:f}=a,t.innerHTML=`<div class="phoneHome">
    <div class="cover">
     <img src="./duel.webp" alt="劍走偏鋒">
     <div class="sealLine"><span></span>B L A D E　R I F T<span></span></div>
    </div>
    <div class="homeTools">
     <div class="formats" aria-label="選擇賽制">
      <button data-format="party" data-do="format">派對三回合</button><button data-format="classic" data-do="format">經典亂鬥</button>
     </div>
     <p id="matchInfo"></p>
     <div class="gearLine">
      <button data-do="pick" id="loadout" aria-label="選擇兵器"><canvas width="210" height="110"></canvas><b id="bladeName"></b><span>›</span></button>
      <div class="rivals"><small>電腦對手</small><div><button data-do="fewer" aria-label="減少對手">−</button><b id="rivalCount"></b><button data-do="more" aria-label="增加對手">＋</button></div></div>
     </div>
     <button class="primary" data-do="play">${f("sword")}手機直接玩</button>
     <a class="joinGame" href="?pad">${f("pair")}當手把 · 輸入房號</a>
     <div class="footlinks"><button data-do="how">操作與規則</button><i></i><a href="?host">開大螢幕房間 ↗</a></div>
    </div>
   </div>`,y(),v()},r.handle=(a,e)=>{switch(a){case"play":r.play({weapon:d,mode:u,bots:l});break;case"format":u=s.format=e.dataset.format,v();break;case"fewer":case"more":l+=a==="more"?1:-1,s.rivals=l,v();break;case"pick":g(d);break;case"how":o.innerHTML=`<div class="row"><h2>手機怎麼玩</h2><button class="close" data-do="close" aria-label="關閉">×</button></div>
      <h3>左手移動，右手出招</h3>
      <p>橫拿手機，在畫面左右兩半同時操作。左手左右拖移、上滑跳、下拉蹲、快速橫甩閃避。</p>
      <p>右手輕點快招，拖曳放開長招。按住最多格擋 0.8 秒，接招前瞬間舉劍可完美格擋。每人五滴血，歸零後兩秒復活。</p>
      <h3>派對三回合</h3>
      <p>搶鏢　拿到金鏢後，撐越久分數越高。</p><p>傳雷　打中別人傳出雷，別讓它在手上爆炸。</p><p>守擂　站在移動的金圈裡得分。</p>
      <p>每局得分前三名可獲星，三局累計星數最高者勝。</p>
      <h3>和朋友玩</h3>
      <p>電腦開啟同一個網址，手機掃大螢幕的 QR Code 或選「當手把」輸入房號。建議連上相同 Wi-Fi。</p>`,o.showModal();break;default:return!1}return!0},r.addControls=({state:a})=>{n.touches.size&&n.reset(),i=c=null,!(!["count","play"].includes(a.phase)||a.party?.intermission)&&(t.style.setProperty("--team",A[0]),t.insertAdjacentHTML("beforeend",`<div class="battleTouch">
   <div class="touchArea" data-zone="legs"><div class="gesture"><strong>移動</strong><span>拖移 · 上滑跳 · 快甩閃避</span><i></i></div></div>
   <div class="touchArea" data-zone="arms"><div class="gesture"><strong>出招</strong><span>點按快招 · 按住擋 · 滑動長招</span><i></i></div></div>
  </div><div class="rotateTip">橫拿手機可放大戰場</div>`),t.querySelector(".stat")?.classList.add("mine"),i=t.querySelector("[data-zone=legs] .gesture"),c=t.querySelector("[data-zone=arms] .gesture"),n.bind(t),r.updateControls(a))};function w(a,e,p,m){let b=a.firstElementChild;b.textContent!==e&&(b.textContent=e),a.classList.toggle("lit",!!m),a.lastElementChild.style.transform="scaleX("+Math.max(0,Math.min(1,p))+")"}r.updateControls=a=>{if(!c||!i)return;let e=a.fs[0],p=M(e),m=e.guardSpent&&[...n.touches.values()].some(x=>x.side==="arms"),b=e.follow?e.queued?"追刀！":"輕點追刀":m?"鬆手再擋":e.riposte?"反擊":e.guard?"格擋":e.cd?"收招":"出招";w(i,p?"快甩閃開":"移動",1-e.cool/q,p),w(c,b,e.follow?e.follow/C:m||e.cd?0:1-e.guard/S,e.follow||e.riposte)}}export{W as pocketUI};
