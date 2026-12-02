import React from 'react';
import {
  AbsoluteFill, Easing, interpolate, Sequence, useCurrentFrame,
} from 'remotion';

const C = {
  ink: '#030914', navy: '#07182A', ocean: '#092A43',
  cyan: '#69E4F2', gold: '#FFC66D', white: '#F4F8FC', muted: '#A8BDCC',
};
const clamp = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};

const stars = [
  [110,110,2],[260,210,1],[420,90,2],[590,180,1],[760,95,2],[930,150,1],
  [1120,80,2],[1290,190,1],[1480,100,2],[1680,210,1],[1810,95,2],[180,430,1],
  [390,360,2],[610,470,1],[1320,390,2],[1570,470,1],[1740,390,2],[90,760,1],
  [330,850,2],[550,720,1],[1390,810,2],[1600,730,1],[1840,870,2],[980,920,1],
];

const Scene: React.FC<{duration:number; children:React.ReactNode}> = ({duration, children}) => {
  const f = useCurrentFrame();
  const fadeIn = interpolate(f,[0,14],[0,1],clamp);
  const fadeOut = interpolate(f,[duration-14,duration],[1,0],clamp);
  return <AbsoluteFill style={{opacity:Math.min(fadeIn,fadeOut)}}>{children}</AbsoluteFill>;
};

const Space: React.FC = () => (
  <AbsoluteFill style={{background:'radial-gradient(ellipse at 50% 48%, #102E48 0%, #061322 48%, #02050D 100%)'}}>
    <svg width="100%" height="100%" viewBox="0 0 1920 1080" style={{position:'absolute'}}>
      {stars.map((s,i)=><circle key={i} cx={s[0]} cy={s[1]} r={s[2]} fill="#D9F6FF" opacity={0.35+(i%4)*0.13}/>)}
      <ellipse cx="960" cy="540" rx="730" ry="430" fill="none" stroke="#4AA9D0" strokeOpacity=".08" strokeWidth="2"/>
    </svg>
  </AbsoluteFill>
);

const Globe: React.FC<{scale?:number; route?:number; plane?:boolean; glow?:number}> = ({scale=1,route=0,plane=false,glow=1}) => {
  const t = Math.max(0,Math.min(1,route));
  const px = 1120 + (770-1120)*t;
  const py = 500 + (430-500)*t - Math.sin(t*Math.PI)*145;
  return (
    <svg width="100%" height="100%" viewBox="0 0 1920 1080" style={{position:'absolute'}}>
      <defs>
        <radialGradient id="planetFill" cx="35%" cy="28%" r="75%">
          <stop offset="0%" stopColor="#2C85B1"/><stop offset="48%" stopColor="#145075"/><stop offset="100%" stopColor="#061A32"/>
        </radialGradient>
        <linearGradient id="planetRim" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#B8F8FF" stopOpacity=".95"/><stop offset="45%" stopColor="#55CBE8" stopOpacity=".35"/><stop offset="100%" stopColor="#2472A7" stopOpacity=".08"/>
        </linearGradient>
        <radialGradient id="cityGlow"><stop offset="0%" stopColor="#FFD98B" stopOpacity=".95"/><stop offset="100%" stopColor="#FFB44E" stopOpacity="0"/></radialGradient>
        <clipPath id="planetClip"><circle cx="960" cy="540" r="365"/></clipPath>
        <filter id="planetBlur" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="16"/></filter>
      </defs>
      <g transform={'translate(960 540) scale('+scale+') translate(-960 -540)'}>
        <circle cx="960" cy="540" r="402" fill="#36BDEB" opacity={0.08*glow} filter="url(#planetBlur)"/>
        <circle cx="960" cy="540" r="378" fill="url(#planetFill)" stroke="url(#planetRim)" strokeWidth="7"/>
        <g clipPath="url(#planetClip)">
          <path d="M650 320 L695 260 770 230 830 245 865 280 850 325 810 340 790 385 740 395 700 370Z" fill="#65A98D" opacity=".88"/>
          <path d="M760 405 L810 420 845 470 840 540 810 620 775 690 750 640 735 565 720 495Z" fill="#4D997F" opacity=".9"/>
          <path d="M900 270 L955 230 1030 220 1080 250 1140 240 1205 275 1260 320 1230 365 1170 380 1135 420 1080 410 1040 375 995 390 955 350 910 350Z" fill="#79B69A" opacity=".9"/>
          <path d="M1035 410 L1090 420 1135 470 1140 545 1110 610 1080 670 1040 700 1010 640 995 565 1000 490Z" fill="#4E9D80" opacity=".9"/>
          <path d="M1250 565 L1300 545 1350 560 1390 600 1370 640 1325 650 1280 625Z" fill="#5BA387" opacity=".8"/>
          <path d="M1380 710 L1420 700 1460 720 1475 750 1435 765 1395 750Z" fill="#6CAC91" opacity=".75"/>
          <path d="M1115 455 L1140 465 1150 495 1138 525 1120 540 1105 510 1098 480Z" fill="#F2B75D" stroke="#FFE2A9" strokeWidth="3"/>
          <g fill="none" stroke="#B7EFFF" strokeOpacity=".22" strokeWidth="2">
            <ellipse cx="960" cy="540" rx="145" ry="365"/><ellipse cx="960" cy="540" rx="265" ry="365"/>
            <ellipse cx="960" cy="540" rx="365" ry="125"/><ellipse cx="960" cy="540" rx="365" ry="245"/>
          </g>
          <path d="M610 540H1310 M960 175V905" stroke="#C6F5FF" strokeOpacity=".12" strokeWidth="2"/>
          <path d="M1120 500 Q 940 260 770 430" fill="none" stroke="#FFC66D" strokeWidth="18" strokeOpacity=".15" filter="url(#planetBlur)"/>
          <path d="M1120 500 Q 940 260 770 430" fill="none" stroke="#FFC66D" strokeWidth="5" strokeLinecap="round" strokeDasharray="900" strokeDashoffset={900*(1-t)} opacity={t}/>
          <circle cx="1120" cy="500" r="19" fill="url(#cityGlow)"/><circle cx="1120" cy="500" r="7" fill="#FFE5AF"/>
          <circle cx="770" cy="430" r="19" fill="url(#cityGlow)"/><circle cx="770" cy="430" r="7" fill="#9EF4FF"/>
          {plane && <g transform={'translate('+px+' '+py+') rotate(-14)'}>
            <path d="M-38 0 L-7 -7 L8 -34 L18 -34 L13 -7 L43 0 L13 7 L18 34 L8 34 L-7 7Z" fill="#FFF5DC" stroke="#FFC66D" strokeWidth="2"/>
            <circle cx="0" cy="0" r="27" fill="#FFC66D" opacity=".12"/>
          </g>}
        </g>
        <circle cx="960" cy="540" r="378" fill="none" stroke="#9CEFFF" strokeOpacity=".32" strokeWidth="2"/>
      </g>
    </svg>
  );
};

const Intro: React.FC = () => {
  const f = useCurrentFrame();
  const zoom = interpolate(f,[0,90],[0.76,1],{easing:Easing.out(Easing.cubic),...clamp});
  return <Scene duration={90}>
    <Space/><Globe scale={zoom}/>
    <div style={{position:'absolute',left:0,right:0,bottom:105,textAlign:'center'}}>
      <div style={{fontSize:18,color:C.cyan,letterSpacing:8,fontWeight:700}}>QELORIS • WORLD EXPLAINED</div>
      <div style={{fontSize:52,color:C.white,fontWeight:800,letterSpacing:3,marginTop:18}}>ONE PLANET. TWO CONTINENTS.</div>
      <div style={{fontSize:19,color:C.muted,letterSpacing:4,marginTop:15}}>A JOURNEY FROM INDIA TO THE UNITED STATES</div>
    </div>
  </Scene>;
};

const IndiaFocus: React.FC = () => {
  const f = useCurrentFrame();
  const zoom = interpolate(f,[0,102],[1,1.34],{easing:Easing.inOut(Easing.cubic),...clamp});
  const reveal = interpolate(f,[15,55],[0,1],clamp);
  return <Scene duration={102}>
    <Space/><Globe scale={zoom} glow={1.2}/>
    <div style={{position:'absolute',left:130,bottom:120,opacity:reveal}}>
      <div style={{fontSize:18,color:C.gold,letterSpacing:6,fontWeight:700}}>DEPARTURE POINT</div>
      <div style={{fontSize:62,color:C.white,fontWeight:800,marginTop:14}}>NEW DELHI</div>
      <div style={{fontSize:22,color:C.muted,letterSpacing:3,marginTop:10}}>INDIA • SOUTH ASIA</div>
    </div>
    <div style={{position:'absolute',right:130,top:120,fontSize:18,color:C.cyan,letterSpacing:4,opacity:reveal}}>77.2° E / 28.6° N</div>
  </Scene>;
};

const RouteReveal: React.FC = () => {
  const f = useCurrentFrame();
  const p = interpolate(f,[12,138],[0,1],{easing:Easing.inOut(Easing.cubic),...clamp});
  const title = interpolate(f,[0,25],[0,1],clamp);
  return <Scene duration={162}>
    <Space/><Globe scale={1.02} route={p} plane glow={1.15}/>
    <div style={{position:'absolute',left:110,top:85,opacity:title}}>
      <div style={{fontSize:18,color:C.cyan,letterSpacing:6,fontWeight:700}}>THE TRANS-CONTINENTAL ROUTE</div>
      <div style={{fontSize:50,color:C.white,fontWeight:800,marginTop:16}}>INDIA <span style={{color:C.gold}}>→</span> UNITED STATES</div>
    </div>
    <div style={{position:'absolute',left:150,bottom:100}}><div style={{fontSize:17,color:C.gold,letterSpacing:4}}>ORIGIN</div><div style={{fontSize:27,color:C.white,fontWeight:700,marginTop:8}}>NEW DELHI, INDIA</div></div>
    <div style={{position:'absolute',right:150,bottom:100,textAlign:'right'}}><div style={{fontSize:17,color:C.cyan,letterSpacing:4}}>DESTINATION</div><div style={{fontSize:27,color:C.white,fontWeight:700,marginTop:8}}>NEW YORK, USA</div></div>
    <div style={{position:'absolute',left:0,right:0,bottom:48,textAlign:'center',fontSize:14,color:'#7894A8',letterSpacing:3}}>ILLUSTRATIVE ROUTE • NOT A LIVE FLIGHT TRACK</div>
  </Scene>;
};

const AirplaneBroll: React.FC = () => {
  const f = useCurrentFrame();
  const x = interpolate(f,[0,102],[-420,2180],{easing:Easing.inOut(Easing.quad),...clamp});
  const drift = interpolate(f,[0,102],[0,-70],clamp);
  return <Scene duration={102}>
    <AbsoluteFill style={{background:'linear-gradient(180deg,#07182D 0%,#2D6684 48%,#F0B979 100%)'}}/>
    <svg width="100%" height="100%" viewBox="0 0 1920 1080" style={{position:'absolute'}}>
      <defs><linearGradient id="cloudFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#FFFFFF" stopOpacity=".96"/><stop offset="100%" stopColor="#A9C8D9" stopOpacity=".8"/></linearGradient><filter id="cloudBlur"><feGaussianBlur stdDeviation="18"/></filter></defs>
      <circle cx="1500" cy="230" r="150" fill="#FFD99A" opacity=".35"/>
      <path d="M0 730 Q250 590 500 710 T1000 680 T1500 700 T1920 650 V1080 H0Z" fill="#8FB5CA" opacity=".32"/>
      <g fill="url(#cloudFill)" filter="url(#cloudBlur)" opacity=".92">
        <ellipse cx="220" cy="810" rx="360" ry="100"/><ellipse cx="480" cy="780" rx="300" ry="90"/>
        <ellipse cx="980" cy="860" rx="430" ry="125"/><ellipse cx="1510" cy="790" rx="400" ry="110"/><ellipse cx="1800" cy="920" rx="330" ry="110"/>
      </g>
      <g fill="#F5FBFF" opacity=".82">
        <path d="M0 890 Q130 790 270 860 Q390 740 520 850 Q650 780 790 900 V1080 H0Z"/>
        <path d="M760 960 Q900 820 1060 900 Q1200 770 1370 890 Q1510 800 1660 900 Q1800 820 1920 900 V1080 H760Z"/>
      </g>
      <g transform={'translate('+x+' '+(440+drift)+') scale(1.65)'}>
        <path d="M-160 0 L-32 -16 L22 -115 L50 -112 L35 -15 L165 0 L35 16 L50 112 L22 115 L-32 16Z" fill="#071522" stroke="#D9F4FF" strokeWidth="2"/>
        <path d="M-35 -12 L-82 -58 L-62 -60 L8 -10Z" fill="#0D263B"/><path d="M-35 12 L-82 58 L-62 60 L8 10Z" fill="#0D263B"/>
      </g>
    </svg>
    <div style={{position:'absolute',left:110,top:95}}>
      <div style={{fontSize:17,color:'#BDEFFF',letterSpacing:6,fontWeight:700}}>IN FLIGHT</div>
      <div style={{fontSize:50,color:C.white,fontWeight:800,marginTop:16,textShadow:'0 5px 24px #071522'}}>ABOVE THE CLOUDS</div>
      <div style={{fontSize:20,color:'#D5E8F2',letterSpacing:2,marginTop:12}}>A CINEMATIC JOURNEY ACROSS THE GLOBE</div>
    </div>
  </Scene>;
};

const CityBroll: React.FC = () => {
  const f = useCurrentFrame();
  const pan = interpolate(f,[0,102],[0,-90],{easing:Easing.inOut(Easing.quad),...clamp});
  const glow = interpolate(f,[0,60],[.35,.9],clamp);
  const buildings = [[0,570,120,360],[105,500,95,430],[190,610,125,320],[330,455,100,475],[445,530,130,400],[590,390,95,540],[700,520,125,410],[850,450,100,480],[965,555,130,375],[1110,430,100,500],[1225,520,120,410],[1360,390,100,540],[1480,500,135,430],[1630,450,105,480],[1750,560,170,370]];
  return <Scene duration={102}>
    <AbsoluteFill style={{background:'linear-gradient(180deg,#101B36 0%,#5B4560 45%,#E99B70 100%)'}}/>
    <svg width="100%" height="100%" viewBox="0 0 1920 1080" style={{position:'absolute'}}>
      <circle cx="1450" cy="390" r="210" fill="#FFC98C" opacity={glow*.32}/><circle cx="1450" cy="390" r="120" fill="#FFD9A9" opacity={glow*.22}/>
      <g transform={'translate('+pan+' 0)'}>
        {buildings.map((b,i)=><g key={i}>
          <rect x={b[0]} y={b[1]} width={b[2]} height={b[3]} fill={i%2===0?'#101A2B':'#18243A'} stroke="#65748A" strokeOpacity=".24"/>
          {Array.from({length:5},(_,r)=>Array.from({length:Math.max(2,Math.floor(b[2]/25))},(_,c)=><rect key={r+'-'+c} x={b[0]+12+c*22} y={b[1]+18+r*34} width="7" height="12" fill="#FFD69B" opacity={.28+((r+c+i)%4)*.12}/>))}
        </g>)}
        <path d="M585 540 L640 400 L695 540Z M620 445 L640 375 L660 445Z M1320 390 L1360 240 L1400 390Z M1350 275 L1360 205 L1370 275Z" fill="#17243A"/>
      </g>
      <path d="M0 930 Q500 900 960 930 T1920 910 V1080 H0Z" fill="#091322"/><path d="M0 930H1920" stroke="#F6C18D" strokeOpacity=".45" strokeWidth="3"/>
    </svg>
    <div style={{position:'absolute',left:110,top:90}}>
      <div style={{fontSize:17,color:'#FFD3A4',letterSpacing:6,fontWeight:700}}>ARRIVAL</div>
      <div style={{fontSize:54,color:C.white,fontWeight:800,marginTop:16,textShadow:'0 6px 28px #090F1D'}}>NEW YORK CITY</div>
      <div style={{fontSize:20,color:'#E8C7B8',letterSpacing:3,marginTop:12}}>UNITED STATES OF AMERICA</div>
    </div>
  </Scene>;
};

const FinalShot: React.FC = () => {
  const f = useCurrentFrame();
  const zoom = interpolate(f,[0,102],[1.08,.82],{easing:Easing.out(Easing.cubic),...clamp});
  const p = interpolate(f,[0,55],[0,1],clamp);
  return <Scene duration={102}>
    <Space/><Globe scale={zoom} route={p} plane glow={1.25}/>
    <div style={{position:'absolute',left:0,right:0,bottom:95,textAlign:'center'}}>
      <div style={{fontSize:18,color:C.cyan,letterSpacing:7,fontWeight:700}}>QELORIS • EXPLORE THE WORLD</div>
      <div style={{fontSize:58,color:C.white,fontWeight:900,letterSpacing:3,marginTop:18,textShadow:'0 8px 35px #000'}}>NEW DELHI <span style={{color:C.gold}}>→</span> NEW YORK</div>
      <div style={{fontSize:19,color:C.muted,letterSpacing:5,marginTop:14}}>ONE WORLD. ENDLESS CONNECTIONS.</div>
    </div>
  </Scene>;
};

export const IndiaToUSA: React.FC = () => (
  <AbsoluteFill style={{background:C.ink,fontFamily:'Arial, Helvetica, sans-serif',overflow:'hidden'}}>
    <Sequence from={0} durationInFrames={90}><Intro/></Sequence>
    <Sequence from={78} durationInFrames={102}><IndiaFocus/></Sequence>
    <Sequence from={168} durationInFrames={162}><RouteReveal/></Sequence>
    <Sequence from={318} durationInFrames={102}><AirplaneBroll/></Sequence>
    <Sequence from={408} durationInFrames={102}><CityBroll/></Sequence>
    <Sequence from={498} durationInFrames={102}><FinalShot/></Sequence>
  </AbsoluteFill>
);
