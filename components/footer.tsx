import Link from "next/link";
import { ArrowUpRight,Phone } from "lucide-react";
import { Logo } from "@/components/logo";
import {siteConfig} from "@/lib/site";
export function Footer(){return <footer className="site-footer">
<div className="container-shell footer-callout"><div><p className="eyebrow">THE NEXT STEP STARTS HERE</p><h2 className="display">LET’S TALK<br/><span>ABOUT YOUR ROOF.</span></h2><p>From a small repair to an entirely new roof, the first conversation starts with a call.</p></div><a className="footer-call-button" href={`tel:${siteConfig.phoneHref}`}><Phone/> Call {siteConfig.phoneDisplay}<ArrowUpRight/></a></div>
<div className="container-shell footer-columns"><div><Logo/><p>{siteConfig.description}</p><p className="footer-disclosure">{siteConfig.disclosure}</p></div><div><h3>EXPLORE</h3><Link href="/services">Roofing services</Link><Link href="/commercial">Commercial roofing</Link><Link href="/service-areas">Service areas</Link><Link href="/resources">Roofing resources</Link></div><div><h3>COMPANY</h3><Link href="/about">About Kancor</Link><Link href="/contact">Contact</Link><Link href="/privacy">Privacy policy</Link><Link href="/terms">Terms of use</Link><Link href="/accessibility">Accessibility</Link></div><div><h3>GET IN TOUCH</h3><a href={`tel:${siteConfig.phoneHref}`} className="footer-phone">{siteConfig.phoneDisplay}</a><a href="https://kancorcompanies.com" target="_blank" rel="noopener noreferrer">Kancor Companies <ArrowUpRight size={13}/></a><span>Cape Coral &amp; Southwest Florida inquiries</span></div></div>
<div className="container-shell footer-bottom"><span>© {new Date().getFullYear()} Cape Coral Roof · A Kancor Companies lead-generation website.</span><span>Built for Florida. Built to last.</span></div>
</footer>}
