"use client";
import { useState } from 'react';
import Link from 'next/link';
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';
const posters = [
  {file:'F1.webp',title:'How to Kill a Mosquito'},
  {file:'RP main.webp',title:'Repleh Snatas'},
  {file:'8.webp',title:'Oorvi'},
  {file:'poster.jpg',title:'Beyond the Veil'},
  {file:'poster_main.jpg',title:'Mama Bear'},
  {file:'3.jpg',title:'Oorvi — silhouette'},
  {file:'RP_3.jpg',title:'Repleh Snatas — character'},
  {file:'Poster_date3.jpg',title:'How to Kill a Mosquito — release date'},
  {file:'10.jpg',title:'Oorvi — character'},
];
export default function Posters(){
 const [selected,setSelected]=useState<(typeof posters)[number]|null>(null);
 const selectedIndex = selected ? posters.indexOf(selected) : -1;
 const step = (direction:number) => setSelected(current => current ? posters[(posters.indexOf(current)+direction+posters.length)%posters.length] : current);
 return <main className="eyes-wide-page">
  <h1 className="sr-only">Eyes Wide — Makkan Studios movie posters</h1>
  <div className="eyes-wide-grid">{posters.map((poster,i)=><button key={poster.file} onClick={()=>setSelected(poster)} aria-label={`Enlarge ${poster.title}`}><img src={'/assets/'+poster.file} alt={poster.title+' movie poster'} loading={i<3?'eager':'lazy'}/></button>)}</div>
  <Link className="eyes-wide-back" href="/">BACK TO HOME</Link>
  <Dialog open={selected!==null} onOpenChange={open=>{if(!open)setSelected(null)}}><DialogContent aria-describedby={undefined} className="poster-dialog poster-viewer" onKeyDown={event=>{if(event.key==='ArrowRight'){event.preventDefault();step(1)}else if(event.key==='ArrowLeft'){event.preventDefault();step(-1)}}}><DialogTitle>{selected?.title}</DialogTitle>{selected&&<img key={selected.file} className="viewer-image" src={'/assets/'+selected.file} alt={selected.title+' movie poster'}/>}<div className="viewer-navigation"><button onClick={()=>step(-1)} aria-label="Previous poster">Previous</button><span aria-live="polite">{selectedIndex+1} / {posters.length}</span><button onClick={()=>step(1)} aria-label="Next poster">Next</button></div></DialogContent></Dialog>
 </main>;
}
