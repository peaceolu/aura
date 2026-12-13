import {useState,useEffect} from "react";import {defaultSchedule} from "../data/config";import {load,save,hr,money} from "../utils/bookingUtils";
const D=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
export default function Admin(){const[s,setS]=useState(()=>load("schedule",defaultSchedule)),[b,setB]=useState(()=>load("blocked",[])),[bk,setBk]=useState(()=>load("bookings",[])),[d,setD]=useState("");
useEffect(()=>save("schedule",s),[s]);useEffect(()=>save("blocked",b),[b]);
const setDay=(i,v)=>setS({...s,days:{...s.days,[i]:v}});
return<div className="pt-32 max-w-4xl mx-auto px-6"><h1 className="font-serif text-6xl">Availability</h1>
<p className="text-sm text-warm mt-3 bg-cream rounded-2xl p-4">Demo manager for the stylist — saved in this browser only. Not a secure admin system.</p>
<h2 className="font-serif text-3xl mt-10 mb-4">Weekly schedule</h2>
{D.map((n,i)=>{const c=s.days[i];return<div key={n} className="flex flex-wrap items-center gap-4 py-3 border-b border-taupe/30"><label className="w-36 flex gap-2"><input type="checkbox" checked={!!c} onChange={e=>setDay(i,e.target.checked?{o:9,c:17}:null)}/>{n}</label>
{c?<><input type="number" min="0" max="23" value={c.o} onChange={e=>setDay(i,{...c,o:+e.target.value})} className="inp !w-20 !py-2"/>to<input type="number" min="1" max="24" value={c.c} onChange={e=>setDay(i,{...c,c:+e.target.value})} className="inp !w-20 !py-2"/><span className="text-warm text-sm">{hr(c.o)} – {hr(c.c)}</span></>:<span className="text-warm text-sm">Unavailable</span>}</div>})}
<label className="flex items-center gap-3 mt-4">Slot spacing (hours)<select value={s.step} onChange={e=>setS({...s,step:+e.target.value})} className="inp !w-24 !py-2">{[.5,1,2].map(x=><option key={x}>{x}</option>)}</select></label>
<h2 className="font-serif text-3xl mt-10 mb-4">Blocked dates & holidays</h2><div className="flex gap-3"><input type="date" value={d} onChange={e=>setD(e.target.value)} className="inp !w-auto"/><button className="btn btn-dark" onClick={()=>d&&!b.includes(d)&&(setB([...b,d].sort()),setD(""))}>Block</button></div>
<div className="flex flex-wrap gap-2 mt-4">{b.map(x=><button key={x} onClick={()=>setB(b.filter(y=>y!==x))} className="btn btn-line !py-1.5">{x} ✕</button>)}{!b.length&&<span className="text-warm text-sm">No blocked dates.</span>}</div>
<h2 className="font-serif text-3xl mt-10 mb-4">Demo bookings</h2>{!bk.length&&<p className="text-warm text-sm">None yet.</p>}
{bk.map(x=><div key={x.ref} className="bg-cream rounded-2xl p-4 mb-3 text-sm flex flex-wrap justify-between gap-2"><span><b>{x.ref}</b> · {x.style} · {x.name}</span><span>{x.date} {hr(x.start)} · paid {money(x.paid)}</span></div>)}
{bk.length>0&&<button className="btn btn-line mt-2" onClick={()=>{save("bookings",[]);setBk([])}}>Clear demo bookings</button>}</div>}
