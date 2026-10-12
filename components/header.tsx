"use client";
import {useState,useEffect,useRef} from "react";
import Link from "next/link";
import {ArrowUpRight, Menu, Phone, X} from "lucide-react";
import {Logo} from "@/components/logo";
import {primaryNav,siteConfig} from "@/lib/site";
export function Header(){
 const [open,setOpen]=useState(false); const menu=useRef<HTMLDivElement>(null);const trigger=useRef<HTMLButtonElement>(null);
 useEffect(()=>{ if(!open)return; const prev=document.activeElement as HTMLElement|null;menu.current?.querySelector<HTMLAnchorElement>("a")?.focus();const escape=(e:KeyboardEvent)=>{if(e.key==="Escape"){setOpen(false);trigger.current?.focus();} if(e.key==="Tab"&&menu.current){const els=[...menu.current.querySelectorAll<HTMLElement>("a,button")];if(!els.length)return;const first=els[0],last=els[els.length-1];if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}}};document.addEventListener("keydown",escape);return()=>{document.removeEventListener("keydown",escape);prev?.focus()};},[open]);
 return <>
 <div className="announcement"><span className="status-dot"/> Roofing for coastal Southwest Florida <span className="announcement-divider">/</span> A Kancor Companies destination</div>
 <header className="site-header"><div className="container-shell header-inner"><Logo/>
 <nav className="desktop-nav" aria-label="Primary navigation">{primaryNav.map(x=><Link key={x.href} href={x.href}>{x.label}</Link>)}</nav>
 <a href={`tel:${siteConfig.phoneHref}`} className="header-call"><Phone size={17}/> <span>{siteConfig.phoneDisplay}</span> <ArrowUpRight size={15}/></a>
 <button ref={trigger} className="mobile-menu-toggle" aria-label={open?"Close navigation":"Open navigation"} aria-controls="mobile-nav" aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button></div>
 {open&&<div className="mobile-nav" id="mobile-nav" ref={menu}><nav aria-label="Mobile navigation">{primaryNav.map(x=><Link onClick={()=>setOpen(false)} key={x.href} href={x.href}>{x.label}<ArrowUpRight size={16}/></Link>)}<a className="btn-primary" href={`tel:${siteConfig.phoneHref}`}><Phone size={18}/> Call {siteConfig.phoneDisplay}</a></nav></div>}
 </header></>;
}
