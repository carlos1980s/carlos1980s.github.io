import{i as e,t}from"./course-B9duAqWK.js";function n(e){try{let n=JSON.parse(localStorage.getItem(`ludumina.biology.`+e)??`null`);if(n?.done)return`Revisit`;let r=t[e].parts.findIndex(e=>e.id===n?.section);if(r>0)return`Resume part `+(r+1)}catch{}return`Start`}function r(){let r=document.getElementById(`lab`);r.innerHTML=`
    <nav><i></i><span>Keen Mind</span></nav>
    <header><small>Biology · 3D lectures</small><h1>Inside the human body</h1>
    <p>Trace a breath into the blood, follow the heart’s two loops and bring light into focus.</p></header>
    <div class="chapters">${e.map((e,r)=>{let i=t[e];return`<a href="./${e}.html" style="--tone:${i.colour}">
        <img alt="" width="350" height="350" src="./biology/${e}.webp">
        <div><small>0${r+1} · ${i.name}</small>
        <h2>${i.heading}</h2>
        <span>${i.parts.length} parts</span><strong>${n(e)} →</strong></div>
      </a>`}).join(``)}</div>
    <a class="rev" href="./practice.html">Practise biology <span>300 questions · 16 courses →</span></a><footer>English · Progress saved on this device</footer>`}r(),window.addEventListener(`pageshow`,e=>{e.persisted&&r()});