import { LineChart, Line, ResponsiveContainer } from "recharts";
import { SC, SB } from "../../utils/helpers";

export const Dot=({s,size=10})=><span style={{display:"inline-block",width:size,height:size,borderRadius:"50%",background:SC(s),flexShrink:0}}/>;
export const Badge=({s})=><span style={{display:"inline-flex",alignItems:"center",gap:5,fontSize:12,fontWeight:600,color:SC(s),background:SB(s),padding:"2px 10px",borderRadius:20}}><Dot s={s} size={7}/>{s}</span>;
export const Card=({children,style={}})=><div style={{background:"#fff",borderRadius:16,border:"1px solid #e8edf5",padding:20,...style}}>{children}</div>;
export const BV={primary:{background:"linear-gradient(135deg,#1d8cf8,#1560bd)",color:"#fff",border:"none"},outline:{background:"#fff",color:"#1d8cf8",border:"1px solid #1d8cf8"},ghost:{background:"#f0f6ff",color:"#1d8cf8",border:"none"},danger:{background:"linear-gradient(135deg,#ef4444,#dc2626)",color:"#fff",border:"none"}};
export const Btn=({children,v="primary",onClick,style={},disabled=false})=><button onClick={onClick} disabled={disabled} style={{display:"inline-flex",alignItems:"center",gap:6,padding:"8px 18px",borderRadius:10,fontSize:13,fontWeight:600,cursor:disabled?"not-allowed":"pointer",opacity:disabled?.65:1,transition:"all .2s",fontFamily:"'Outfit',sans-serif",...BV[v],...style}}>{children}</button>;

export const FInput=({label,type="text",value,onChange,placeholder,err,right,onRight})=>(
  <div style={{marginBottom:20}}>
    {label&&<label style={{fontSize:13,fontWeight:600,color:"#1d8cf8",display:"block",marginBottom:8}}>{label}</label>}
    <div style={{position:"relative"}}>
      <input type={type} value={value} onChange={e=>onChange(e.target.value)} placeholder={placeholder}
        style={{width:"100%",height:48,border:`1px solid ${err?"#ef4444":"#e2e8f0"}`,borderRadius:12,padding:right?"0 44px 0 16px":"0 16px",fontSize:14,background:"#f8fafc",outline:"none",boxSizing:"border-box",color:"#334155",fontFamily:"'Outfit',sans-serif"}}/>
      {right&&<button onClick={onRight} type="button" style={{position:"absolute",right:14,top:"50%",transform:"translateY(-50%)",background:"none",border:"none",cursor:"pointer",fontSize:18,color:"#94a3b8"}}>{right}</button>}
    </div>
    {err&&<div style={{fontSize:12,color:"#ef4444",marginTop:4}}>{err}</div>}
  </div>
);

export const Srch=({ph,value,onChange})=>(
  <div style={{position:"relative",display:"inline-flex",alignItems:"center"}}>
    <span style={{position:"absolute",left:10,color:"#94a3b8",fontSize:14}}>🔍</span>
    <input value={value} onChange={e=>onChange(e.target.value)} placeholder={ph}
      style={{paddingLeft:32,paddingRight:12,height:36,border:"1px solid #e2e8f0",borderRadius:10,fontSize:13,color:"#334155",background:"#f8fafc",outline:"none",width:200,fontFamily:"'Outfit',sans-serif"}}/>
  </div>
);

export const MiniLine=({data})=>(
  <ResponsiveContainer width="100%" height={80}>
    <LineChart data={data} margin={{top:5,right:5,bottom:0,left:0}}>
      <Line type="monotone" dataKey="value" stroke="#1d8cf8" strokeWidth={2} dot={false}/>
    </LineChart>
  </ResponsiveContainer>
);

export const Gauge=({pct})=>{
  const segs=16;
  return(
    <div style={{position:"relative",width:160,height:90,margin:"0 auto"}}>
      <svg viewBox="0 0 160 90" style={{width:"100%",height:"100%"}}>
        {Array.from({length:segs},(_,i)=>{
          const a1=180+(i/segs)*180,a2=180+((i+1)/segs)*180;
          const r=60,ri=40,cx=80,cy=80;
          const pt=(a,rr)=>({x:cx+rr*Math.cos(a*Math.PI/180),y:cy+rr*Math.sin(a*Math.PI/180)});
          const A=pt(a1,r),B=pt(a2,r),C=pt(a2,ri),D=pt(a1,ri);
          const fill=i/segs<pct?(i<segs*.5?"#93c5fd":"#1d8cf8"):"#e2e8f0";
          return <path key={i} d={`M${A.x} ${A.y}A${r} ${r} 0 0 1 ${B.x} ${B.y}L${C.x} ${C.y}A${ri} ${ri} 0 0 0 ${D.x} ${D.y}Z`} fill={fill}/>;
        })}
      </svg>
      <div style={{position:"absolute",bottom:0,left:0,right:0,textAlign:"center"}}>
        <div style={{fontSize:20,fontWeight:800,color:"#1e40af"}}>{(pct*100).toFixed(2)}%</div>
        <div style={{fontSize:11,color:"#64748b"}}>Today's generation</div>
      </div>
    </div>
  );
};
