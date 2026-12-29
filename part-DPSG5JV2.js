import{b as S,c as q,f as C}from"./part-KC2FJ45L.js";import{a as g,f as w}from"./part-W4KFPJNJ.js";import{d as f,f as b,g as v,i as m,k as h,s as y}from"./part-WA3VGJTA.js";import"./part-AYHZPDM5.js";function x(u){let s=sessionStorage,d=h(s.blade)?s.blade:"rapier",r=Math.max(1,Math.min(7,parseInt(s.rivals,10)||3)),i=s.format==="classic"?"classic":"party",n,e,a=document.querySelector("#popup");function o(){n.querySelector("#bladeName").textContent=m[d].name,w(n.querySelector("#loadout canvas"),d,"#aa3121")}function l(t){a.innerHTML=`<div class="row"><h2>選擇兵器</h2><button class="close" data-do="close" aria-label="關閉">×</button></div>
   ${S(t)}
   <button class="primary" id="equip">帶上${m[t].name}</button>`,q(a),a.querySelectorAll("[data-gear]").forEach(p=>p.onclick=()=>l(p.dataset.gear)),a.querySelector("#equip").onclick=()=>{d=s.blade=t,o(),a.close()},a.open||a.showModal()}function c(){n.querySelectorAll("[data-format]").forEach(t=>t.setAttribute("aria-pressed",t.dataset.format===i)),n.querySelector("#matchInfo").textContent=i==="party"?"搶鏢　◆　傳雷　◆　守擂　／　各 30 秒":"90 秒內擊倒最多對手，落崖也會扣血",n.querySelector("#rivalCount").textContent=r+" 名",n.querySelector("[data-do=fewer]").disabled=r===1,n.querySelector("[data-do=more]").disabled=r===7}u.lobby=t=>{n=t.ui,e=t.icon,n.innerHTML=`<div class="phoneHome">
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
   </div>`,o(),c()},u.handle=(t,p)=>{switch(t){case"play":u.play({weapon:d,mode:i,bots:r});break;case"format":i=s.format=p.dataset.format,c();break;case"fewer":case"more":r+=t==="more"?1:-1,s.rivals=r,c();break;case"pick":l(d);break;case"how":a.innerHTML=`<div class="row"><h2>手機怎麼玩</h2><button class="close" data-do="close" aria-label="關閉">×</button></div>
      <h3>左手移動，右手出招</h3>
      <p>橫拿手機，在畫面左右兩半同時操作。左手左右拖移、上滑跳、下拉蹲、快速橫甩閃避。</p>
      <p>右手輕點快招，拖曳放開長招。按住最多格擋 0.8 秒，接招前瞬間舉劍可完美格擋。每人五滴血，歸零後兩秒復活。</p>
      <h3>派對三回合</h3>
      <p>搶鏢　拿到金鏢後，撐越久分數越高。</p><p>傳雷　打中別人傳出雷，別讓它在手上爆炸。</p><p>守擂　站在移動的金圈裡得分。</p>
      <p>每局得分前三名可獲星，三局累計星數最高者勝。</p>
      <h3>和朋友玩</h3>
      <p>電腦開啟同一個網址，手機掃大螢幕的 QR Code 或選「當手把」輸入房號。也可以「用手機開房」，按「＋本機」讓房主也能出招。朋友共看房主的戰場，建議連上相同 Wi-Fi。</p>`,a.showModal();break;default:return!1}return!0}}function I(u){let s,d,r,i=0;u.addControls=({ui:e,send:a,state:o})=>{if(s||=C(a),s.touches.size&&s.reset(),d=r=null,!["count","play"].includes(o.phase)||o.party?.intermission)return;let l=o.seats.find(t=>t.kb);if(i=l?o.groups.findIndex(t=>t.includes(l.id)):-1,i<0)return;let c=o.groups[i];e.style.setProperty("--team",g[i]),e.insertAdjacentHTML("beforeend",`<div class="battleTouch">
   <div class="touchArea" data-zone="legs"><div class="gesture"><strong>移動</strong><span>拖移 · 上滑跳 · 快甩閃避</span><i></i></div></div>
   <div class="touchArea" data-zone="arms"><div class="gesture"><strong>出招</strong><span>點按快招 · 按住擋 · 滑動長招</span><i></i></div></div>
  </div><div class="rotateTip">橫拿手機可放大戰場</div>`),c[0]!==l.id&&e.querySelector("[data-zone=legs]").remove(),c.at(-1)!==l.id&&e.querySelector("[data-zone=arms]").remove(),e.querySelectorAll(".stat")[i]?.classList.add("mine"),d=e.querySelector("[data-zone=legs] .gesture"),r=e.querySelector("[data-zone=arms] .gesture"),s.bind(e),u.updateControls(o)};function n(e,a,o,l){let c=e.firstElementChild;c.textContent!==a&&(c.textContent=a),e.classList.toggle("lit",!!l),e.lastElementChild.style.transform="scaleX("+Math.max(0,Math.min(1,o))+")"}u.updateControls=e=>{if(!r&&!d)return;let a=e.fs[i],o=y(a),l=a.guardSpent&&[...s.touches.values()].some(t=>t.side==="arms"),c=a.follow?a.queued?"追刀！":"輕點追刀":l?"鬆手再擋":a.riposte?"反擊":a.guard?"格擋":a.cd?"收招":"出招";d&&n(d,o?"快甩閃開":"移動",1-a.cool/b,o),r&&n(r,c,a.follow?a.follow/v:l||a.cd?0:1-a.guard/f,a.follow||a.riposte)}}export{x as pocketUI,I as touchControls};
