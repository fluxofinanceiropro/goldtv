// Personagens da GoldTV em SVG: Wagner (caricatura) e o Gato. Caixa local 600x800, pés em y=712.
// pose: {bd,be: [ombro,cotovelo] graus (0 = braço para baixo; positivo abre para fora), md,me: 'aberta'|'aponta'|'joinha'|'punho'|'celular'|'acena',
//        boca:'sorri'|'aberta'|'o'|'fala', fala:0..1, pisca:bool, sob:0..1 (sobrancelha), inc: graus (inclina o corpo), olhar:-1..1}
(function(){
const L='#17110D', SW=5;
const PB={pele:'#E7B08A',peleS:'#C98E68',cab:'#2A2421',cabG:'#A9A39C',cabG2:'#D8D3CC',camisa:'#18181C',camisaL:'#2B2B32',calca:'#202026',tenis:'#FAFAF7',tenisS:'#D9D9D2',ouro:'#E6B54A',lente:'#F0A030',barbaG:'#BDB7AF',bigode:'#2E2622'};
function d2r(a){return a*Math.PI/180}
function mao(tipo,cor,lado){ // desenhada na ponta do antebraço, eixo +y para fora
  const s=lado; // 1 direita da tela, -1 esquerda
  const st=`stroke="${L}" stroke-width="${SW}" stroke-linejoin="round" stroke-linecap="round"`;
  if(tipo==='aponta') return `<g><rect x="-17" y="-4" width="34" height="34" rx="14" fill="${cor}" ${st}/><rect x="-6" y="22" width="13" height="40" rx="6.5" fill="${cor}" ${st}/><path d="M${-14*s} 8 q${-12*s} 6 ${-4*s} 18" fill="${cor}" ${st}/></g>`;
  if(tipo==='joinha') return `<g><rect x="-18" y="-2" width="36" height="32" rx="13" fill="${cor}" ${st}/><rect x="${s>0?8:-20}" y="-30" width="12" height="36" rx="6" fill="${cor}" ${st}/><path d="M-14 10h26M-14 19h26" stroke="${L}" stroke-width="3" opacity=".45"/></g>`;
  if(tipo==='punho') return `<g><rect x="-18" y="-2" width="36" height="34" rx="15" fill="${cor}" ${st}/><path d="M-12 12h24M-12 21h24" stroke="${L}" stroke-width="3" opacity=".4"/></g>`;
  if(tipo==='celular') return `<g><rect x="-20" y="4" width="40" height="66" rx="8" fill="#101014" ${st}/><rect x="-14" y="11" width="28" height="50" rx="4" fill="#F2C35B"/><path d="M-8 26h16M-8 34h12M-8 42h16" stroke="#7A5310" stroke-width="3"/><rect x="-19" y="-4" width="38" height="30" rx="13" fill="${cor}" ${st}/></g>`;
  // aberta / acena
  return `<g><path d="M-19 0 q-3 30 4 44 q9 12 21 6 q12 -6 13 -24 q2 -18 -1 -28 z" fill="${cor}" ${st}/><path d="M${-18*s} 10 q${-16*s} 0 ${-14*s} 14 q2 8 ${10*s} 6" fill="${cor}" ${st}/><path d="M-6 38v-12M3 40v-14M12 36v-12" stroke="${L}" stroke-width="3" opacity=".35" stroke-linecap="round"/></g>`;
}
function braco(px,py,a1,a2,manga,pele,maoTipo,lado,relogio,longa){
  const r1=-lado*a1, r2=-lado*a2;
  const st=`stroke="${L}" stroke-width="${SW}" stroke-linejoin="round"`;
  return `<g transform="translate(${px} ${py}) rotate(${r1})">
   <g transform="translate(0 90) rotate(${r2})">
     <rect x="-19" y="-14" width="38" height="98" rx="18" fill="${longa?manga:pele}" ${st}/>
     ${relogio?`<rect x="-23" y="54" width="46" height="22" rx="6" fill="#0E0E12" stroke="${L}" stroke-width="3"/><rect x="-15" y="50" width="30" height="30" rx="9" fill="#26262C" stroke="#0A0A0C" stroke-width="3"/><rect x="-10" y="55" width="20" height="20" rx="5" fill="#F0A030" opacity=".9"/>`:''}
     <g transform="translate(0 82) scale(1.32)">${mao(maoTipo,pele,-lado)}</g>
   </g>
   <rect x="-21" y="-6" width="42" height="112" rx="21" fill="${longa?manga:pele}" ${st}/>
   <path d="M-28 -14 q0 -22 28 -24 q28 2 28 24 l2 54 q-30 9 -60 0z" fill="${manga}" ${st}/>
   </g>`;
}
function bocaW(tipo,fala){
  const st=`stroke="${L}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"`;
  if(tipo==='o') return `<ellipse cx="300" cy="322" rx="15" ry="19" fill="#5A1F1A" ${st}/>`;
  if(tipo==='aberta'||tipo==='fala'){const h=tipo==='aberta'?26:6+20*fala;
    return `<path d="M268 312 q32 ${8} 64 0 q-6 ${h} -32 ${h} q-26 0 -32 -${h}z" fill="#5A1F1A" ${st}/><path d="M275 314 q25 6 50 0 v6 q-25 5 -50 0z" fill="#fff"/>`;}
  return `<path d="M270 314 q30 20 60 0" fill="none" ${st}/>`;
}
window.wagner=function(o={}){
  const E=Object.assign({gris:.7,oc:'red',cab:1.08,manga:'curta',riso:false},window.ESTILO_WAGNER||{},o.estilo||{});
  const mix=(a,b,k)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.substr(i,2),16)*(1-k)+parseInt(b.substr(i,2),16)*k).toString(16).padStart(2,'0')).join('');
  const P=Object.assign({},PB,{cab:mix('#2A2421','#4B4744',E.gris),cabG:mix('#A9A39C','#E4E1DC',E.gris),cabG2:mix('#D8D3CC','#FFFFFF',E.gris),sobr:'#2A2421',barbaG:mix('#9E9890','#D2CEC8',E.gris)});
  const bd=o.bd||[8,8], be=o.be||[8,8];
  const pisca=o.pisca, sob=o.sob||0, ol=(o.olhar||0)*5;
  const st=`stroke="${L}" stroke-width="${SW}" stroke-linejoin="round" stroke-linecap="round"`;
  const pernas=`<path d="M238 520 l-6 170 h52 l12 -150 l10 150 h52 l-8 -170z" fill="${P.calca}" ${st}/>
   <path d="M224 684 q-2 -14 16 -16 h44 q8 2 8 14 v14 q0 10 -12 10 h-64 q-14 0 -14 -10 q0 -10 22 -12z" fill="${P.tenis}" ${st}/>
   <path d="M376 684 q2 -14 -16 -16 h-44 q-8 2 -8 14 v14 q0 10 12 10 h64 q14 0 14 -10 q0 -10 -22 -12z" fill="${P.tenis}" ${st}/>
   <path d="M200 700 h90 M310 700 h90" stroke="${P.tenisS}" stroke-width="4"/>`;
  const tronco=`<path d="M300 366 q-70 0 -92 30 q-10 14 -8 40 l8 100 q4 14 22 14 h140 q18 0 22 -14 l8 -100 q2 -26 -8 -40 q-22 -30 -92 -30z" fill="${P.camisa}" ${st}/>
   <path d="M258 372 q42 34 84 0" fill="none" stroke="${P.camisaL}" stroke-width="8"/>
   <path d="M266 372 q34 56 68 0" fill="none" stroke="${P.ouro}" stroke-width="3"/>
   <path d="M236 430 q-8 50 4 100" fill="none" stroke="${P.camisaL}" stroke-width="6" opacity=".7"/>`;
  const pescoco=`<path d="M274 330 v46 q26 14 52 0 v-46z" fill="${P.peleS}" ${st}/>`;
  const cabelo=`<path d="M170 236 q-30 -40 -22 -92 q-14 -20 4 -44 q4 -30 34 -42 q14 -30 50 -32 q24 -22 62 -14 q34 -14 64 6 q36 0 52 30 q34 12 36 46 q22 26 6 56 q14 40 -16 86 q6 -50 -14 -78 q-16 10 -34 0 q-2 -26 -20 -36 q-20 22 -54 14 q-14 -2 -24 -14 q-26 22 -62 14 q-20 -4 -32 -20 q-30 18 -28 66 q-4 26 -2 50z" fill="${P.cab}" ${st}/>
   <path d="M196 120 q24 -34 58 -30 q22 -28 58 -18 M262 96 q28 -16 54 0 q30 -6 44 18 M340 86 q34 4 46 36 q20 8 24 32 M178 176 q-6 -30 14 -52 q16 -6 24 10" fill="none" stroke="${P.cabG}" stroke-width="7" stroke-linecap="round"/>
   <path d="M216 74 q28 -14 52 -6 M300 64 q30 -10 56 8 M372 92 q22 6 30 28 M210 150 q20 -18 46 -10 q18 -22 48 -12" fill="none" stroke="${P.cabG2}" stroke-width="4" stroke-linecap="round"/>
   <path d="M176 226 q-14 -30 -6 -56 M424 226 q14 -30 4 -58" fill="none" stroke="${P.cabG2}" stroke-width="6" stroke-linecap="round" opacity=".9"/>`;
  const mechas=`<g opacity="${E.gris}"><path d="M206 110 q30 -30 70 -24 M290 80 q40 -8 70 20 M360 110 q26 14 34 44 M186 170 q4 -26 26 -40 M236 140 q30 -20 64 -10 M320 132 q30 -10 56 10" fill="none" stroke="${P.cabG2}" stroke-width="6" stroke-linecap="round"/></g>`;
  const orelhas=`<ellipse cx="180" cy="244" rx="20" ry="30" fill="${P.pele}" ${st}/><ellipse cx="420" cy="244" rx="20" ry="30" fill="${P.pele}" ${st}/>`;
  const rosto=`<path d="M188 170 q-6 90 12 140 q22 52 100 58 q78 -6 100 -58 q18 -50 12 -140 q-50 -30 -112 -30 q-62 0 -112 30z" fill="${P.pele}" ${st}/>
   <path d="M258 304 q-8 20 4 34 q14 30 38 32 q24 -2 38 -32 q12 -14 4 -34 q-6 22 -14 30 q-12 -8 -28 -6 q-16 -2 -28 6 q-8 -8 -14 -30z" fill="${P.barbaG}" stroke="${L}" stroke-width="3"/>
   <path d="M292 328 q8 12 16 0 l-8 14z" fill="${P.bigode}"/>`;
  const olhos=pisca?`<path d="M232 236 q18 8 36 0 M332 236 q18 8 36 0" stroke="${L}" stroke-width="5" fill="none" stroke-linecap="round"/>`
   :`<ellipse cx="${250+ol}" cy="236" rx="11" ry="12" fill="#3C3A1E"/><ellipse cx="${350+ol}" cy="236" rx="11" ry="12" fill="#3C3A1E"/><circle cx="${254+ol}" cy="232" r="4" fill="#fff"/><circle cx="${354+ol}" cy="232" r="4" fill="#fff"/>`;
  const sy=-sob*12;
  const sobr=`<path d="M206 ${192+sy} q40 -22 80 -4 l-2 12 q-38 -12 -76 4z" fill="${P.sobr}" ${st} stroke-width="3"/><path d="M394 ${192+sy} q-40 -22 -80 -4 l2 12 q38 -12 76 4z" fill="${P.sobr}" ${st} stroke-width="3"/>`;
  const oculos=`<g><rect x="206" y="204" width="88" height="62" rx="${E.oc==='red'?31:15}" fill="${P.lente}" fill-opacity=".62" stroke="#0C0C0E" stroke-width="10"/>
   <rect x="306" y="204" width="88" height="62" rx="${E.oc==='red'?31:15}" fill="${P.lente}" fill-opacity=".62" stroke="#0C0C0E" stroke-width="10"/>
   <path d="M294 220 q6 -7 12 0" stroke="#0C0C0E" stroke-width="8" fill="none"/><path d="M262 202 h76" stroke="#0C0C0E" stroke-width="7"/>
   <path d="M196 214 l-18 4 M404 214 l18 4" stroke="#C9CDD2" stroke-width="7" stroke-linecap="round"/>
   <path d="M214 212 l18 -6 M318 212 l18 -6" stroke="#fff" stroke-width="5" opacity=".55" stroke-linecap="round"/></g>`;
  const nariz=`<path d="M300 246 q-6 30 -16 40 q10 8 26 2" fill="none" stroke="${P.peleS}" stroke-width="5" stroke-linecap="round"/>`;
  const bigode=`<path d="M252 306 q20 -18 48 -10 q28 -8 48 10 q-10 6 -20 2 q-14 -6 -28 -2 q-14 -4 -28 2 q-10 4 -20 -2z" fill="${P.bigode}" ${st} stroke-width="3"/>`;
  const cabeca=`<ellipse cx="300" cy="176" rx="132" ry="104" fill="${P.cab}"/>${orelhas}${rosto}${olhos}${oculos}${sobr}${nariz}${bocaW(o.boca||(E.riso?'aberta':'sorri'),o.fala||0)}${bigode}${cabelo}${mechas}`;
  const inc=o.inc||0, ci=o.incCab||0;
  const bD=braco(214,404,bd[0],bd[1],P.camisa,P.pele,o.md||'aberta',-1,false,E.manga==='longa');
  const bE=braco(386,404,be[0],be[1],P.camisa,P.pele,o.me||'aberta',1,true,E.manga==='longa');
  const fD=o.bracosFrente||bd[0]>100||bd[1]>100, fE=o.bracosFrente||be[0]>100||be[1]>100;
  return `<g transform="rotate(${inc} 300 700)">${pernas}${fD?'':bD}${fE?'':bE}${tronco}${pescoco}<g transform="rotate(${ci} 300 340) translate(300 350) scale(${E.cab}) translate(-300 -350)">${cabeca}</g>${fD?bD:''}${fE?bE:''}</g>`;
};
const G={pelo:'#FBFAF7',peloS:'#E3E0DA',rosa:'#F4A3B0',moletom:'#E9A632',moletomS:'#C98715',calca:'#1C1C22'};
window.gato=function(o={}){
  const bd=o.bd||[10,10], be=o.be||[10,10], pisca=o.pisca, ol=(o.olhar||0)*5;
  const st=`stroke="${L}" stroke-width="${SW}" stroke-linejoin="round" stroke-linecap="round"`;
  const cauda=`<path d="M392 600 q90 10 96 -70 q4 -40 -24 -60 q26 50 -6 86 q-22 22 -70 18z" fill="${G.pelo}" ${st}/>`;
  const pernas=`<path d="M232 540 l-2 150 h56 l14 -130 l14 130 h56 l-2 -150z" fill="${G.calca}" ${st}/>
   <ellipse cx="254" cy="696" rx="40" ry="20" fill="${G.pelo}" ${st}/><ellipse cx="346" cy="696" rx="40" ry="20" fill="${G.pelo}" ${st}/>
   <path d="M244 690v10M256 690v12M336 690v12M348 690v10" stroke="${L}" stroke-width="3" opacity=".4"/>`;
  const tronco=`<path d="M300 350 q-82 0 -100 40 q-12 26 -6 60 l10 100 q4 16 24 16 h144 q20 0 24 -16 l10 -100 q6 -34 -6 -60 q-18 -40 -100 -40z" fill="${G.moletom}" ${st}/>
   <path d="M244 480 q56 22 112 0 l-6 50 q-50 14 -100 0z" fill="${G.moletomS}" opacity=".6"/>
   <path d="M282 392 v56 M318 392 v56" stroke="#FFF2D0" stroke-width="5" stroke-linecap="round"/><circle cx="282" cy="452" r="6" fill="#FFF2D0"/><circle cx="318" cy="452" r="6" fill="#FFF2D0"/>
   <path d="M224 372 q76 -40 152 0 q-10 26 -76 30 q-66 -4 -76 -30z" fill="${G.moletomS}" ${st} stroke-width="4"/>`;
  const orelhas=`<path d="M176 168 l-14 -118 l96 62z" fill="${G.pelo}" ${st}/><path d="M184 146 l-8 -66 l52 36z" fill="${G.rosa}"/>
   <path d="M424 168 l14 -118 l-96 62z" fill="${G.pelo}" ${st}/><path d="M416 146 l8 -66 l-52 36z" fill="${G.rosa}"/>`;
  const cabeca=`<path d="M300 92 q-90 0 -128 56 q-30 40 -22 92 l-22 18 l26 6 l-12 22 l30 -2 q20 54 128 62 q108 -8 128 -62 l30 2 l-12 -22 l26 -6 l-22 -18 q8 -52 -22 -92 q-38 -56 -128 -56z" fill="${G.pelo}" ${st}/>
   <path d="M262 96 l14 -26 l10 24 l14 -30 l12 30 l12 -22 l8 26" fill="${G.pelo}" ${st} stroke-width="4"/>
   <ellipse cx="236" cy="300" rx="22" ry="12" fill="${G.rosa}" opacity=".45"/><ellipse cx="364" cy="300" rx="22" ry="12" fill="${G.rosa}" opacity=".45"/>`;
  const olhos=pisca?`<path d="M232 236 q18 10 36 0 M332 236 q18 10 36 0" stroke="${L}" stroke-width="5" fill="none" stroke-linecap="round"/>`
   :`<ellipse cx="${250+ol}" cy="236" rx="15" ry="18" fill="#2E6B4F"/><ellipse cx="${250+ol}" cy="238" rx="6" ry="13" fill="#0E1A14"/><ellipse cx="${350+ol}" cy="236" rx="15" ry="18" fill="#2E6B4F"/><ellipse cx="${350+ol}" cy="238" rx="6" ry="13" fill="#0E1A14"/><circle cx="${255+ol}" cy="229" r="5" fill="#fff"/><circle cx="${355+ol}" cy="229" r="5" fill="#fff"/>`;
  const oculos=`<g><rect x="200" y="204" width="96" height="66" rx="16" fill="#F0A030" fill-opacity=".6" stroke="#0C0C0E" stroke-width="10"/><rect x="304" y="204" width="96" height="66" rx="16" fill="#F0A030" fill-opacity=".6" stroke="#0C0C0E" stroke-width="10"/><path d="M296 222 q4 -6 8 0" stroke="#0C0C0E" stroke-width="8" fill="none"/><path d="M214 216 l18 -6 M318 216 l18 -6" stroke="#fff" stroke-width="5" opacity=".55" stroke-linecap="round"/></g>`;
  const f=o.fala||0, bt=o.boca||'sorri';
  const boca=(bt==='aberta'||bt==='fala'||bt==='o')?`<path d="M284 300 q16 ${bt==='aberta'?34:8+24*f} 32 0z" fill="#7A2530" ${st} stroke-width="4"/>`:'';
  const focinho=`<path d="M290 282 h20 l-10 12z" fill="${G.rosa}" ${st} stroke-width="3"/><path d="M300 294 v6 q-10 12 -22 4 M300 300 q10 12 22 4" fill="none" ${st} stroke-width="4"/>${boca}
   <path d="M232 290 l-62 -10 M232 302 l-60 8 M368 290 l62 -10 M368 302 l60 8" stroke="${L}" stroke-width="3" opacity=".7" stroke-linecap="round"/>`;
  const bD=braco(212,400,bd[0],bd[1],G.moletom,G.pelo,o.md||'aberta',-1,false);
  const bE=braco(388,400,be[0],be[1],G.moletom,G.pelo,o.me||'aberta',1,false);
  const inc=o.inc||0, ci=o.incCab||0;
  const fD=bd[0]>100||bd[1]>100, fE=be[0]>100||be[1]>100;
  return `<g transform="rotate(${inc} 300 700)">${cauda}${pernas}${fD?'':bD}${fE?'':bE}${tronco}<g transform="rotate(${ci} 300 340)">${orelhas}${cabeca}${olhos}${oculos}${focinho}</g>${fD?bD:''}${fE?bE:''}</g>`;
};
window.adesivo=function(id,conteudo,borda=9){ // borda branca de adesivo + sombra
  return `<defs><filter id="${id}" x="-20%" y="-20%" width="140%" height="140%"><feMorphology in="SourceAlpha" operator="dilate" radius="${borda}" result="d"/><feFlood flood-color="#fff"/><feComposite in2="d" operator="in" result="b"/><feGaussianBlur in="d" stdDeviation="8" result="s"/><feOffset in="s" dy="8" result="so"/><feFlood flood-color="#000" flood-opacity=".35"/><feComposite in2="so" operator="in" result="sh"/><feMerge><feMergeNode in="sh"/><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs><g filter="url(#${id})">${conteudo}</g>`;
};
})();

// ---------- Wagner 3D (boneco aprovado pelo dono em 2026-12-13) ----------
// Uma imagem por pose (geradas a partir do boneco do dono), cada uma cortada em corpo e cabeça.
// A pose sai do gesto da cena; a piscada troca só a cabeça; a cabeça balança como boneco de mola.
(function(){
 const PASTA=(window.PASTA_MASCOTE||'mascote/')+'poses/', EXT='.'+(window.EXT_MASCOTE||'png');
 // [x, y, largura, altura, pescoço] em unidades de cena (pés em y=712, óculos em x=300). Sai de cortar_poses.py
 const P={"bolso":[158.9,-28.5,285.9,741.0,276.6],"aponta":[53.3,-40.9,392.0,753.6,266.8],"joinha":[160.7,-51.2,282.4,763.8,255.5],"acena":[100.2,-58.9,344.6,771.6,249.2],"celular":[163.3,-51.8,279.2,764.5,269.8],"explica":[88.9,-51.8,422.0,764.5,269.8],"pensa":[163.3,-51.8,278.5,764.5,269.8],"controle":[162.6,-52.5,279.2,765.1,269.8],"punho":[124.8,-53.1,317.7,765.8,269.8]};
 const partes=['corpo','cabeca','cabeca-pisca'];
 const urls=[];for(const n in P)for(const pt of partes)urls.push(PASTA+n+'-'+pt+EXT);
 const pre=Promise.all(urls.map(u=>new Promise(ok=>{const i=new Image();i.onload=()=>i.decode?i.decode().then(ok,ok):ok();i.onerror=ok;i.src=u;})));
 // tudo carregado uma vez só, num SVG escondido; cada quadro só reaproveita (<use>)
 const poe=()=>{if(document.getElementById('w3d-bolso-corpo'))return;let d='';
  for(const n in P){const [x,y,w,h]=P[n];for(const pt of partes)d+=`<image id="w3d-${n}-${pt}" href="${PASTA+n+'-'+pt+EXT}" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="none"/>`;}
  document.body.insertAdjacentHTML('afterbegin',`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${d}</defs></svg>`);};
 const corpoPronto=document.body?Promise.resolve():new Promise(ok=>document.addEventListener('DOMContentLoaded',ok));
 window.carregaMascote=corpoPronto.then(()=>{poe();return pre;}).then(()=>new Promise(ok=>requestAnimationFrame(()=>requestAnimationFrame(ok))));
 const GESTO={aponta:'aponta',joinha:'joinha',acena:'acena',celular:'celular',punho:'punho',controle:'controle',pensa:'pensa'};
 window.wagnerVetor=window.wagner;
 window.wagner=function(o={}){
  if(window.WAGNER3D===false) return window.wagnerVetor(o);
  const t=window.__T!=null?window.__T:performance.now()/1000;
  const f=o.fase||0, S=Math.sin;
  const gesto=[o.md,o.me].find(g=>g&&GESTO[g])||'';
  const fala=o.boca==='fala'||o.boca==='aberta';
  const pose=o.pose||GESTO[gesto]||(fala?'explica':'bolso');
  // a pose aponta para a esquerda da tela (o boneco fica sempre à direita); o.espelha vira para o outro lado
  const espelha=!!o.espelha;
  const pesc=P[pose][4];
  // corpo: balanço de lado, pulinhos, inclinação para o gesto, e "achata e estica" como desenho animado
  let ginga=S(t*1.7+f)*2.5, pulo=0, inclina=0, cabExtra=0;
  if(fala){pulo+=Math.abs(S(t*6.5+f))*8;ginga+=S(t*3.2+f)*2;}
  if(pose==='aponta'){inclina=-3;cabExtra=-4;pulo+=Math.abs(S(t*5+f))*5;}
  if(pose==='acena'){ginga+=S(t*7)*4;pulo+=Math.abs(S(t*7))*8;}
  if(pose==='joinha'){pulo+=Math.abs(S(t*4.2+f))*20;inclina+=S(t*4.2+f)*3;}
  if(pose==='celular'){inclina+=2;cabExtra+=5;}
  if(pose==='punho'){pulo+=Math.abs(S(t*8+f))*18;}
  const vel=Math.cos(t*6.5+f)*(fala?1:0)+Math.cos(t*4.2+f)*(pose==='joinha'?1:0);
  const achata=Math.max(-.05,Math.min(.05,(pulo>1?vel*.025:0)+S(t*2.4+f)*.012));
  const corpoAng=ginga+inclina+(o.inc||0)*.7;
  // cabeça de mola: vai atrás do corpo, com atraso, e exagera (menos quando a mão está no queixo)
  const mola=pose==='pensa'?.3:1;
  let ang=(-corpoAng*.6+S(t*2.1+f-.7)*4+(o.incCab||0)*.8+cabExtra)*mola;
  if(fala) ang+=S(t*6.5+f-.9)*4*mola;
  if(gesto) ang+=S(t*9+f)*2.5*mola;
  const sobe=fala?Math.abs(S(t*6.5+f-.4))*5*mola:0;
  const cab=o.pisca?'cabeca-pisca':'cabeca';
  const virar=espelha?'translate(600 0) scale(-1 1)':'';
  return `<g transform="${virar}"><g transform="translate(0 ${(-pulo).toFixed(1)}) rotate(${corpoAng.toFixed(2)} 300 712) translate(300 712) scale(${(1-achata).toFixed(3)} ${(1+achata).toFixed(3)}) translate(-300 -712)">
   <use href="#w3d-${pose}-corpo"/>
   <g transform="translate(0 ${(-sobe).toFixed(1)}) rotate(${ang.toFixed(2)} 300 ${pesc})"><use href="#w3d-${pose}-${cab}"/></g>
  </g></g>`;
 };
})();
