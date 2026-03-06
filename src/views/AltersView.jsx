import { useState } from "react";
import { ALERTS, PLANTS } from "../data/mockData";
import { Srch, Card } from "../components/ui/Atoms";

export default function AlertsView(){
  const [f,setF]=useState("All Alerts"); const [q,setQ]=useState("");
  const list=ALERTS.filter(a=>{
    if(f==="Active"&&!a.active)return false;
    if(f==="Inactive"&&a.active)return false;
    return a.name.toLowerCase().includes(q.toLowerCase())||a.device.toLowerCase().includes(q.toLowerCase());
  });
  return(
    <div>
      <div style={{fontSize:24,fontWeight:800,color:"#1e3a5f",marginBottom:24}}>Alert <span style={{color:"#94a3b8",fontWeight:500,fontSize:18}}>({ALERTS.length})</span></div>
      <div style={{display:"flex",gap:12,flexWrap:"wrap",marginBottom:20}}>
        <select style={{height:40,border:"1px solid #e2e8f0",borderRadius:10,padding:"0 16px",fontSize:13,color:"#334155",background:"#fff",outline:"none",fontFamily:"'Outfit',sans-serif"}}>{PLANTS.map(p=><option key={p.id}>{p.name}</option>)}</select>
        <select style={{height:40,border:"1px solid #e2e8f0",borderRadius:10,padding:"0 16px",fontSize:13,color:"#334155",background:"#fff",outline:"none",fontFamily:"'Outfit',sans-serif"}}><option>All Devices</option></select>
        <div style={{display:"flex",border:"1px solid #e2e8f0",borderRadius:10,overflow:"hidden"}}>
          {["All Alerts","Active","Inactive"].map(x=><button key={x} onClick={()=>setF(x)} style={{padding:"0 16px",height:40,border:"none",background:f===x?"#1d8cf8":"#fff",color:f===x?"#fff":"#64748b",fontWeight:600,fontSize:13,cursor:"pointer",fontFamily:"'Outfit',sans-serif"}}>{x}</button>)}
        </div>
        <div style={{flex:1}}/><Srch ph="Alarm Name" value={q} onChange={setQ}/>
      </div>
      <Card style={{padding:0,overflow:"hidden"}}>
        <table style={{width:"100%",borderCollapse:"collapse"}}>
          <thead><tr style={{background:"#f0f6ff"}}>{["Alert Name","Plant Name","Device Name","Occurrence Time","Status"].map(h=><th key={h} style={{padding:"14px 20px",textAlign:"left",fontSize:13,fontWeight:700,color:"#64748b"}}>{h}</th>)}</tr></thead>
          <tbody>{list.map((a,i)=>(
            <tr key={a.id} style={{borderTop:"1px solid #f1f5f9",background:a.sev==="critical"&&!a.active?"#fff5f5":i%2===0?"#fff":"#fafcff"}}>
              <td style={{padding:"14px 20px"}}><div style={{display:"flex",alignItems:"center",gap:10}}><div style={{width:12,height:12,borderRadius:"50%",background:a.sev==="critical"?"#ef4444":"#f97316"}}/><span style={{fontWeight:a.active?400:700,color:"#334155",fontSize:14}}>{a.name}</span></div></td>
              <td style={{padding:"14px 20px",fontWeight:a.active?400:700,color:"#334155",fontSize:14}}>{a.plant}</td>
              <td style={{padding:"14px 20px",fontWeight:a.active?400:700,color:"#334155",fontSize:14}}>{a.device}</td>
              <td style={{padding:"14px 20px",fontWeight:a.active?400:700,color:"#334155",fontSize:13}}>{a.time}</td>
              <td style={{padding:"14px 20px"}}><span style={{fontSize:12,fontWeight:600,color:a.active?"#22c55e":"#ef4444",background:a.active?"#dcfce7":"#fee2e2",padding:"3px 10px",borderRadius:20}}>{a.active?"Active":"Inactive"}</span></td>
            </tr>
          ))}</tbody>
        </table>
      </Card>
    </div>
  );
}
