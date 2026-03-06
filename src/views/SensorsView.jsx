import { useState } from "react";
import { SENSORS } from "../data/mockData";
import { Btn, Srch, Card, Dot } from "../components/ui/Atoms";

export default function SensorsView(){
  const [tab,setTab]=useState("MFM"); const [q,setQ]=useState("");
  const list=SENSORS.filter(s=>s.name.toLowerCase().includes(q.toLowerCase()));
  const cols={MFM:["Total Power","Total Energy","Import active energy","Export active energy"],WMS:["Temperature","Last Updated"],"Radiation Sensor":["Irradiance","Total Irradiance","Last Updated"]};
  return(
    <div>
      <div style={{display:"flex",alignItems:"center",marginBottom:24}}>
        <div style={{fontSize:24,fontWeight:800,color:"#1e3a5f"}}>Sensors <span style={{color:"#94a3b8",fontWeight:500,fontSize:18}}>({SENSORS.length})</span></div>
        <div style={{flex:1}}/><Btn v="outline" style={{marginRight:10}}>🔽 Filter</Btn><Srch ph="Search Devices" value={q} onChange={setQ}/>
      </div>
      <div style={{display:"flex",gap:8,marginBottom:20}}>
        {["MFM","WMS","Radiation Sensor"].map(t=><button key={t} onClick={()=>setTab(t)} style={{padding:"8px 20px",borderRadius:10,border:"none",background:tab===t?"#1d8cf8":"#f0f6ff",color:tab===t?"#fff":"#64748b",fontWeight:600,fontSize:13,cursor:"pointer",fontFamily:"'Outfit',sans-serif"}}>{t}</button>)}
      </div>
      <Card style={{padding:0,overflow:"hidden"}}>
        <table style={{width:"100%",borderCollapse:"collapse"}}>
          <thead><tr style={{background:"#f0f6ff"}}><th style={{padding:"14px 20px",textAlign:"left",fontSize:13,fontWeight:700,color:"#64748b"}}>Device Name</th>{cols[tab].map(h=><th key={h} style={{padding:"14px 20px",textAlign:"left",fontSize:13,fontWeight:700,color:"#64748b"}}>{h}</th>)}</tr></thead>
          <tbody>{list.map((s,i)=>(
            <tr key={s.id} style={{borderTop:"1px solid #f1f5f9",background:i%2===0?"#fff":"#fafcff"}}>
              <td style={{padding:"14px 20px"}}><div style={{display:"flex",alignItems:"center",gap:10}}><Dot s={s.status}/><span style={{fontWeight:600,color:"#334155",fontSize:14}}>{s.name}</span></div></td>
              {tab==="MFM"&&<><td style={{padding:"14px 20px",color:"#64748b",fontSize:14}}>{s.power} Kwh</td><td style={{padding:"14px 20px",color:"#64748b",fontSize:14}}>{s.energy} Kwh</td><td style={{padding:"14px 20px",color:"#64748b",fontSize:14}}>{s.irr} Kwh</td><td style={{padding:"14px 20px",color:"#94a3b8",fontSize:13}}>{s.at}</td></>}
              {tab==="WMS"&&<><td style={{padding:"14px 20px",color:"#64748b",fontSize:14}}>{s.temp} c</td><td style={{padding:"14px 20px",color:"#94a3b8",fontSize:13}}>{s.at}</td></>}
              {tab==="Radiation Sensor"&&<><td style={{padding:"14px 20px",color:"#64748b",fontSize:14}}>{s.irr} Kwh</td><td style={{padding:"14px 20px",color:"#64748b",fontSize:14}}>{s.totalIrr} Kwh</td><td style={{padding:"14px 20px",color:"#94a3b8",fontSize:13}}>{s.at}</td></>}
            </tr>
          ))}</tbody>
        </table>
      </Card>
    </div>
  );
}
