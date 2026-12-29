import{a as C,c as k,d as M,g as A}from"./part-GMEZGUM3.js";import{a as w,f as q}from"./part-3WEGZZOZ.js";import{c as v,e as h,f as y,h as f,j as g,p as b,u as S}from"./part-MCKVVHB4.js";import"./part-AYHZPDM5.js";function x(u){let o=sessionStorage,l=g(o.blade)?o.blade:"rapier",r=Math.max(1,Math.min(7,parseInt(o.rivals,10)||3)),d=b(Number(o.roundSeconds)),p=o.format==="classic"?"classic":"party",e,a,t=document.querySelector("#popup");function n(){e.querySelector("#bladeName").textContent=f[l].name,q(e.querySelector("#loadout canvas"),l,"#aa3121")}function i(s){t.innerHTML=`<div class="row"><h2>選擇兵器</h2><button class="close" data-do="close" aria-label="關閉">×</button></div>
   ${k(s)}
   <button class="primary" id="equip">帶上${f[s].name}</button>`,M(t),t.querySelectorAll("[data-gear]").forEach(m=>m.onclick=()=>i(m.dataset.gear)),t.querySelector("#equip").onclick=()=>{l=o.blade=s,n(),t.close()},t.open||t.showModal()}function c(){e.querySelectorAll("[data-format]").forEach(m=>m.setAttribute("aria-pressed",m.dataset.format===p)),e.querySelector("#matchInfo").innerHTML=p==="party"?"搶鏢 ◆ 傳雷 ◆ 守擂　"+C(d):"90 秒內擊倒最多對手，落崖也會扣血";let s=e.querySelector("[name=roundSeconds]");s&&(s.onchange=()=>{d=b(Number(s.value)),o.roundSeconds=d}),e.querySelector("#rivalCount").textContent=r+" 名",e.querySelector("[data-do=fewer]").disabled=r===1,e.querySelector("[data-do=more]").disabled=r===7}u.lobby=s=>{e=s.ui,a=s.icon,e.innerHTML=`<div class="phoneHome">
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
     <button class="primary" data-do="play">${a("sword")}手機直接玩</button>
     <a class="joinGame" href="?pad">${a("pair")}當手把 · 輸入房號</a>
     <div class="footlinks"><button data-do="how">操作與規則</button><i></i><a href="?host">用手機開房 ↗</a></div>
    </div>
   </div>`,n(),c()},u.handle=(s,m)=>{switch(s){case"play":u.play({weapon:l,mode:p,bots:r,seconds:d});break;case"format":p=o.format=m.dataset.format,c();break;case"fewer":case"more":r+=s==="more"?1:-1,o.rivals=r,c();break;case"pick":i(l);break;case"how":t.innerHTML=`<div class="row"><h2>手機怎麼玩</h2><button class="close" data-do="close" aria-label="關閉">×</button></div>
      <h3>左手移動，右手出招</h3>
      <p>橫拿手機，在畫面左右兩半同時操作。左手左右拖移、上滑跳、下拉蹲、快速橫甩閃避。</p>
      <p>右手輕點快招，拖曳放開長招。按住最多格擋 0.8 秒，接招前瞬間舉劍可完美格擋。每人五滴血，歸零後兩秒復活。</p>
      <h3>派對三回合</h3>
      <p>搶鏢　拿到金鏢後，撐越久分數越高。</p><p>傳雷　打中別人傳出雷，別讓它在手上爆炸。</p><p>守擂　站在移動的金圈裡得分。</p>
      <p>每局可選 30、60、90 秒。正分前三名獲星，累計星數最高者勝，同星數看守擂秒數。</p>
      <h3>和朋友玩</h3>
      <p>電腦開啟同一個網址，手機掃大螢幕的 QR Code 或選「當手把」輸入房號。也可以「用手機開房」，按「＋本機」讓房主也能出招。朋友共看房主的戰場，建議連上相同 Wi-Fi。</p>`,t.showModal();break;default:return!1}return!0}}function H(u){let o,l,r,d=0;u.addControls=({ui:e,send:a,state:t})=>{if(o||=A(a),o.touches.size&&o.reset(),l=r=null,!["count","play"].includes(t.phase)||t.party?.intermission)return;let n=t.seats.find(c=>c.kb);if(d=n?t.groups.findIndex(c=>c.includes(n.id)):-1,d<0)return;let i=t.groups[d];e.style.setProperty("--team",w[d]),e.insertAdjacentHTML("beforeend",`<div class="battleTouch">
   <div class="touchArea" data-zone="legs"><div class="gesture"><strong>移動</strong><span>拖移 · 上滑跳 · 快甩閃避</span><i></i></div></div>
   <div class="touchArea" data-zone="arms"><div class="gesture"><strong>出招</strong><span>點按快招 · 按住擋 · 滑動長招</span><i></i></div></div>
  </div><div class="rotateTip">橫拿手機可放大戰場</div>`),i[0]!==n.id&&e.querySelector("[data-zone=legs]").remove(),i.at(-1)!==n.id&&e.querySelector("[data-zone=arms]").remove(),e.querySelectorAll(".stat")[d]?.classList.add("mine"),l=e.querySelector("[data-zone=legs] .gesture"),r=e.querySelector("[data-zone=arms] .gesture"),o.bind(e),u.updateControls(t)};function p(e,a,t,n){let i=e.firstElementChild;i.textContent!==a&&(i.textContent=a),e.classList.toggle("lit",!!n),e.lastElementChild.style.transform="scaleX("+Math.max(0,Math.min(1,t))+")"}u.updateControls=e=>{if(!r&&!l)return;let a=e.fs[d],t=S(a),n=a.guardSpent&&[...o.touches.values()].some(c=>c.side==="arms"),i=a.follow?a.queued?"追刀！":"輕點追刀":n?"鬆手再擋":a.riposte?"反擊":a.guard?"格擋":a.cd?"收招":"出招";l&&p(l,t?"快甩閃開":"移動",1-a.cool/h,t),r&&p(r,i,a.follow?a.follow/y:n||a.cd?0:1-a.guard/v,a.follow||a.riposte)}}export{x as pocketUI,H as touchControls};
