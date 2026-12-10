import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Howl, Howler } from 'howler';
import confetti from 'canvas-confetti';
import { Volume2, VolumeX } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { chapters, chapterAt, countdownAt, safeVolume } from './timeline';
import { storyAssets } from './assets';
import { World } from './World';
import playful from '@/assets/playful.asset.json';
import emotional from '@/assets/emotional.asset.json';
import celebration from '@/assets/celebration.asset.json';

gsap.registerPlugin(ScrollTrigger);
export function Experience() {
  const [entered, setEntered] = useState(false); const [chapter, setChapter] = useState(0); const [local, setLocal] = useState(0); const [muted, setMuted] = useState(false); const [volume, setVolume] = useState(.32); const [wished, setWished] = useState(false); const [ready, setReady] = useState(false); const [reduced, setReduced] = useState(false);
  const progress = useRef(0); const sounds = useRef<Record<string, Howl>>({}); const current = useRef(''); const burst = useRef(false);
  useEffect(() => () => { Object.values(sounds.current).forEach(s => s.unload()); }, []);
  const photos = useMemo(() => storyAssets.photos.map((x) => x.url), []); const item = chapters[chapter] ?? chapters[0];
  useEffect(() => { const q=matchMedia('(prefers-reduced-motion: reduce)'); setReduced(q.matches); }, []);
  useEffect(() => {
    if (!entered) return;
    const trigger = ScrollTrigger.create({ trigger: '#story-scroll', start: 'top top', end: 'bottom bottom', scrub: reduced ? true : .8, onUpdate: (s) => { progress.current=s.progress; const c=chapterAt(s.progress); setChapter(c); setLocal(s.progress*chapters.length-c); } });
    return () => trigger.kill();
  }, [entered, reduced]);
  useEffect(() => { Howler.mute(muted); Howler.volume(safeVolume(volume)); }, [muted, volume]);
  useEffect(() => {
    if (!entered) return; const kind=item.kind; const next = ['race','countdown'].includes(kind) ? '' : ['message','travel','freedom'].includes(kind) ? 'emotional' : ['birthday','gallery','wish'].includes(kind) ? 'celebration' : 'playful';
    if (next !== current.current) { Object.values(sounds.current).forEach(s=>s.fade(s.volume(),0,600)); if(next){const s=sounds.current[next]; s?.stop(); s?.volume(0); s?.play(); s?.fade(0,next==='celebration'?.55:.75,900);} current.current=next; }
    if (kind==='birthday' && !burst.current && !reduced) { burst.current=true; const end=Date.now()+2200; const colors=['#dddde9','#dcb874','#b8a1d2','#fff8e8']; const frame=()=>{confetti({particleCount:5,angle:60,spread:70,origin:{x:0},colors});confetti({particleCount:5,angle:120,spread:70,origin:{x:1},colors}); if(Date.now()<end) requestAnimationFrame(frame);}; frame(); }
  }, [entered, item.kind, reduced]);
  const enter = () => {
    sounds.current = { playful:new Howl({src:[storyAssets.audio.playful||playful.url],loop:true,volume:0}), emotional:new Howl({src:[storyAssets.audio.emotional||emotional.url],loop:true,volume:0}), celebration:new Howl({src:[storyAssets.audio.celebration||celebration.url],loop:true,volume:0}) };
    setEntered(true); window.scrollTo(0,0);
  };
  const wish = () => { setWished(true); if(!reduced) confetti({particleCount:130,spread:100,origin:{y:.65},colors:['#dddde9','#dcb874','#b8a1d2']}); };
  const onReady = useCallback(() => setReady(true), []);
  const lineIndex = item.kind === 'message' ? Math.min(2, Math.floor(local*3)) : -1;
  const lifeLines = ['Ambition is beautiful.','But life is more than marks, jobs, and milestones.','Put yourself first. Live it fully.'];
  return <main className="story-shell">
    <div className="fixed inset-0" data-scene-ready={ready ? '1' : undefined}><World chapter={chapter} progress={progress} wished={wished} photos={photos} reduced={reduced} onReady={onReady}/></div>
    <div className={`story-veil ${['race','countdown','birthday','gallery','wish'].includes(item.kind)?'is-dark':''}`}/>
    {!entered && <section className="entry-screen"><p className="story-kicker">A little story</p><h1>Silver<br/>Srivani.</h1><p className="entry-copy">Turn your sound on. Scroll slowly.</p><Button variant="story" size="lg" onClick={enter} disabled={!ready}>{ready ? 'Enter Her World' : 'Opening her world…'}</Button></section>}
    {entered && <>
      <section id="story-scroll" style={{height:`${chapters.length*130}svh`}} aria-label="Silver Srivani story"/>
      <aside className="story-copy" key={chapter}>
        <p className="story-kicker">{item.label}</p>
        {item.kind==='countdown' && local > .38 ? <div className="countdown-number" aria-live="polite">{countdownAt((local-.38)/.62)}</div> : <h2>{item.title.split('\n').map(x=><span key={x}>{x}<br/></span>)}</h2>}
        <p className="story-line">{lineIndex>=0 ? lifeLines[lineIndex] : item.line}</p><p className="story-note">{item.note}</p>
        {item.kind==='wish' && <Button variant="story" size="lg" className="mt-7" onClick={wish} disabled={wished}>{wished?'Wish received ✦':'Make a Wish'}</Button>}
      </aside>
      <div className="story-progress"><span>{String(chapter+1).padStart(2,'0')}</span><i><b style={{width:`${((chapter+Math.max(0,Math.min(1,local)))/chapters.length)*100}%`}}/></i><span>16</span></div>
      <div className="sound-dock"><Button variant="sound" size="icon" onClick={()=>setMuted(!muted)} aria-label={muted?'Unmute':'Mute'}>{muted?<VolumeX/>:<Volume2/>}</Button><input aria-label="Volume" type="range" min="0" max=".45" step=".01" value={volume} onChange={e=>setVolume(Number(e.target.value))}/></div>
      {chapter===0&&<p className="scroll-cue">Scroll to begin</p>}
    </>}
  </main>;
}
