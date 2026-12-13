import {useState} from "react";
export default function Img({src,alt="",className=""}){const[bad,setBad]=useState(false);
return bad||!src?<div className={`bg-cream text-taupe label flex items-center justify-center ${className}`}>Your photo</div>:<img src={src} alt={alt} onError={()=>setBad(true)} className={`object-cover ${className}`}/>}
