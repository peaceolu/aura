import {useState} from "react";import {Link,useParams} from "react-router-dom";import {motion} from "framer-motion";import Img from "../components/Img";import {hairstyles,categories} from "../data/config";import {money} from "../utils/bookingUtils";
export function HairstyleDetails(){const{id}=useParams(),h=hairstyles.find(x=>x.id===id);
if(!h)return<div className="pt-40 text-center">Style not found. <Link className="underline" to="/collection">Back</Link></div>;
return<div className="pt-32 max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-14"><Img src={h.img} className="w-full aspect-[4/5] rounded-[2rem]"/><div className="self-center"><p className="label text-warm">{h.cat}</p><h1 className="font-serif text-6xl mt-2">{h.name}</h1><p className="mt-6 text-warm">{h.desc}</p><p className="mt-6 label">Approx. {h.hours} hrs · from {money(h.price)}</p><Link to={`/book?style=${h.id}`} className="btn btn-dark mt-8">Book This Style</Link></div></div>}
export default function Collection(){const[c,setC]=useState("All"),list=hairstyles.filter(h=>c==="All"||h.cat===c);
return<div className="pt-32 max-w-7xl mx-auto px-6"><h1 className="font-serif text-6xl md:text-7xl">The Hair Collection</h1>
<div className="flex flex-wrap gap-2 my-10">{["All",...categories].map(x=><button key={x} onClick={()=>setC(x)} className={`btn !py-2 !px-4 ${c===x?"btn-dark":"btn-line"}`}>{x}</button>)}</div>
{list.length===0&&<p className="text-warm">New styles coming soon.</p>}
<div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14">{list.map((h,i)=><motion.div layout key={h.id} initial={{opacity:0}} animate={{opacity:1}} className={i%3===1?"lg:mt-16":""}>
<Link to={`/collection/${h.id}`} className="group block overflow-hidden rounded-[1.5rem]"><Img src={h.img} className="w-full aspect-[3/4] group-hover:scale-105 transition duration-700"/></Link>
<h3 className="font-serif text-3xl mt-4">{h.name}</h3><p className="text-sm text-warm">{h.desc}</p><p className="label mt-2">{h.hours} hrs · from {money(h.price)}</p>
<Link to={`/book?style=${h.id}`} className="btn btn-line mt-3 !py-2">Book This Style</Link></motion.div>)}</div></div>}
