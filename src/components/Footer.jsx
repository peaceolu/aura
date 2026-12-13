import {Link} from "react-router-dom";import {site} from "../data/config";import {links} from "./Navbar";
export default function Footer(){return<footer className="bg-espresso text-ivory mt-32 rounded-t-[2.5rem]"><div className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-3 gap-10">
<div><div className="font-serif text-4xl">{site.name}</div><p className="mt-3 text-taupe max-w-xs">Beauty, crafted with intention.</p></div>
<div className="label grid gap-3">{links.map(([p,t])=><Link key={p} to={p}>{t}</Link>)}</div>
<div className="text-sm text-taupe grid gap-2"><a href={site.instagram} target="_blank" rel="noreferrer">Instagram</a><a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noreferrer">WhatsApp</a><span>{site.phone}</span><span>{site.email}</span><span>{site.location}</span></div></div>
<p className="text-center text-xs text-warm pb-8">© {new Date().getFullYear()} {site.name} Hair Studio</p></footer>}
