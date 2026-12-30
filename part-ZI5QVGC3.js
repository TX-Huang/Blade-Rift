import{a as C,c as M,d as k,g as A}from"./part-YYXTFCTR.js";import{a as w,f as q}from"./part-DH2AQINU.js";import{c as f,e as h,f as y,h as b,j as g,p as v,u as S}from"./part-MCKVVHB4.js";import"./part-AYHZPDM5.js";function x(c){let o=sessionStorage,l=g(o.blade)?o.blade:"rapier",r=Math.max(1,Math.min(7,parseInt(o.rivals,10)||3)),d=v(Number(o.roundSeconds)),u=o.format==="classic"?"classic":"party",a,e,t=document.querySelector("#popup");function n(){a.querySelector("#bladeName").textContent=b[l].name,q(a.querySelector("#loadout canvas"),l,"#aa3121")}function i(s){t.innerHTML=`<div class="row"><h2>選擇兵器</h2><button class="close" data-do="close" aria-label="關閉">×</button></div>
   ${M(s)}
   <button class="primary" id="equip">帶上${b[s].name}</button>`,k(t),t.querySelectorAll("[data-gear]").forEach(m=>m.onclick=()=>i(m.dataset.gear)),t.querySelector("#equip").onclick=()=>{l=o.blade=s,n(),t.close()},t.open||t.showModal()}function p(){a.querySelectorAll("[data-format]").forEach(m=>m.setAttribute("aria-pressed",m.dataset.format===u)),a.querySelector("#matchInfo").innerHTML=u==="party"?"搶鏢 ◆ 傳雷 ◆ 守擂　"+C(d):"90 秒內擊倒最多對手，落崖也會扣血";let s=a.querySelector("[name=roundSeconds]");s&&(s.onchange=()=>{d=v(Number(s.value)),o.roundSeconds=d}),a.querySelector("#rivalCount").textContent=r+" 名",a.querySelector("[data-do=fewer]").disabled=r===1,a.querySelector("[data-do=more]").disabled=r===7}c.lobby=s=>{a=s.ui,e=s.icon,a.innerHTML=`<div class="phoneHome">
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
     <button class="primary" data-do="play">${e("sword")}手機直接玩</button>
     <a class="joinGame" href="?pad">${e("pair")}當手把 · 輸入房號</a>
     <div class="footlinks"><button data-do="how">操作與規則</button><i></i><a href="?host">用手機開房 ↗</a></div>
    </div>
   </div>`,n(),p()},c.handle=(s,m)=>{switch(s){case"play":c.play({weapon:l,mode:u,bots:r,seconds:d});break;case"format":u=o.format=m.dataset.format,p();break;case"fewer":case"more":r+=s==="more"?1:-1,o.rivals=r,p();break;case"pick":i(l);break;case"how":t.innerHTML=`<div class="row"><h2>手機怎麼玩</h2><button class="close" data-do="close" aria-label="關閉">×</button></div>
      <h3>左手移動，右手出招</h3>
      <p>橫拿手機，在畫面左右兩半同時操作。左手左右拖移、上滑跳、下拉蹲、快速橫甩閃避。</p>
      <p>右手輕點快招，拖曳放開長招。按住最多格擋 0.8 秒，接招前瞬間舉劍可完美格擋。每人五滴血，歸零後兩秒復活。</p>
      <h3>派對三回合</h3>
      <p>搶鏢　拿到金鏢後，撐越久分數越高。</p><p>傳雷　打中別人傳出雷，別讓它在手上爆炸。</p><p>守擂　站在移動的金圈裡得分。</p>
      <p>每局可選 30、60、90 秒。正分前三名獲星，累計星數最高者勝，同星數看守擂秒數。</p>
      <h3>和朋友玩</h3>
      <p>電腦開啟同一個網址，手機掃大螢幕的 QR Code 或選「當手把」輸入房號。也可以「用手機開房」，按「＋本機」讓房主也能出招。朋友共看房主的戰場，建議連上相同 Wi-Fi。</p>`,t.showModal();break;default:return!1}return!0}}function H(c){let o,l,r,d=0;c.addControls=({ui:a,send:e,state:t})=>{if(o||=A(e),o.touches.size&&o.reset(),l=r=null,!["count","play"].includes(t.phase)||t.party?.intermission)return;let n=t.seats.find(p=>p.kb);if(d=n?t.groups.findIndex(p=>p.includes(n.id)):-1,d<0)return;let i=t.groups[d];a.style.setProperty("--team",w[d]),a.insertAdjacentHTML("beforeend",`<div class="battleTouch">
   <div class="touchArea" data-zone="legs"><div class="gesture"><strong>移動</strong><span>拖移 · 上滑跳 · 快甩閃避</span><span class="intent"></span><i></i></div></div>
   <div class="touchArea" data-zone="arms"><div class="gesture"><strong>出招</strong><span>點按快招 · 按住擋 · 滑動長招</span><span class="intent"></span><i></i></div></div>
  </div><div class="rotateTip">橫拿手機可放大戰場</div>`),i[0]!==n.id&&a.querySelector("[data-zone=legs]").remove(),i.at(-1)!==n.id&&a.querySelector("[data-zone=arms]").remove(),a.querySelectorAll(".stat")[d]?.classList.add("mine"),l=a.querySelector("[data-zone=legs] .gesture"),r=a.querySelector("[data-zone=arms] .gesture"),o.bind(a),c.updateControls(t)};function u(a,e,t,n){let i=a.firstElementChild;i.textContent!==e&&(i.textContent=e),a.classList.toggle("lit",!!n),a._ratio!==t&&(a._ratio=t,a.lastElementChild.style.transform="scaleX("+Math.max(0,Math.min(1,t))+")")}c.updateControls=a=>{if(!r&&!l)return;let e=a.fs[d],t=S(e),n=e.guardSpent&&!!o.held("arms"),i=e.follow?e.queued?"追刀！":"輕點追刀":n?"鬆手再擋":e.riposte?"反擊":e.guard?"格擋 "+((f-e.guard)/60).toFixed(1):e.cd?"收招":"出招";l&&u(l,t?"快甩閃開":e.cool?"閃避 "+(Math.ceil(e.cool/6)/10).toFixed(1):"移動",1-e.cool/h,t),r&&u(r,i,e.follow?e.follow/y:n||e.cd?0:1-e.guard/f,e.follow||e.riposte)}}export{x as pocketUI,H as touchControls};
