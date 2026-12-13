export const load=(k,f)=>{try{const v=localStorage.getItem("aura_"+k);return v?JSON.parse(v):f}catch{return f}};
export const save=(k,v)=>{try{localStorage.setItem("aura_"+k,JSON.stringify(v))}catch{}};
export const ymd=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
export const money=n=>"₦"+Number(n).toLocaleString();
export const hr=h=>{const x=Math.floor(h),m=h%1?"30":"00";return `${x%12||12}:${m} ${x<12?"AM":"PM"}`};
export const dayCfg=(date,s)=>s.days[new Date(date+"T12:00:00").getDay()];
// All possible starts for a date, each flagged free/taken (overlap-safe).
export function slotsFor(date,dur,s,blocked,bookings){
  const c=dayCfg(date,s);if(!c||blocked.includes(date))return[];const out=[];
  for(let t=c.o;t+dur<=c.c;t+=s.step){
    const taken=bookings.some(b=>b.date===date&&t<b.start+b.dur&&b.start<t+dur);
    out.push({t,taken});}
  return out;}
