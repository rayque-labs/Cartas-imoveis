(()=>{"use strict";
const $=id=>document.getElementById(id),money=new Intl.NumberFormat("pt-BR",{style:"currency",currency:"BRL"});
const c=$("sim-credit"),r=$("sim-range"),t=$("sim-term"),e=$("sim-entry"),b=$("sim-balance"),cta=$("sim-contact");
if(c&&r&&t&&e&&b&&cta){
const presets=[...document.querySelectorAll("[data-credit]")];
const reduced=window.matchMedia("(prefers-reduced-motion: reduce)");
function update(announce=false){
const valid=[c,t,e,b].every(n=>n.value!==""&&n.checkValidity());
$("sim-error").hidden=valid;
if(!valid){cta.href="#contato";return;}
const credit=Number(c.value),months=Number(t.value),entry=credit*Number(e.value)/100,balance=credit*Number(b.value)/100,total=entry+balance,payment=balance/months;
const values={"sim-out-credit":credit,"sim-out-entry":entry,"sim-out-payment":payment,"sim-out-balance":balance,"sim-out-total":total};
Object.entries(values).forEach(([id,v])=>{const el=$(id),next=money.format(v);if(el.textContent!==next){el.textContent=next;if(!reduced.matches&&id!=="sim-out-credit"){el.classList.remove("sim-updated");requestAnimationFrame(()=>el.classList.add("sim-updated"));}}});
$("sim-out-entry-pct").textContent=e.value+"% do crédito";$("sim-out-balance-pct").textContent=b.value+"% do crédito";$("sim-out-term").textContent=months+" parcelas";
$("sim-bar-entry").style.width=(total?100*entry/total:0)+"%";$("sim-bar-balance").style.width=(total?100*balance/total:0)+"%";
presets.forEach(p=>p.setAttribute("aria-pressed",String(Number(p.dataset.credit)===credit)));
const phone=String((window.SITE_CONFIG||{}).WHATSAPP||"").replace(/\D/g,"");
const msg="Olá! Fiz uma simulação ilustrativa no site da Vorian e gostaria de consultar cartas reais.\nCrédito: "+money.format(credit)+"\nEntrada hipotética: "+money.format(entry)+"\nSaldo hipotético: "+money.format(balance)+"\nPrazo: "+months+" parcelas\nParcela média: "+money.format(payment);
cta.href=phone?"https://wa.me/"+phone+"?text="+encodeURIComponent(msg):"#contato";cta.target=phone?"_blank":"_self";cta.rel="noopener noreferrer";
if(announce)$("sim-live").textContent="Entrada "+money.format(entry)+", parcela média "+money.format(payment)+", total "+money.format(total);
}
r.addEventListener("input",()=>{c.value=r.value;update();});r.addEventListener("change",()=>update(true));
c.addEventListener("input",()=>{if(c.checkValidity()&&c.value!=="")r.value=c.value;update();});[c,e,b,t].forEach(n=>{n.addEventListener("change",()=>update(true));if(n!==c)n.addEventListener("input",()=>update());});
presets.forEach(p=>p.addEventListener("click",()=>{c.value=p.dataset.credit;r.value=c.value;update(true);}));update();
}
const track=$("journey-track"),prev=$("journey-prev"),next=$("journey-next");
if(track&&prev&&next){const cards=[...track.querySelectorAll(".journey-card")],bar=document.querySelector(".journey-progress span");
const reduced=()=>window.matchMedia("(prefers-reduced-motion: reduce)").matches;
function state(){const max=Math.max(0,track.scrollWidth-track.clientWidth),x=Math.max(0,track.scrollLeft);prev.disabled=x<2;next.disabled=x>=max-2;const step=cards.length>1?cards[1].offsetLeft-cards[0].offsetLeft:track.clientWidth;const first=Math.min(cards.length-1,Math.round(x/Math.max(1,step)));$("journey-position").textContent=String(first+1).padStart(2,"0")+" / "+String(cards.length).padStart(2,"0");bar.style.transform="scaleX("+(max?Math.min(1,(x+track.clientWidth)/track.scrollWidth):1)+")";}
function move(dir){const step=cards.length>1?cards[1].offsetLeft-cards[0].offsetLeft:track.clientWidth;track.scrollBy({left:dir*step,behavior:reduced()?"auto":"smooth"});}
prev.addEventListener("click",()=>move(-1));next.addEventListener("click",()=>move(1));track.addEventListener("scroll",state,{passive:true});window.addEventListener("resize",state,{passive:true});track.addEventListener("keydown",ev=>{if(ev.target!==track)return;if(ev.key==="ArrowLeft"||ev.key==="ArrowRight"){ev.preventDefault();move(ev.key==="ArrowRight"?1:-1);}});state();}
})();