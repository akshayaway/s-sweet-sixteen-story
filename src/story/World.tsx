import { memo, Suspense, useEffect, useMemo, useRef, type MutableRefObject } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer, Sparkles, Text3D, useGLTF, useTexture } from '@react-three/drei';
import { CanvasTexture, Color, Group, SRGBColorSpace, Vector3 } from 'three';
import { chapters } from './timeline';
import { palette as p, storyAssets } from './assets';
import font from './celebration-font.json?url';

function Ball({ at, scale = [1, 1, 1], color }: { at: [number,number,number]; scale?: [number,number,number]; color: string }) {
  return <mesh position={at} scale={scale} castShadow><sphereGeometry args={[1,20,14]}/><meshStandardMaterial color={color} roughness={0.75}/></mesh>;
}
function Box({ at, size, color, rotation = 0 }: { at: [number,number,number]; size: [number,number,number]; color: string; rotation?: number }) {
  return <mesh position={at} rotation-y={rotation} castShadow receiveShadow><boxGeometry args={size}/><meshStandardMaterial color={color} roughness={0.65}/></mesh>;
}
function Book({ position = [0,0,0], rotation = 0, color = p.lavender, scale = 1 }: { position?: [number,number,number]; rotation?: number; color?: string; scale?: number }) {
  return <group position={position} rotation={[0.15,rotation,-0.1]} scale={scale}>
    <Box at={[0,0,0]} size={[0.65,0.13,0.85]} color={p.paper}/><Box at={[0,0.085,0]} size={[0.7,0.035,0.9]} color={color}/><Box at={[0,-0.085,0]} size={[0.7,0.035,0.9]} color={color}/><Box at={[-0.335,0,0]} size={[0.04,0.18,0.9]} color={color}/><Box at={[0.1,0.108,-0.12]} size={[0.32,0.005,0.035]} color={p.gold}/>
  </group>;
}
function Character({ position = [0,0,0], scale = 1, reading = true, doctor = false }: { position?: [number,number,number]; scale?: number; reading?: boolean; doctor?: boolean }) {
  return <group position={position} scale={scale}>
    <Ball at={[0,1.65,0]} scale={[0.43,0.5,0.4]} color={p.skin}/>
    <Ball at={[0,1.82,-0.12]} scale={[0.46,0.43,0.38]} color={doctor?p.silver:p.hair}/>
    {!doctor && <><Ball at={[-0.37,1.72,-0.1]} scale={[0.2,0.24,0.22]} color={p.hair}/><Ball at={[0.37,1.72,-0.1]} scale={[0.2,0.24,0.22]} color={p.hair}/><Ball at={[0.37,1.86,-0.03]} scale={[0.11,0.07,0.1]} color={p.pink}/></>}
    {[-0.15,0.15].map(x=><group key={x}><Ball at={[x,1.64,0.355]} scale={[0.075,0.087,0.035]} color={p.paper}/><Ball at={[x,1.63,0.385]} scale={[0.035,0.045,0.015]} color={p.ink}/><Ball at={[x*1.5,1.48,0.345]} scale={[0.065,0.035,0.018]} color={p.pink}/></group>)}
    <Ball at={[0,1.43,0.39]} scale={[0.07,0.025,0.012]} color={p.hair}/>
    <mesh position={[0,0.98,0]} castShadow><coneGeometry args={[0.42,0.95,24]}/><meshStandardMaterial color={doctor?p.paper:p.lavender}/></mesh>
    <Ball at={[-0.38,1.05,0.16]} scale={[0.12,0.38,0.12]} color={p.skin}/><Ball at={[0.38,1.05,0.16]} scale={[0.12,0.38,0.12]} color={p.skin}/>
    <Ball at={[-0.21,0.38,0.2]} scale={[0.13,0.36,0.15]} color={p.skin}/><Ball at={[0.21,0.38,0.2]} scale={[0.13,0.36,0.15]} color={p.skin}/>
    <Ball at={[-0.21,0.1,0.32]} scale={[0.17,0.1,0.24]} color={p.ivory}/><Ball at={[0.21,0.1,0.32]} scale={[0.17,0.1,0.24]} color={p.ivory}/>
    {reading && <group position={[0,0.95,0.5]} rotation={[0.45,0,0]}><Book position={[-0.18,0,0]} rotation={-0.25} scale={0.7} color={p.ivory}/><Book position={[0.18,0,0]} rotation={0.25} scale={0.7} color={p.ivory}/></group>}
  </group>;
}
function Tree({ position = [0,0,0], scale = 1, green = false }: { position?: [number,number,number]; scale?: number; green?: boolean }) {
  return <group position={position} scale={scale}>
    <mesh position={[0,1.2,0]} rotation-z={-0.08} castShadow><cylinderGeometry args={[0.13,0.26,2.5,12]}/><meshStandardMaterial color={p.earth}/></mesh>
    {[-1,1].map(n=><mesh key={n} position={[n*0.35,2.05,0]} rotation-z={n*-0.6} castShadow><cylinderGeometry args={[0.08,0.12,1.4,10]}/><meshStandardMaterial color={p.earth}/></mesh>)}
    {Array.from({length:15},(_,i)=>{const a=i*2.399; const r=0.45+((i*7)%9)/9; return <Ball key={i} at={[Math.cos(a)*r,2.6+(i%4)*0.27,Math.sin(a)*r*0.65]} scale={[0.72+(i%3)*0.1,0.65,0.72]} color={green?(i%2?p.green:p.grass):([p.leaf,p.leafLight,p.leafDark][i%3]??p.leaf)}/>;})}
  </group>;
}
function Island({ nature = false }: { nature?: boolean }) {
  const texture = useMemo(()=>{
    const c=document.createElement('canvas');c.width=128;c.height=128;const ctx=c.getContext('2d');
    if(ctx){ctx.fillStyle=nature?p.grass:p.ivory;ctx.fillRect(0,0,128,128);for(let i=0;i<800;i++){ctx.fillStyle=i%2?p.paper:p.earth;ctx.globalAlpha=.09;ctx.fillRect((i*47)%128,(i*71)%128,2,2);}}
    const t=new CanvasTexture(c);t.colorSpace=SRGBColorSpace;return t;
  },[nature]);
  useEffect(()=>()=>texture.dispose(),[texture]);
  return <group><mesh position={[0,-0.25,0]} receiveShadow castShadow><cylinderGeometry args={[3.25,2.6,0.55,64]}/><meshStandardMaterial map={texture} roughness={0.9}/></mesh><mesh position={[0,-0.9,0]}><cylinderGeometry args={[2.6,0.65,1.1,7]}/><meshStandardMaterial color={p.earth} flatShading/></mesh>
    <mesh position={[0,-0.06,0]} rotation-x={-Math.PI/2}><torusGeometry args={[3.27,0.035,8,80]}/><meshStandardMaterial color={p.gold} metalness={0.5} roughness={0.4}/></mesh>
    {[0,1,2,3,4,5].map(i=><Ball key={i} at={[Math.cos(i*1.1)*2.6,0.12,Math.sin(i*1.1)*2.4]} scale={[0.3,0.22,0.3]} color={nature?p.green:p.leafLight}/>)}</group>;
}
function Desk({ office = false }: { office?: boolean }) {return <group position={[0,0,0.5]}><Box at={[0,1,0]} size={[2.1,0.12,1.1]} color={p.ivory}/>{[-0.8,0.8].map(x=><Box key={x} at={[x,0.48,0]} size={[0.08,1,0.75]} color={p.gold}/>)}<Book position={[-0.5,1.12,0.1]}/>{office&&<group><Box at={[0.45,1.12,0]} size={[0.8,0.04,0.55]} color={p.silver}/><Box at={[0.45,1.46,-0.25]} size={[0.8,0.6,0.04]} color={p.ink}/><Box at={[0.45,1.46,-0.22]} size={[0.7,0.5,0.01]} color={p.leafLight}/></group>}</group>;}
function Trophy({ position = [0,0,0], scale = 1 }: {position?:[number,number,number];scale?:number}){return <group position={position} scale={scale}><mesh position={[0,0.8,0]}><cylinderGeometry args={[0.4,0.18,0.6,20]}/><meshStandardMaterial color={p.gold} metalness={0.7} roughness={0.3}/></mesh><Box at={[0,0.3,0]} size={[0.08,0.6,0.08]} color={p.gold}/><Box at={[0,0,0]} size={[0.6,0.13,0.6]} color={p.ink}/>{[-1,1].map(n=><mesh key={n} position={[n*.4,.85,0]}><torusGeometry args={[.23,.045,8,24]}/><meshStandardMaterial color={p.gold} metalness={.7}/></mesh>)}</group>}
function Track({ race = false }: {race?:boolean}){const ref=useRef<Group>(null);useFrame((_,dt)=>{if(ref.current&&!race)ref.current.rotation.y+=Math.min(dt,.05)*.25;});return <group ref={ref}><mesh position={[0,0.07,0]} rotation-x={-Math.PI/2}><torusGeometry args={[2.15,.32,12,72]}/><meshStandardMaterial color={race?p.ink:p.lavender}/></mesh>{Array.from({length:race?7:4},(_,i)=>{const a=i*Math.PI*2/(race?7:4);return <group key={i} position={[Math.sin(a)*2.1,0.2,Math.cos(a)*2.1]} rotation-y={a+Math.PI/2}><Character scale={.63} reading={false}/>{!race&&<Book position={[0,2,0]} scale={.6}/>}</group>})}</group>}
function Butterfly({ position }: { position:[number,number,number] }) {const r=useRef<Group>(null);useFrame(({clock})=>{if(r.current)r.current.rotation.z=Math.sin(clock.elapsedTime*2+position[0])*.18;});return <group ref={r} position={position}><Ball at={[-.16,0,0]} scale={[.2,.3,.025]} color={p.gold}/><Ball at={[.16,0,0]} scale={[.2,.3,.025]} color={p.pink}/><Box at={[0,0,0]} size={[.025,.3,.025]} color={p.ink}/></group>}
function Cake({ wished }: {wished:boolean}){return <group position={[0,0.05,0]}><mesh position={[0,.4,0]} castShadow><cylinderGeometry args={[1.05,1.05,.75,48]}/><meshStandardMaterial color={p.leafLight}/></mesh><mesh position={[0,.84,0]}><cylinderGeometry args={[1.08,1.08,.12,48]}/><meshStandardMaterial color={p.ivory}/></mesh><mesh position={[0,.06,0]}><cylinderGeometry args={[1.35,1.35,.08,48]}/><meshStandardMaterial color={p.gold} metalness={.7}/></mesh>{[-.55,0,.55].map(x=><group key={x} position={[x,.9,0]}><Box at={[0,.2,0]} size={[.06,.4,.06]} color={p.pink}/>{!wished&&<><Ball at={[0,.49,0]} scale={[.06,.13,.06]} color={p.gold}/><pointLight position={[0,.6,0]} color={p.gold} intensity={.5} distance={2}/></>}</group>)}</group>}
function Photo({ url }: {url:string}){const t=useTexture(url);return <mesh position={[0,0,.09]}><planeGeometry args={[1.3,1.55]}/><meshBasicMaterial map={t}/></mesh>}
function Model({ url }: {url:string}){const {scene}=useGLTF(url);return <primitive object={scene.clone()} scale={1.4}/>}
function SetPiece({ kind, wished, photos }: {kind:string;wished:boolean;photos:string[]}) {
  const nature=['freedom','message','travel'].includes(kind);
  return <>
    <Island nature={nature}/>
    {storyAssets.environmentModel&&<Suspense fallback={null}><Model url={storyAssets.environmentModel}/></Suspense>}
    {['intro','childhood'].includes(kind)&&<><Tree position={[-.5,0,-.7]} scale={1.22}/><Character position={[.35,0,.9]} scale={.85}/><Book position={[-1.3,.1,1.25]} color={p.pink}/><Book position={[-1.25,.28,1.3]} rotation={.2}/><mesh position={[-.3,2.5,-1.8]}><torusGeometry args={[2.35,.025,8,100]}/><meshStandardMaterial color={p.gold} metalness={.6}/></mesh>{kind==='childhood'&&<Character position={[2,0,-.4]} scale={.55} reading={false}/>}</>}
    {kind==='birth'&&<><Box at={[-.6,.6,0]} size={[2,.15,1.4]} color={p.ivory}/>{[-1.4,.2].map(x=><Box key={x} at={[x,.3,0]} size={[.08,.6,1.2]} color={p.gold}/>)}<Character position={[-.6,.7,0]} scale={.5}/><Character position={[1.2,0,-.2]} doctor reading={false}/><mesh position={[-.6,1,-.7]}><torusGeometry args={[.85,.035,8,40,Math.PI]}/><meshStandardMaterial color={p.gold}/></mesh></>}
    {['school','college','coaching','job'].includes(kind)&&<><Desk office={kind!=='school'}/><Character position={[0,0,-.4]} scale={.95}/><Box at={[0,2.1,-1.7]} size={[3,1.35,.12]} color={kind==='job'?p.silver:p.green}/><Box at={[0,2.1,-1.6]} size={[2.75,1.1,.02]} color={kind==='job'?p.leafLight:p.ink}/>{kind==='school'?<><Trophy position={[-1.7,0,1]} scale={1}/><Trophy position={[1.7,0,.8]} scale={.7}/><mesh position={[0,2.55,-.4]} rotation-x={Math.PI/2}><torusGeometry args={[.34,.075,6,5]}/><meshStandardMaterial color={p.gold} metalness={.7}/></mesh></>:<><Book position={[1.6,.2,.8]} scale={1.4}/><Book position={[1.6,.4,.8]} color={p.pink} scale={1.4}/><Character position={[-1.8,0,-.5]} scale={.65} reading={false}/></>}</>}
    {['loop','race'].includes(kind)&&<Track race={kind==='race'}/>}
    {nature&&<><Tree position={[-1.8,0,-.5]} scale={.7} green/><Character position={[.1,0,.8]} reading={false}/><mesh position={[1.4,.55,-1]}><coneGeometry args={[1.6,2.3,5]}/><meshStandardMaterial color={p.green} flatShading/></mesh><mesh position={[1.4,1.55,-1]}><coneGeometry args={[.65,.9,5]}/><meshStandardMaterial color={p.ivory}/></mesh><mesh position={[1.4,.55,.1]}><boxGeometry args={[.25,1.4,.06]}/><meshStandardMaterial color={p.water} transparent opacity={.8}/></mesh>{Array.from({length:8},(_,i)=><Butterfly key={i} position={[Math.sin(i*2)*2,1.8+(i%3)*.65,Math.cos(i*2)*1.7]}/>)}<mesh position={[0,.03,.7]} rotation-x={-Math.PI/2}><circleGeometry args={[1.5,48]}/><meshStandardMaterial color={p.water} metalness={.3} roughness={.3}/></mesh></>}
    {kind==='countdown'&&<mesh position={[0,1.8,0]}><torusGeometry args={[1.6,.02,8,80]}/><meshStandardMaterial color={p.gold} emissive={p.gold} emissiveIntensity={.4}/></mesh>}
    {['birthday','wish'].includes(kind)&&<><Cake wished={wished}/>{kind==='birthday'&&<Suspense fallback={null}><group position={[-2.4,2.7,-.5]}><Text3D font={font} size={.61} height={.12} bevelEnabled bevelSize={.015} bevelThickness={.02}>HAPPY<meshStandardMaterial color={p.silver} metalness={.85} roughness={.23}/></Text3D><Text3D position={[0,-.9,0]} font={font} size={.61} height={.12} bevelEnabled bevelSize={.015} bevelThickness={.02}>BIRTHDAY<meshStandardMaterial color={p.silver} metalness={.85} roughness={.23}/></Text3D><Text3D position={[.3,-1.7,0]} font={font} size={.5} height={.12}>SILVER!<meshStandardMaterial color={p.gold} metalness={.75} roughness={.25}/></Text3D><Text3D position={[-.15,-2.1,0]} font={font} size={.19} height={.05}>SRIIIIIVANIIIIII!<meshStandardMaterial color={p.silver} metalness={.7} roughness={.3}/></Text3D></group></Suspense>}{Array.from({length:7},(_,i)=><group key={i} position={[Math.cos(i)*2.5,2.4+(i%3)*.45,Math.sin(i)*1.3]}><Ball at={[0,0,0]} scale={[.33,.43,.33]} color={i%3===0?p.gold:i%3===1?p.silver:p.lavender}/><Box at={[0,-.8,0]} size={[.01,.8,.01]} color={p.ivory}/></group>)}</>}
    {kind==='gallery'&&<>{[0,1,2,3,4,5].map(i=>{const c=i%3;const r=Math.floor(i/3);return <group key={i} position={[(c-1)*1.9,3.3-r*2.15,r*.3]} rotation={[0,(1-c)*.2,(c-1)*-.06]} scale={.95}><Box at={[0,0,0]} size={[1.6,1.95,.12]} color={p.gold}/><Box at={[0,0,.065]} size={[1.4,1.75,.02]} color={p.ivory}/>{photos[i]?<Suspense fallback={null}><Photo url={photos[i]??''}/></Suspense>:<group position={[0,-.6,.15]} scale={.37}><Tree green/><Ball at={[1.1,2,0]} scale={[.6,.6,.1]} color={p.gold}/></group>}</group>;})}</>}
    {storyAssets.characterModel&&<Suspense fallback={null}><Model url={storyAssets.characterModel}/></Suspense>}
  </>;
}
function Scene({ chapter, progress, wished, photos, reduced, onReady }: {chapter:number;progress:MutableRefObject<number>;wished:boolean;photos:string[];reduced:boolean;onReady:()=>void}) {
  const {size}=useThree();const mobile=size.width<700;const root=useRef<Group>(null);const ready=useRef(false);const target=useMemo(()=>new Vector3(),[]);const look=useMemo(()=>new Vector3(),[]);const bg=useMemo(()=>new Color(p.sky),[]);
  const kind=chapters[chapter]?.kind??'intro';const dark=['race','countdown','birthday','gallery','wish'].includes(kind);const nature=['freedom','message','travel'].includes(kind);
  useFrame((state,dt)=>{
    const local=progress.current*chapters.length-chapter;
    const angle=reduced?0:Math.max(0,Math.min(1,local))*.18-.09;
    target.set(Math.sin(angle)*(mobile?10:13)+(mobile?2.5:0),mobile?5.4:4.5,Math.cos(angle)*(mobile?14.5:12));
    state.camera.position.lerp(target,1-Math.exp(-4*Math.min(dt,.05)));
    look.set(mobile?2.5:0,mobile?2.5:1.4,0);state.camera.lookAt(look);
    bg.lerp(new Color(dark?(kind==='race'?p.night:p.celebration):nature?p.nature:p.sky),1-Math.exp(-3*Math.min(dt,.05)));state.scene.background=bg;
    if(root.current) {root.current.scale.setScalar(.94+Math.min(1,Math.max(0,local)*6)*.06);root.current.position.y=reduced?0:Math.sin(state.clock.elapsedTime*.65)*.08;root.current.rotation.y=reduced?0:Math.sin(state.clock.elapsedTime*.15)*.035;}
    if(!ready.current){ready.current=true;onReady();}
  });
  return <>
    <ambientLight intensity={dark?.65:1.2}/><hemisphereLight color={p.ivory} groundColor={p.lavender} intensity={1.3}/><directionalLight position={[-3,8,6]} intensity={3} color={p.ivory} castShadow shadow-mapSize={[1024,1024]} shadow-camera-left={-8} shadow-camera-right={8} shadow-camera-top={8} shadow-camera-bottom={-8}/><pointLight position={[6,3,-3]} color={p.leafLight} intensity={8}/>
    <Environment resolution={64}><Lightformer position={[0,5,0]} rotation-x={Math.PI/2} scale={[10,10,1]} intensity={2}/><Lightformer position={[-4,1,4]} scale={[5,5,1]} color={p.gold} intensity={1}/></Environment>
    <group ref={root} position={[2.5,0,0]}><SetPiece kind={kind} wished={wished} photos={photos}/></group>
    {!reduced&&<Sparkles count={mobile?35:65} scale={[15,9,7]} position={[2,2,0]} size={dark?3:2} speed={.25} color={dark?p.gold:p.ivory}/>}
    {['intro','childhood','coaching','loop'].includes(kind)&&<group position={[2.5,0,0]}>{Array.from({length:5},(_,i)=><group key={i} position={[Math.cos(i*1.3)*3.5,1.7+(i%3)*1.1,Math.sin(i*1.3)*1.5]} rotation={[i*.13,i*.7,i*.18]}><Book scale={.65} color={i%2?p.pink:p.lavender}/></group>)}</group>}
    <mesh position={[2.5,-2.1,0]} rotation-x={-Math.PI/2} receiveShadow><planeGeometry args={[200,200]}/><shadowMaterial opacity={.08}/></mesh>
  </>;
}
export const World = memo(function World(props: {chapter:number;progress:MutableRefObject<number>;wished:boolean;photos:string[];reduced:boolean;onReady:()=>void}) {
  return <Canvas shadows dpr={[1,1.5]} camera={{position:[0,4.5,12],fov:42}} gl={{antialias:true,alpha:false,powerPreference:'high-performance'}}><Scene {...props}/></Canvas>;
});
