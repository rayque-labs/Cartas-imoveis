import React,{useEffect,useRef,useState} from 'react';
import {ArrowUpRight,Award,Crown,X,Pause,Play} from 'lucide-react';
import logo from './vorian-logo.webp';
const videoUrl='https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260606_154941_df1a96e1-a06f-450c-bd02-d863414cc1a0.mp4';
const poster='https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1800&q=85';
const links=[['Possibilidades','#solucoes'],['Como funciona','#metodo'],['Sobre','#sobre'],['Dúvidas','#duvidas']];
export default function App(){
 const [menuOpen,setMenuOpen]=useState(false);
 const [playing,setPlaying]=useState(false);
 const [videoFailed,setVideoFailed]=useState(false);
 const video=useRef<HTMLVideoElement>(null);
 const opener=useRef<HTMLButtonElement>(null);
 const closer=useRef<HTMLButtonElement>(null);
 const menu=useRef<HTMLDivElement>(null);
 const cfg=(window as Window & {SITE_CONFIG?:{WHATSAPP?:string}}).SITE_CONFIG;
 const phone=String(cfg?.WHATSAPP||'').replace(/\D/g,'');
 const contact=phone?'https://wa.me/'+phone+'?text='+encodeURIComponent('Olá! Gostaria de saber mais sobre cartas de crédito imobiliário da Vorian.'):'#contato';
 useEffect(()=>{
   const mq=window.matchMedia('(prefers-reduced-motion: reduce)');
   if(mq.matches)video.current?.pause();
   const change=()=>{if(mq.matches)video.current?.pause();};
   mq.addEventListener('change',change);
   return()=>mq.removeEventListener('change',change);
 },[]);
 useEffect(()=>{
   if(!menuOpen)return;
   const previous=document.body.style.overflow;
   document.body.style.overflow='hidden';
   closer.current?.focus();
   const key=(e:KeyboardEvent)=>{
     if(e.key==='Escape'){setMenuOpen(false);opener.current?.focus();}
     if(e.key==='Tab'){
       const nodes=Array.from(menu.current?.querySelectorAll<HTMLElement>('a[href],button:not([disabled])')||[]);
       if(!nodes.length)return;
       if(e.shiftKey&&document.activeElement===nodes[0]){e.preventDefault();nodes.at(-1)?.focus();}
       else if(!e.shiftKey&&document.activeElement===nodes.at(-1)){e.preventDefault();nodes[0].focus();}
     }
   };
   const resize=()=>{if(window.innerWidth>=768)setMenuOpen(false);};
   window.addEventListener('keydown',key);window.addEventListener('resize',resize);
   return()=>{document.body.style.overflow=previous;window.removeEventListener('keydown',key);window.removeEventListener('resize',resize);};
 },[menuOpen]);
 const toggleVideo=()=>{if(!video.current)return;if(video.current.paused)video.current.play().catch(()=>setVideoFailed(true));else video.current.pause();};
 const brand=<><img src={logo} alt="" width="48" height="48"/><span className="font-podium">VORIAN</span></>;
 return <section className="vh-shell tw-relative tw-flex tw-min-h-[100svh] tw-flex-col tw-overflow-hidden tw-font-inter tw-text-white" aria-label="Vorian — cartas contempladas">
   <div className="vh-media" style={{backgroundImage:'url('+poster+')'}} aria-hidden="true">
     {!videoFailed&&<video ref={video} src={videoUrl} poster={poster} autoPlay muted loop playsInline preload="metadata" className="tw-absolute tw-inset-0 tw-h-full tw-w-full tw-object-cover" onPlay={()=>setPlaying(true)} onPause={()=>setPlaying(false)} onError={()=>{setVideoFailed(true);setPlaying(false);}}/>}
   </div><div className="vh-shade" aria-hidden="true"/>
   <header className="vh-navbar tw-relative tw-z-10 tw-flex tw-items-center tw-justify-between tw-gap-4 tw-px-6 sm:tw-px-10 lg:tw-px-16 tw-py-5 lg:tw-py-7">
     <a className="vh-brand" href="#inicio" aria-label="Vorian — início">{brand}</a>
     <nav className="tw-hidden md:tw-flex tw-items-center tw-gap-5 lg:tw-gap-8" aria-label="Navegação principal">{links.map(([label,href])=><a key={href} href={href} className="vh-navlink">{label}</a>)}</nav>
     <a className="vh-contact tw-hidden md:tw-inline-flex" href={contact} target={phone?'_blank':undefined} rel="noopener noreferrer">Fale conosco <ArrowUpRight size={16}/></a>
     <button ref={opener} className="vh-menu-toggle md:tw-hidden" onClick={()=>setMenuOpen(true)} aria-label="Abrir menu" aria-expanded={menuOpen} aria-controls="vh-menu"><span/><span/><span/></button>
   </header>
   <div className="vh-content tw-relative tw-z-[2] tw-flex tw-flex-1 tw-flex-col tw-justify-center tw-px-6 sm:tw-px-10 lg:tw-px-16">
     <div className="vh-tagline animate-fade-up"><Crown size={17} aria-hidden="true"/> Consórcios &amp; patrimônio</div>
     <h1 className="vh-title font-podium animate-fade-up-delay-1"><span>Seu imóvel.</span><span>Seu crédito.</span><span className="vh-gold">Seu futuro.</span></h1>
     <p className="vh-description animate-fade-up-delay-2">Encontre seu próximo caminho patrimonial com cartas de crédito imobiliário contempladas. <strong>Compare condições antes de decidir.</strong></p>
     <div className="vh-actions animate-fade-up-delay-3"><a href="#contato" className="vh-primary tw-group">Avaliar uma carta <ArrowUpRight size={18} className="tw-transition-transform group-hover:tw-translate-x-0.5 group-hover:-tw-translate-y-0.5"/></a><a href="#metodo" className="vh-secondary"><Award size={28} aria-hidden="true"/><span>Entenda<br/>como funciona</span></a></div>
     <div className="vh-stages animate-fade-up-delay-4" aria-label="Etapas do atendimento">{[['01','Informar'],['02','Comparar'],['03','Verificar']].map(([num,label])=><div key={num}><b>{num}</b><span>{label}</span></div>)}</div>
     <p className="vh-disclaimer">Intermediação independente. Sujeita à disponibilidade e aprovação da administradora.</p>
   </div>
   <div className="vh-bottom tw-relative tw-z-[2] tw-flex tw-items-center tw-justify-between tw-gap-4 tw-px-6 sm:tw-px-10 lg:tw-px-16"><a href="#solucoes">Explore as possibilidades ↓</a>{!videoFailed&&<button onClick={toggleVideo} aria-label={playing?'Pausar vídeo':'Reproduzir vídeo'}>{playing?<Pause size={17}/>:<Play size={17}/>}</button>}</div>
   <div id="vh-menu" ref={menu} role="dialog" aria-modal={menuOpen?true:undefined} aria-label="Menu de navegação" aria-hidden={!menuOpen} inert={!menuOpen} className={'vh-overlay md:tw-hidden '+(menuOpen?'is-open':'')}>
     <div className="tw-flex tw-items-center tw-justify-between tw-px-6 tw-py-5"><a className="vh-brand" href="#inicio" onClick={()=>setMenuOpen(false)}>{brand}</a><button ref={closer} onClick={()=>{setMenuOpen(false);opener.current?.focus();}} className="vh-close" aria-label="Fechar menu"><X size={30}/></button></div>
     <nav className="vh-overlay-links" aria-label="Navegação mobile">{links.map(([label,href],i)=><a className="font-podium" style={{transitionDelay:menuOpen?(i*80+100)+'ms':'0ms'}} key={href} href={href} onClick={()=>setMenuOpen(false)}>{label}</a>)}<a href={contact} target={phone?'_blank':undefined} rel="noopener noreferrer" className="vh-contact" style={{transitionDelay:menuOpen?'420ms':'0ms'}} onClick={()=>setMenuOpen(false)}>Fale conosco <ArrowUpRight size={18}/></a></nav>
   </div>
 </section>;
}
