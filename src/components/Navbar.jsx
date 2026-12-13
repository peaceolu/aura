import {useEffect,useState} from "react";import {Link,NavLink,useLocation} from "react-router-dom";import {motion,AnimatePresence} from "framer-motion";import {Menu,X} from "lucide-react";import {site} from "../data/config";
export const links=[["/","Home"],["/studio","The Studio"],["/services","Services"],["/collection","Hair Collection"],["/contact","Contact"]];
export default function Navbar(){const[s,setS]=useState(false),[o,setO]=useState(false),loc=useLocation();
useEffect(()=>{const f=()=>setS(scrollY>40);f();addEventListener("scroll",f);return()=>removeEventListener("scroll",f)},[]);useEffect(()=>setO(false),[loc]);
const solid=s||loc.pathname!=="/";
return<><header className={`fixed top-0 inset-x-0 z-40 transition-all duration-500 ${solid?"bg-ivory/95 backdrop-blur py-3":"py-6 text-ivory"}`}>
<div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
<Link to="/" className="font-serif text-3xl tracking-wide">{site.name}<span className="label ml-2 hidden sm:inline">{site.tag}</span></Link>
<nav className="hidden lg:flex gap-8 label">{links.slice(1).map(([p,t])=><NavLink key={p} to={p} className={({isActive})=>`pb-1 border-b transition ${isActive?"border-current":"border-transparent hover:border-current"}`}>{t}</NavLink>)}</nav>
<div className="flex items-center gap-4"><span className="hidden xl:flex items-center gap-2 label"><i className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"/>Now booking</span>
<Link to="/book" className={`btn hidden sm:inline-block ${solid?"btn-dark":"bg-ivory text-espresso"}`}>Book an Appointment</Link>
<button aria-label="Menu" className="lg:hidden" onClick={()=>setO(true)}><Menu/></button></div></div></header>
<AnimatePresence>{o&&<motion.div initial={{opacity:0,y:-20}} animate={{opacity:1,y:0}} exit={{opacity:0}} className="fixed inset-0 z-50 bg-espresso text-ivory p-8 flex flex-col">
<button aria-label="Close" className="self-end" onClick={()=>setO(false)}><X/></button>
<div className="flex-1 flex flex-col justify-center gap-5">{links.map(([p,t],i)=><motion.div key={p} initial={{opacity:0,x:-20}} animate={{opacity:1,x:0}} transition={{delay:.05*i}}><Link to={p} className="font-serif text-4xl">{t}</Link></motion.div>)}</div>
<Link to="/book" className="btn bg-ivory text-espresso text-center">Book an Appointment</Link></motion.div>}</AnimatePresence></>}
