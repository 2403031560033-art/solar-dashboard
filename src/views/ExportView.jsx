import { useState } from "react";
import { PLANTS, DEVICES } from "../data/mockData";
import { Card, Srch, Btn } from "../components/ui/Atoms";

export default function ExportView(){
  const [sp,setSp]=useState(PLANTS[1]); const [sd,setSd]=useState(new Set([1,3,4,5]));
  const toggle=id=>{const n=new Set(sd);n.has(id)?n.delete(id):n.add(id);setSd(n);};
  return(
    <div>
      <div style={{fontSize:24,fontWeight:800,color:"#1e3a5f",marginBottom:24}}>Export</div>
      <div style={{display:"grid",gridTemplateColumns:"280px 1fr",gap:20}}>
        <Card>
          <div style={{fontWeight:700,color:"#1e3a5f",marginBottom:14}}>Select Plant</div>
          <Srch ph="Search Devices" value="" onChange={()=>{}}/>
          <div style={{marginTop:14,display:"flex",flexDirection:"column",gap:2}}>
            {PLANTS.map(p=>(
              <button key={p.id} onClick={()=>setSp(p)} style={{padding:"10px 14px",border:"none",borderRadius:8,background:sp?.id===p.id?"#e0f0ff":"transparent",color:sp?.id===p.id?"#1d8cf8":"#334155",fontWeight:sp?.id===p.id?700:400,textAlign:"left",cursor:"pointer",fontSize:14,fontFamily:"'Outfit',sans-serif"}}>
                {p.name}
              </button>
            ))}
          </div>
        </Card>
        <Card>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:16}}>
            <div style={{fontWeight:700,color:"#1e3a5f"}}>Select Device</div>
            <label style={{display:"flex",alignItems:"center",gap:6,fontSize:13,color:"#64748b",cursor:"pointer"}}><input type="checkbox" style={{width:16,height:16}}/>Select all</label>
          </div>
          <div style={{fontWeight:700,color:"#1e3a5f",marginBottom:8}}>{sp?.name}</div>
          <details open style={{marginBottom:16}}>
            <summary style={{fontSize:14,fontWeight:600,color:"#334155",cursor:"pointer",padding:"8px 0"}}>Inverter ▾</summary>
            <div style={{display:"grid",gridTemplateColumns:"repeat(6,1fr)",gap:10,paddingTop:10}}>
              {DEVICES.slice(0,18).map(d=>(
                <label key={d.id} style={{display:"flex",alignItems:"center",gap:6,fontSize:12,color:"#334155",cursor:"pointer"}}>
                  <input type="checkbox" checked={sd.has(d.id)} onChange={()=>toggle(d.id)} style={{width:14,height:14,accentColor:"#1d8cf8"}}/>Inverter {d.id}
                </label>
              ))}
            </div>
          </details>
          {["Weather Monitoring Sensor","Multi Functional Meter","Temperature Sensor"].map(s=>(
            <details key={s} style={{marginBottom:8}}><summary style={{fontSize:14,fontWeight:600,color:"#334155",cursor:"pointer",padding:"8px 0",borderTop:"1px solid #f1f5f9"}}>{s} ›</summary></details>
          ))}
          <div style={{display:"flex",justifyContent:"flex-end",marginTop:24}}>
            <Btn v="primary">📥 Export ({sd.size} selected)</Btn>
          </div>
        </Card>
      </div>
    </div>
  );
}
