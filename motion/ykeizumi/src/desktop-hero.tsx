import React from 'react';
import {AbsoluteFill, Composition, Easing, Img, interpolate, registerRoot, staticFile, useCurrentFrame} from 'remotion';

// Desktop-only composition, built from actual 1920x1080 website captures.
// The approved mobile reel is untouched. First and final frames match.
const W=1920,H=1080,FPS=30,FRAMES=600;
const shots=[
  {frame:0,name:'hero'},
  {frame:100,name:'service-idle'},
  {frame:155,name:'service-1'},
  {frame:210,name:'sector-0'},
  {frame:265,name:'sector-1'},
  {frame:320,name:'gallery-0'},
  {frame:375,name:'gallery-1'},
  {frame:430,name:'footer'},
  {frame:505,name:'hero'}
];
const smooth=(n:number)=>interpolate(n,[0,1],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp',easing:Easing.inOut(Easing.cubic)});
function Shot({name,opacity=1,scale=1}:{name:string;opacity?:number;scale?:number}){
  return <AbsoluteFill style={{opacity,overflow:'hidden',backgroundColor:'#fff'}}>
    <Img src={staticFile('motion/desktop-captures/'+name+'.png')} style={{width:W,height:H,objectFit:'contain',transform:'scale('+scale+')',transformOrigin:'center center'}}/>
  </AbsoluteFill>;
}
function DesktopHero(){
  const f=useCurrentFrame();
  const i=shots.reduce((last,s,j)=>f>=s.frame?j:last,0);
  const current=shots[i],previous=shots[Math.max(0,i-1)];
  const p=i===0?1:smooth((f-current.frame)/20);
  const end=shots[i+1]?.frame??FRAMES;
  const progress=smooth((f-current.frame)/Math.max(1,end-current.frame));
  // Near-imperceptible camera movement, with a truly seamless reset on the hero.
  const scale=current.name==='hero'?1:1+0.012*progress;
  return <AbsoluteFill style={{backgroundColor:'#fff'}}>
    <Shot name={previous.name} scale={previous.name==='hero'?1:1.012}/>
    <Shot name={current.name} opacity={p} scale={scale}/>
  </AbsoluteFill>;
}
const Root=()=> <Composition id="YkeizumiDesktopHero" component={DesktopHero} width={W} height={H} fps={FPS} durationInFrames={FRAMES}/>;
registerRoot(Root);
