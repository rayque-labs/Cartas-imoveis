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
const logos={"Caixa":"https://www.google.com/s2/favicons?domain=caixaconsorcio.com.br&sz=128","Caixa XS5":"https://www.google.com/s2/favicons?domain=caixaconsorcio.com.br&sz=128","Volkswagen":"https://www.google.com/s2/favicons?domain=cnvw.com.br&sz=128","Serello":"https://www.google.com/s2/favicons?domain=serelloconsorcios.com.br&sz=128","HS Consórcios":"https://static.wixstatic.com/media/9aa705_59bdb7ee4b564b568aa0ebdbc53c3229~mv2.jpg/v1/fit/w_2500%2Ch_1330%2Cal_c/9aa705_59bdb7ee4b564b568aa0ebdbc53c3229~mv2.jpg","União Catarinense":"https://www.google.com/s2/favicons?domain=uniaocat.com.br&sz=128","CNP Consórcio":"https://mdv.marketingblack.com.br/wp-content/uploads/2024/10/CNP-CONSORCIOS_MDV-CONSORCIOS.png","Sicoob Consórcios":"https://www.google.com/s2/favicons?domain=sicoob.com.br&sz=128","Sicoob":"https://www.google.com/s2/favicons?domain=sicoob.com.br&sz=128","Magalu":"https://images.metroimg.com/2023/03/21115250/Consorcio-Magalu-Metropoles.jpg","Gazin":"https://natalconsorcio.com.br/wp-content/uploads/2023/09/gazin-removebg-preview.png","Santander":"https://crm.comparadordeconsorcio.com.br/dist/img/empresas/d33dd1b4f644383.png","Sicredi":"https://www.google.com/s2/favicons?domain=sicredi.com.br&sz=128","Porto Seguro":"https://http2.mlstatic.com/D_824235-MLB105885384056_022026-C.jpg","Primo Rossi":"https://www.google.com/s2/favicons?domain=primorossi.com.br&sz=128","Itaú":"https://www.google.com/s2/favicons?domain=itau.com.br&sz=128","MyCon":"https://cdn.adtechpanda.com/3b86ac66-0f8e-4bd8-98d6-c28c2b530a57/","Bradesco":"https://plenaconsorcios.com.br/wp-content/uploads/2024/09/bradesco-consorcios-logo.png"};
const fallbackLogos={"Caixa":"https://www.google.com/s2/favicons?domain=caixaconsorcio.com.br&sz=128","Caixa XS5":"https://www.google.com/s2/favicons?domain=caixaconsorcio.com.br&sz=128","Volkswagen":"https://www.google.com/s2/favicons?domain=cnvw.com.br&sz=128","Serello":"https://www.google.com/s2/favicons?domain=serelloconsorcios.com.br&sz=128","HS Consórcios":"https://www.google.com/s2/favicons?domain=hsconsorcios.com.br&sz=128","União Catarinense":"https://www.google.com/s2/favicons?domain=uniaocat.com.br&sz=128","CNP Consórcio":"https://www.google.com/s2/favicons?domain=cnpconsorcio.embracon.com.br&sz=128","Sicoob Consórcios":"https://www.google.com/s2/favicons?domain=sicoob.com.br&sz=128","Sicoob":"https://www.google.com/s2/favicons?domain=sicoob.com.br&sz=128","Magalu":"https://www.google.com/s2/favicons?domain=consorciomagalu.com.br&sz=128","Gazin":"https://www.google.com/s2/favicons?domain=consorciogazin.com.br&sz=128","Santander":"https://www.google.com/s2/favicons?domain=santander.com.br&sz=128","Sicredi":"https://www.google.com/s2/favicons?domain=sicredi.com.br&sz=128","Porto Seguro":"https://www.google.com/s2/favicons?domain=portoseguro.com.br&sz=128","Primo Rossi":"https://www.google.com/s2/favicons?domain=primorossi.com.br&sz=128","Itaú":"https://www.google.com/s2/favicons?domain=itau.com.br&sz=128","MyCon":"https://www.google.com/s2/favicons?domain=mycon.com.br&sz=128","Bradesco":"https://www.google.com/s2/favicons?domain=bradesco.com.br&sz=128"};
const cards=data.cards.filter(c=>c&&/^[A-Z0-9-]+$/i.test(c.code)&&["Imóvel","Veículo"].includes(c.segment)&&[c.credit,c.entry,c.payment,c.term,c.balance].every(n=>Number.isFinite(n)&&n>=0));
const size=9;let page=0,mode="grid",slide=0,paintPending=false;
function el(tag,cls,txt){const n=document.createElement(tag);if(cls)n.className=cls;if(txt!==undefined)n.textContent=txt;return n;}
function metrics(entries){const dl=el("dl","vc-metrics");entries.forEach(([label,value])=>{const row=el("div");row.append(el("dt","",label),el("dd","",value));dl.append(row)});return dl;}
function link(c){return location.origin+location.pathname+"#carta-"+c.code;}
function detail(c){
 const a=el("article","vc-card");a.id="carta-"+c.code;
 const head=el("div","vc-card-head"),brand=el("div","vc-brand",c.administrator);
 if(logos[c.administrator]){const img=el("img","vc-admin-logo");img.alt="";img.width=72;img.height=44;img.loading="lazy";img.decoding="async";img.referrerPolicy="no-referrer";img.addEventListener("error",()=>{const next=fallbackLogos[c.administrator];if(next&&img.src!==next){img.src=next;}else img.remove();});img.src=logos[c.administrator];brand.prepend(img);}
 head.append(brand,el("span","vc-segment",c.segment));a.append(head,el("p","vc-credit-label","Crédito anunciado"),el("h3","vc-credit",br(c.credit)));
 a.append(metrics([["Entrada",br(c.entry)],["Parcelamento",c.term+" × "+br(c.payment)],["Transferência",c.fee===null?"A consultar":br(c.fee)]]));
 const d=el("details");d.append(el("summary","","Ver saldo e condições"),metrics([["Saldo devedor informado",br(c.balance)],["Entrada + taxa conhecida",c.fee===null?"A consultar":br(c.entry+c.fee)],["Custo nominal parcial",br(c.entry+c.balance+(c.fee??0))],["Seguro informado",c.insurance===null?"A consultar":br(c.insurance)],["Código",c.code]]));
 d.append(el("p","","Condições da seleção de 07/12/2026. O custo nominal parcial soma entrada, saldo informado e taxa conhecida; não inclui reajustes futuros nem despesas não informadas. Confirme taxas, seguros, contemplação e aprovação da transferência."));
 a.append(d);
 const actions=el("div","vc-card-actions"),interest=el("a","vc-interest","Tenho interesse");
 const msg="Olá, Priscila! Vi a carta "+c.code+" da "+c.administrator+" ("+c.segment+") no site da Vorian.\nCrédito anunciado: "+br(c.credit)+"\nEntrada anunciada: "+br(c.entry)+"\nParcelas informadas: "+c.term+" × "+br(c.payment)+"\nGostaria de confirmar a disponibilidade e as condições atuais.";
 interest.href=phone?"https://wa.me/"+phone+"?text="+encodeURIComponent(msg):"#contato";if(phone){interest.target="_blank";interest.rel="noopener noreferrer";}interest.addEventListener("click",()=>{if(Array.isArray(window.dataLayer))window.dataLayer.push({event:"vorian_card_interest",card_code:c.code,card_segment:c.segment,card_credit:c.credit});});
 const share=el("button","vc-share","Compartilhar");share.type="button";share.setAttribute("aria-label","Compartilhar carta "+c.code);
 share.addEventListener("click",async()=>{try{if(navigator.share){await navigator.share({title:"Vorian — carta "+c.code,url:link(c)});return;}if(navigator.clipboard){await navigator.clipboard.writeText(link(c));share.textContent="Link copiado";return;}window.prompt("Copie o link da carta:",link(c));}catch(e){if(e.name!=="AbortError")window.prompt("Copie o link da carta:",link(c));}});
 actions.append(interest,share);a.append(actions,el("p","vc-reference","Ref. "+c.code+" • Disponibilidade a confirmar"));return a;
}
const admin=$("vc-admin");[...new Set(cards.map(c=>c.administrator))].sort((a,b)=>a.localeCompare(b,"pt-BR")).forEach(name=>{const opt=el("option","",name);opt.value=name;admin.append(opt)});
function number(id){const val=$(id).value.trim();return val===""?null:Number(val);}
function matching(){
 const segment=$("vc-segment").value,administrator=admin.value,min=number("vc-min"),max=number("vc-max"),entry=number("vc-entry"),payment=number("vc-payment");const norm=v=>v.toLocaleLowerCase("pt-BR").normalize("NFD").replace(/[\u0300-\u036f]/g,"");const q=norm($("vc-query").value.trim()).split(/\s+/).filter(Boolean);
 let out=cards.filter(c=>q.every(word=>norm(c.administrator+" "+c.code+" "+c.segment).includes(word))&&(!segment||c.segment===segment)&&(!administrator||c.administrator===administrator)&&(min===null||c.credit>=min)&&(max===null||c.credit<=max)&&(entry===null||c.entry+(c.fee??0)<=entry)&&(payment===null||c.payment<=payment));
 const order=$("vc-sort").value;
 out.sort((a,b)=>order==="credit-asc"?a.credit-b.credit:order==="credit-desc"?b.credit-a.credit:order==="entry"?a.entry-b.entry:order==="payment"?a.payment-b.payment:a.rank-b.rank);
 return out;
}
const prevSlide=$("vc-slide-prev"),nextSlide=$("vc-slide-next"),slideTools=$("vc-slide-tools"),pagesEl=root.querySelector(".vc-pages");
const categoryButtons=[...root.querySelectorAll("[data-vc-category]")];
$("vc-count-all").textContent=cards.length+" cartas";
$("vc-count-property").textContent=cards.filter(c=>c.segment==="Imóvel").length+" cartas";
$("vc-count-vehicle").textContent=cards.filter(c=>c.segment==="Veículo").length+" cartas";
const reduced=()=>window.matchMedia("(prefers-reduced-motion: reduce)").matches;
function carouselCards(){return [...grid.querySelectorAll(".vc-card")];}
function updateSlide(){
 paintPending=false;if(mode!=="3d")return;
 const nodes=carouselCards(),center=grid.getBoundingClientRect().left+grid.clientWidth/2;
 let best=Infinity,active=0;
 nodes.forEach((n,i)=>{const r=n.getBoundingClientRect(),dist=Math.abs(r.left+r.width/2-center);if(dist<best){best=dist;active=i;}});
 slide=active;nodes.forEach((n,i)=>{n.classList.toggle("vc-active",i===active);n.classList.toggle("vc-left",i<active);n.classList.toggle("vc-right",i>active);});
 prevSlide.disabled=!nodes.length||active===0;nextSlide.disabled=!nodes.length||active===nodes.length-1;
 $("vc-slide-position").textContent=nodes.length?(active+1)+" / "+nodes.length:"0 / 0";
}
function goSlide(index,instant=false){
 const nodes=carouselCards();if(!nodes.length)return;
 const n=nodes[Math.max(0,Math.min(index,nodes.length-1))];
 const x=n.offsetLeft-(grid.clientWidth-n.offsetWidth)/2;
 grid.scrollTo({left:Math.max(0,x),behavior:instant||reduced()?"instant":"smooth"});
 if(instant)requestAnimationFrame(updateSlide);
}
function render(focusCode){
 const out=matching(),pages=Math.max(1,Math.ceil(out.length/size)),isCarousel=mode==="3d";
 if(focusCode){const i=out.findIndex(c=>c.code===focusCode);if(i>=0){page=Math.floor(i/size);slide=i;}}
 page=Math.max(0,Math.min(page,pages-1));
 const fragment=document.createDocumentFragment();
 categoryButtons.forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.vcCategory===$("vc-segment").value)));
 status.textContent=out.length+" de "+cards.length+" cartas na seleção"+(number("vc-entry")!==null?" • Taxas não informadas ainda precisam ser verificadas":"");
 if(!out.length){fragment.append(el("p","vc-empty","Nenhuma carta encontrada. Ajuste os filtros ou fale com a Vorian para consultar outras opções."));}
 else (isCarousel?out:out.slice(page*size,(page+1)*size)).forEach(c=>fragment.append(detail(c)));
 grid.classList.toggle("vc-list",mode==="list");grid.classList.toggle("vc-carousel",isCarousel);grid.replaceChildren(fragment);
 slideTools.hidden=!isCarousel;pagesEl.hidden=isCarousel;
 $("vc-prev").disabled=page===0;$("vc-next").disabled=page>=pages-1;$("vc-page").textContent=(page+1)+" / "+pages;
 if(isCarousel){slide=focusCode?out.findIndex(c=>c.code===focusCode):0;goSlide(slide,true);requestAnimationFrame(updateSlide);}
 if(focusCode){const a=document.getElementById("carta-"+focusCode);if(a){a.querySelector("details").open=true;requestAnimationFrame(()=>{if(isCarousel)goSlide(slide,true);a.scrollIntoView({block:"center",inline:"center",behavior:"instant"});});}}
}
function refresh(){if(!filters.reportValidity())return;const min=number("vc-min"),max=number("vc-max");if(min!==null&&max!==null&&min>max){$("vc-max").setCustomValidity("O crédito máximo deve ser maior ou igual ao mínimo.");filters.reportValidity();return;}page=0;render();}
filters.addEventListener("input",e=>{if(e.target.id==="vc-min"||e.target.id==="vc-max")$("vc-max").setCustomValidity("");if(e.target.id==="vc-query")refresh();});
filters.addEventListener("submit",e=>{e.preventDefault();refresh();});
filters.addEventListener("change",refresh);
$("vc-clear").addEventListener("click",()=>{filters.reset();$("vc-max").setCustomValidity("");page=0;render();});
categoryButtons.forEach(b=>b.addEventListener("click",()=>{$("vc-segment").value=b.dataset.vcCategory;refresh();}));
$("vc-prev").addEventListener("click",()=>{page--;render();status.scrollIntoView({block:"nearest"});});$("vc-next").addEventListener("click",()=>{page++;render();status.scrollIntoView({block:"nearest"});});
prevSlide.addEventListener("click",()=>goSlide(slide-1));nextSlide.addEventListener("click",()=>goSlide(slide+1));
grid.addEventListener("scroll",()=>{if(!paintPending){paintPending=true;requestAnimationFrame(updateSlide);}},{passive:true});
window.addEventListener("resize",()=>{if(mode==="3d")goSlide(slide,true);},{passive:true});
grid.addEventListener("keydown",e=>{if(e.target!==grid||mode!=="3d")return;if(e.key==="ArrowLeft"||e.key==="ArrowRight"){e.preventDefault();goSlide(slide+(e.key==="ArrowRight"?1:-1));}});
root.querySelectorAll("[data-vc-mode]").forEach(b=>b.addEventListener("click",()=>{mode=b.dataset.vcMode;root.querySelectorAll("[data-vc-mode]").forEach(x=>x.setAttribute("aria-pressed",String(x===b)));page=0;render();}));
function hash(){const m=location.hash.match(/^#carta-([a-z0-9-]+)$/i);if(!m)return false;const c=cards.find(c=>c.code.toLowerCase()===m[1].toLowerCase());if(c){filters.reset();$("vc-max").setCustomValidity("");render(c.code);return true;}render();status.textContent="Carta não encontrada na seleção atual. Consulte nossa equipe para outras opções.";root.scrollIntoView({block:"start"});return true;}
window.addEventListener("hashchange",hash);if(!hash())render();
 root.querySelector(".vc-categories").hidden=false;root.querySelector(".vc-switch").hidden=false;$("vc-filter-panel").hidden=false;
})();
