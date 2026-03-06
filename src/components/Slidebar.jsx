import { useState } from "react";
import { ALERTS } from "../data/mockData";

const NAV=[{id:"dashboard",icon:"⊞",label:"Dashboard"},{id:"plants",icon:"🌱",label:"Plants"},{id:"inverters",icon:"⬛",label:"Inverters"},{id:"slms",icon:"⚡",label:"SLMS"},{id:"sensors",icon:"📡",label:"Sensors"},{id:"alerts",icon:"🔔",label:"Alerts"},{id:"export",icon:"📤",label:"Export"}];

export default function Sidebar({active,setActive,user,onProfile,onLogout}){
  const [pop,setPop]=useState(false);
  const init=(user?.email||"U").slice(0,2).toUpperCase();
  const criticalCount=ALERTS.filter(a=>!a.active&&a.sev==="critical").length;

  return(
    <div style={{width:64,background:"#fff",borderRight:"1px solid #e8edf5",display:"flex",flexDirection:"column",alignItems:"center",padding:"16px 0",gap:4,position:"fixed",top:0,left:0,bottom:0,zIndex:100}}>
      <div style={{width:42,height:42,background:"linear-gradient(135deg,#1d8cf8,#1560bd)",borderRadius:14,display:"flex",alignItems:"center",justifyContent:"center",fontSize:20,marginBottom:16,boxShadow:"0 4px 12px rgba(29,140,248,.3)"}}>☀️</div>
      {NAV.map(n=>(
        <button key={n.id} title={n.label} onClick={()=>setActive(n.id)}
          style={{width:44,height:44,border:"none",borderRadius:12,background:active===n.id?"#e0f0ff":"transparent",color:active===n.id?"#1d8cf8":"#94a3b8",fontSize:18,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",transition:"all .2s",position:"relative"}}>
          {n.icon}
          {n.id==="alerts"&&criticalCount>0&&<span style={{position:"absolute",top:6,right:6,width:14,height:14,background:"#ef4444",borderRadius:"50%",fontSize:9,color:"#fff",display:"flex",alignItems:"center",justifyContent:"center",fontWeight:700,border:"2px solid #fff"}}>{criticalCount}</span>}
        </button>
      ))}
      <div style={{flex:1}}/>

      {/* User avatar with popup */}
      <div style={{position:"relative",marginBottom:8}}>
        <button title={user?.email} onClick={()=>setPop(!pop)}
          style={{width:40,height:40,border:"2px solid #e0f0ff",borderRadius:"50%",background:"linear-gradient(135deg,#1d8cf8,#1560bd)",color:"#fff",fontSize:13,fontWeight:800,cursor:"pointer",fontFamily:"'Outfit',sans-serif"}}>
          {init}
        </button>

        {pop&&(
          <div style={{position:"absolute",bottom:"115%",left:"50%",transform:"translateX(-50%)",background:"#fff",border:"1px solid #e2e8f0",borderRadius:16,padding:16,width:230,boxShadow:"0 8px 32px rgba(0,0,0,.12)",zIndex:200}}>
            {/* Arrow */}
            <div style={{position:"absolute",bottom:-7,left:"50%",transform:"translateX(-50%) rotate(45deg)",width:12,height:12,background:"#fff",borderRight:"1px solid #e2e8f0",borderBottom:"1px solid #e2e8f0"}}/>
            <div style={{fontSize:12,color:"#94a3b8",marginBottom:3}}>Signed in as</div>
            <div style={{fontSize:13,fontWeight:700,color:"#1e3a5f",wordBreak:"break-all",marginBottom:14}}>{user?.email}</div>
            <button onClick={()=>{onProfile();setPop(false);}}
              style={{width:"100%",padding:"9px 0",border:"1px solid #e2e8f0",borderRadius:10,background:"#f8fafc",color:"#334155",fontWeight:600,fontSize:13,cursor:"pointer",marginBottom:8,fontFamily:"'Outfit',sans-serif"}}>
              👤 My Account
            </button>
            <button onClick={()=>{onLogout();setPop(false);}}
              style={{width:"100%",padding:"9px 0",border:"none",borderRadius:10,background:"linear-gradient(135deg,#fee2e2,#fecaca)",color:"#dc2626",fontWeight:700,fontSize:13,cursor:"pointer",fontFamily:"'Outfit',sans-serif"}}>
              🚪 Sign Out
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
