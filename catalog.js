(()=>{
"use strict";
const root=document.querySelector("#cartas");
if(!root)return;
const data=window.VORIAN_CATALOG;
const grid=root.querySelector("#vc-grid"),status=root.querySelector("#vc-status"),filters=root.querySelector("#vc-filters");
if(!data||!Array.isArray(data.cards)){status.textContent="Catálogo temporariamente indisponível. Entre em contato.";return;}
const money=new Intl.NumberFormat("pt-BR",{style:"currency",currency:"BRL"});
const br=n=>money.format(n);
const phone=String((window.SITE_CONFIG||{}).WHATSAPP||"").replace(/\D/g,"");
const $=id=>root.querySelector("#"+id);
const logos=(window.SITE_CONFIG||{}).ADMINISTRATOR_LOGOS||{};
const cards=data.cards.filter(c=>c&&/^[A-Z0-9-]+$/i.test(c.code)&&["Imóvel","Veículo"].includes(c.segment)&&[c.credit,c.entry,c.payment,c.term,c.balance].every(n=>Number.isFinite(n)&&n>=0));
const size=9;let page=0,mode="3d";
function el(tag,cls,txt){const n=document.createElement(tag);if(cls)n.className=cls;if(txt!==undefined)n.textContent=txt;return n;}
function metrics(entries){const dl=el("dl","vc-metrics");entries.forEach(([label,value])=>{const row=el("div");row.append(el("dt","",label),el("dd","",value));dl.append(row)});return dl;}
function link(c){return location.origin+location.pathname+"#carta-"+c.code;}
function detail(c){
 const a=el("article","vc-card");a.id="carta-"+c.code;
 const head=el("div","vc-card-head"),brand=el("div","vc-brand",c.administrator);
 if(typeof logos[c.administrator]==="string"&&/^\/(?!\/)[a-z0-9_./-]+$/i.test(logos[c.administrator])){const img=el("img");img.alt="";img.src=logos[c.administrator];img.addEventListener("error",()=>img.remove());brand.prepend(img);}
 head.append(brand,el("span","vc-segment",c.segment));a.append(head,el("p","vc-credit-label","Crédito anunciado"),el("h3","vc-credit",br(c.credit)));
 a.append(metrics([["Entrada",br(c.entry)],["Parcelamento",c.term+" × "+br(c.payment)],["Transferência",c.fee===null?"A consultar":br(c.fee)]]));
 const d=el("details");d.append(el("summary","","Ver saldo e condições"),metrics([["Saldo devedor",br(c.balance)],["Entrada + taxa conhecida",c.fee===null?"Taxa a consultar":br(c.entry+c.fee)],["Seguro informado",c.insurance===null?"A consultar":br(c.insurance)],["Código",c.code]]));
 d.append(el("p","","Valores do arquivo de 07/12/2026. Confirme taxas, seguros, possíveis reajustes, contemplação e aprovação da transferência com o fornecedor."));
 a.append(d);
 const actions=el("div","vc-card-actions"),interest=el("a","vc-interest","Tenho interesse");
 const msg="Olá! Tenho interesse na carta "+c.code+" da "+c.administrator+" ("+c.segment+"), com crédito anunciado de "+br(c.credit)+". Podem confirmar disponibilidade, condições e custos atuais?";
 interest.href=phone?"https://wa.me/"+phone+"?text="+encodeURIComponent(msg):"#contato";if(phone){interest.target="_blank";interest.rel="noopener noreferrer";}
 const share=el("button","vc-share","Compartilhar");share.type="button";share.setAttribute("aria-label","Compartilhar carta "+c.code);
 share.addEventListener("click",async()=>{try{if(navigator.share){await navigator.share({title:"Vorian — carta "+c.code,url:link(c)});return;}if(navigator.clipboard){await navigator.clipboard.writeText(link(c));share.textContent="Link copiado";return;}window.prompt("Copie o link da carta:",link(c));}catch(e){if(e.name!=="AbortError")window.prompt("Copie o link da carta:",link(c));}});
 actions.append(interest,share);a.append(actions,el("p","vc-reference","Ref. "+c.code+" • Disponibilidade a confirmar"));return a;
}
const admin=$("vc-admin");[...new Set(cards.map(c=>c.administrator))].sort((a,b)=>a.localeCompare(b,"pt-BR")).forEach(name=>{const opt=el("option","",name);opt.value=name;admin.append(opt)});
function number(id){const val=$(id).value.trim();return val===""?null:Number(val);}
function matching(){
 const segment=$("vc-segment").value,administrator=admin.value,min=number("vc-min"),max=number("vc-max"),entry=number("vc-entry"),payment=number("vc-payment");
 let out=cards.filter(c=>(!segment||c.segment===segment)&&(!administrator||c.administrator===administrator)&&(min===null||c.credit>=min)&&(max===null||c.credit<=max)&&(entry===null||c.entry<=entry)&&(payment===null||c.payment<=payment));
 const order=$("vc-sort").value;
 out.sort((a,b)=>order==="credit-asc"?a.credit-b.credit:order==="credit-desc"?b.credit-a.credit:order==="entry"?a.entry-b.entry:order==="payment"?a.payment-b.payment:a.rank-b.rank);
 return out;
}
function render(focusCode){
 const out=matching();const pages=Math.max(1,Math.ceil(out.length/size));if(focusCode){const i=out.findIndex(c=>c.code===focusCode);if(i>=0)page=Math.floor(i/size);}
 page=Math.max(0,Math.min(page,pages-1));grid.classList.toggle("vc-list",mode==="list");grid.replaceChildren();
 status.textContent=out.length+" de "+cards.length+" cartas na seleção";
 if(!out.length){grid.append(el("p","vc-empty","Nenhuma carta encontrada. Ajuste os filtros ou fale com a Vorian para consultar outras opções."));}
 else out.slice(page*size,(page+1)*size).forEach(c=>grid.append(detail(c)));
 $("vc-prev").disabled=page===0;$("vc-next").disabled=page>=pages-1;$("vc-page").textContent=(page+1)+" / "+pages;
 if(focusCode){const a=document.getElementById("carta-"+focusCode);if(a){a.querySelector("details").open=true;requestAnimationFrame(()=>a.scrollIntoView({block:"center"}));}}
}
filters.addEventListener("submit",e=>{e.preventDefault();if(!filters.reportValidity())return;page=0;render();});
filters.addEventListener("change",()=>{if(filters.checkValidity()){page=0;render();}});
$("vc-clear").addEventListener("click",()=>{filters.reset();page=0;render();});
$("vc-prev").addEventListener("click",()=>{page--;render();status.scrollIntoView({block:"nearest"});});$("vc-next").addEventListener("click",()=>{page++;render();status.scrollIntoView({block:"nearest"});});
root.querySelectorAll("[data-vc-mode]").forEach(b=>b.addEventListener("click",()=>{mode=b.dataset.vcMode;root.querySelectorAll("[data-vc-mode]").forEach(x=>x.setAttribute("aria-pressed",String(x===b)));render();}));
function hash(){const m=location.hash.match(/^#carta-([a-z0-9-]+)$/i);if(m&&cards.some(c=>c.code===m[1])){filters.reset();render(m[1]);return true;}return false;}
window.addEventListener("hashchange",hash);if(!hash())render();
})();
