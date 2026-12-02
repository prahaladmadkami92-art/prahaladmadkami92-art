import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, Easing} from 'remotion';

const C = {
  bg: '#071321', ocean: '#0A2133', land: '#20394A', land2: '#29485A',
  line: '#F6B94A', white: '#F4F7FA', muted: '#9CB1C0', cyan: '#49C5D8'
};

const IndiaUSAWorld: React.FC = () => (
  <svg viewBox="0 0 1500 690" width="100%" height="100%" aria-label="Stylized world map">
    <defs>
      <linearGradient id="land" x1="0" x2="1" y1="0" y2="1">
        <stop offset="0" stopColor={C.land2}/><stop offset="1" stopColor={C.land}/>
      </linearGradient>
      <pattern id="grid" width="34" height="34" patternUnits="userSpaceOnUse">
        <path d="M34 0H0V34" fill="none" stroke="#173449" strokeWidth="1"/>
      </pattern>
    </defs>
    <rect width="1500" height="690" fill={C.ocean}/>
    <rect width="1500" height="690" fill="url(#grid)" opacity=".8"/>
    {/* Simplified continental silhouettes for a clean editorial map aesthetic */}
    <g fill="url(#land)" stroke="#527184" strokeWidth="2">
      <path d="M110 170 L155 118 220 98 276 112 310 145 365 154 397 193 382 231 343 245 330 286 290 309 268 352 222 363 202 330 166 316 147 278 112 255 92 213Z"/>
      <path d="M350 365 L395 380 427 422 420 474 394 528 375 590 346 620 328 574 310 524 315 468 290 420Z"/>
      <path d="M620 165 L672 133 737 127 782 145 823 133 874 154 919 145 967 171 1015 167 1062 195 1092 234 1068 269 1024 276 1004 309 963 310 932 285 897 295 873 267 828 266 798 236 753 245 719 220 680 229 646 207Z"/>
      <path d="M750 300 L790 310 825 347 840 402 824 457 802 502 778 548 753 567 733 521 718 469 718 411 700 360 715 322Z"/>
      <path d="M1120 380 L1165 362 1210 374 1248 402 1274 445 1253 480 1215 489 1187 466 1152 470 1124 440Z"/>
      <path d="M1300 515 L1340 505 1380 523 1391 552 1360 570 1322 562Z"/>
      <path d="M1035 95 L1065 82 1091 96 1082 122 1050 126Z"/>
    </g>
    {/* India marker region */}
    <path d="M900 300 L924 308 935 335 925 359 910 377 899 352 889 328Z" fill="#E9A93B" stroke="#FFE0A0" strokeWidth="2"/>
    {/* USA marker region */}
    <path d="M205 180 L270 163 315 176 337 204 318 233 278 240 245 224 214 222Z" fill="#49C5D8" stroke="#B5F5FF" strokeWidth="2"/>
    <g fill="none" stroke="#7895A7" strokeWidth="1" opacity=".32">
      {Array.from({length:8},(_,i)=><path key={i} d={`M${100+i*180} 0V690`}/>)}
      {Array.from({length:4},(_,i)=><path key={i} d={`M0 ${140+i*140}H1500`}/>)}
    </g>
  </svg>
);

export const IndiaToUSA: React.FC = () => {
  const f = useCurrentFrame();
  const p = interpolate(f,[32,225],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp',easing:Easing.inOut(Easing.cubic)});
  const reveal = interpolate(f,[0,35],[0,1],{extrapolateRight:'clamp'});
  const routeOpacity = interpolate(f,[28,48],[0,1],{extrapolateRight:'clamp'});
  const pulse = 0.7 + 0.3*Math.sin(f/7);
  const sx = 920, sy = 335, ex = 280, ey = 205;
  const cx = 610, cy = 40;
  const point = (t:number) => ({
    x:(1-t)*(1-t)*sx+2*(1-t)*t*cx+t*t*ex,
    y:(1-t)*(1-t)*sy+2*(1-t)*t*cy+t*t*ey
  });
  const current = point(p);
  const route = `M ${sx} ${sy} Q ${cx} ${cy} ${ex} ${ey}`;
  const pathLength = 1100;
  const dashOffset = pathLength*(1-p);

  return (
    <AbsoluteFill style={{background:C.bg, color:C.white, fontFamily:'Arial, Helvetica, sans-serif'}}>
      <AbsoluteFill style={{padding:'58px 82px'}}>
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',opacity:reveal}}>
          <div style={{fontSize:22,letterSpacing:6,color:C.cyan,fontWeight:700}}>GLOBAL ROUTE • DOCUMENTARY MAP</div>
          <div style={{fontSize:18,letterSpacing:3,color:C.muted}}>INDIA → UNITED STATES</div>
        </div>
        <div style={{position:'absolute',left:90,right:90,top:170,bottom:150,borderRadius:28,overflow:'hidden',border:'1px solid #29485A',boxShadow:'0 20px 80px #0008'}}>
          <IndiaUSAWorld/>
          <svg viewBox="0 0 1500 690" width="100%" height="100%" style={{position:'absolute',inset:0}}>
            <path d={route} fill="none" stroke="#F6B94A" strokeWidth="5" opacity={.2} strokeDasharray="12 14"/>
            <path d={route} fill="none" stroke={C.line} strokeWidth="5" strokeLinecap="round"
              strokeDasharray={`${pathLength} ${pathLength}`} strokeDashoffset={dashOffset} opacity={routeOpacity}/>
            <circle cx={sx} cy={sy} r={15+4*pulse} fill={C.line} opacity={.16}/>
            <circle cx={sx} cy={sy} r="8" fill={C.line}/>
            <circle cx={ex} cy={ey} r="15" fill={C.cyan} opacity={.16+(.15*pulse)}/>
            <circle cx={ex} cy={ey} r="8" fill={C.cyan}/>
            {p>0.01 && <g>
              <circle cx={current.x} cy={current.y} r="18" fill={C.line} opacity=".18"/>
              <circle cx={current.x} cy={current.y} r="7" fill="#FFF4D8" stroke={C.line} strokeWidth="4"/>
            </g>}
          </svg>
          <div style={{position:'absolute',left:'59%',top:'48%',fontSize:26,fontWeight:700,textShadow:'0 3px 12px #000'}}>INDIA</div>
          <div style={{position:'absolute',left:'13%',top:'21%',fontSize:26,fontWeight:700,textShadow:'0 3px 12px #000'}}>USA</div>
        </div>
        <div style={{position:'absolute',left:95,bottom:72}}>
          <div style={{fontSize:16,letterSpacing:5,color:C.muted}}>FLIGHT PATH</div>
          <div style={{fontSize:38,fontWeight:700,marginTop:8}}>INDIA <span style={{color:C.line}}>→</span> AMERICA</div>
        </div>
        <div style={{position:'absolute',right:95,bottom:82,textAlign:'right',fontSize:17,color:C.muted,letterSpacing:2}}>
          <div>TRANS-CONTINENTAL</div><div style={{color:C.white,marginTop:8}}>ROUTE ANIMATION</div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};