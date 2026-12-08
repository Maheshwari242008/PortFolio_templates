import { useEffect, useRef, useState } from 'react'
import { Download, ExternalLink, ArrowUpRight } from 'lucide-react'
const base=import.meta.env.BASE_URL
const numbers=['01','02','03','04','05','06','07','08']
const labels=['EDITORIAL / MINIMAL','ENGINEERING / TECH','NOIR / FUTURIST','ART DIRECTION / BOLD','CAREER / PROFESSIONAL','MOTION / EXPERIMENTAL','SINGLE PAGE / FLOW','PERSONAL / EDITORIAL']
export default function TemplateCard({t,index=0}){
 const box=useRef(null);const [scale,setScale]=useState(.28)
 useEffect(()=>{if(!box.current)return;const ro=new ResizeObserver(([e])=>setScale(e.contentRect.width/1280));ro.observe(box.current);return()=>ro.disconnect()},[])
 return <article className={`template-card card-${index+1}`}><div className="preview-shell"><div className="preview-meta"><span>{numbers[index]} / 08</span><span>{labels[index]}</span></div><div ref={box} className="preview-window"><iframe title={`${t.name} live preview`} src={`${base}templates/${t.slug}/index.html`} loading="lazy" tabIndex={-1} className="preview-frame" style={{transform:`scale(${scale})`}}/></div><a className="preview-open" href={`${base}templates/${t.slug}/index.html`} target="_blank" rel="noopener noreferrer" aria-label={`Open ${t.name} preview`}><ArrowUpRight size={17}/></a></div><div className="card-info"><div className="card-titleline"><div><span className="card-kicker">{labels[index]}</span><h3>{t.name}</h3></div><span className="card-index">{numbers[index]}</span></div><p>{t.desc}</p><div className="card-tags">{t.tags.map(x=><span key={x}>{x}</span>)}</div><div className="card-actions"><a href={`${base}templates/${t.slug}/index.html`} target="_blank" rel="noopener noreferrer" className="demo-link"><ExternalLink size={15}/> Live preview</a><a href={`${base}downloads/${t.slug}.zip`} download className="download-link"><Download size={15}/> Download ZIP</a></div></div></article>
}
