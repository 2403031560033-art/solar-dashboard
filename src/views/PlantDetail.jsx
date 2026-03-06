import { useState } from "react";
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { mkTime, mkChart, DEVICES } from "../data/mockData";
import { SC } from "../utils/helpers";
import { Btn, Card, Dot } from "../components/ui/Atoms";

export default function PlantDetail({plant}){
  const [cm,setCm]=useState("Monthly"); const timeData=mkTime(); const cd=mkChart(22);
  if(!plant) return null;
  return(
    <div>
      <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:24}}>
        <div>
          <div style={{display:"flex",alignItems:"center",gap:8}}><Dot s={plant.status} size={10}/><span style={{fontSize:12,color:SC(plant.status),fontWeight:600}}>{plant.status}</span></div>
          <div style={{fontSize:24,fontWeight:800,color:"#1d8cf8"}}>{plant.name} <span style={{color:"#94a3b8",fontSize:18}}>▾</span></div>
        </div>
        <div style={{flex:1}}/>
        <Btn v="outline">🔔 Alerts</Btn><Btn v="primary">📥 Export</Btn>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr) 1fr 1fr 1fr",gap:16,marginBottom:20}}>
        {[["⚡",`${plant.today}Kwh`,"Today Energy"],["📅",`${plant.total}`,"Total Energy"],["🔋","50.45","Capacity"],["🌿","50.45","Co2 Reduced"]].map(([ic,v,l])=>(
          <Card key={l} style={{padding:16}}><div style={{fontSize:20,marginBottom:6}}>{ic}</div><div style={{fontSize:20,fontWeight:800,color:"#1d8cf8"}}>{v}</div><div style={{fontSize:11,color:"#64748b"}}>{l}</div></Card>
        ))}
        <Card style={{padding:16,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center"}}>
          <div style={{fontSize:12,fontWeight:700,color:"#1e3a5f",marginBottom:8}}>Generation Flow</div>
          <div style={{display:"flex",alignItems:"center",gap:6}}>
            <div style={{width:40,height:40,background:"#1e3a5f",borderRadius:8}}/>
            <div style={{display:"flex",gap:2}}>{[1,2,3,4].map(i=><div key={i} style={{width:4,height:2,background:"#93c5fd",borderRadius:2}}/>)}</div>
            <div style={{width:32,height:32,background:"#e0f0ff",borderRadius:6,display:"flex",alignItems:"center",justifyContent:"center",fontSize:14}}>🏠</div>
          </div>
        </Card>
        <Card style={{padding:16,background:"linear-gradient(135deg,#e0f2fe,#bfdbfe)"}}>
          <div style={{fontSize:12,fontWeight:700,color:"#1e3a5f"}}>Temperature</div>
          <div style={{fontSize:11,color:"#64748b"}}>10:00:54 AM</div>
          <div style={{fontSize:32,fontWeight:800,color:"#1e40af",marginTop:8}}>32°c ☀️</div>
        </Card>
        <div style={{display:"flex",flexDirection:"column",gap:10}}>
          <Card style={{padding:12,flex:1}}><div style={{fontSize:20,fontWeight:800,color:"#1d8cf8"}}>50%</div><div style={{fontSize:11,color:"#64748b"}}>PR</div></Card>
          <Card style={{padding:12,flex:1}}><div style={{fontSize:20,fontWeight:800,color:"#334155"}}>11</div><div style={{fontSize:11,color:"#64748b"}}>CUF</div></Card>
        </div>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:20,marginBottom:20}}>
        {["Revenue","Energy Generation"].map(t=>(
          <Card key={t}>
            <div style={{display:"flex",alignItems:"center",marginBottom:14}}>
              <div style={{fontWeight:700,color:"#1e3a5f"}}>{t}</div><div style={{flex:1}}/>
              {["Monthly","Yearly","Lifetime"].map(r=><button key={r} onClick={()=>setCm(r)} style={{padding:"4px 10px",borderRadius:6,border:"none",background:cm===r?"#1d8cf8":"none",color:cm===r?"#fff":"#94a3b8",fontSize:12,fontWeight:600,cursor:"pointer",fontFamily:"'Outfit',sans-serif"}}>{r}</button>)}
            </div>
            <ResponsiveContainer width="100%" height={160}>
              <BarChart data={cd} margin={{top:0,right:0,bottom:0,left:-20}}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false}/>
                <XAxis dataKey="date" tick={{fontSize:10,fill:"#94a3b8"}} axisLine={false} tickLine={false}/>
                <YAxis tick={{fontSize:10,fill:"#94a3b8"}} axisLine={false} tickLine={false}/>
                <Tooltip contentStyle={{borderRadius:10,border:"none",fontSize:12}}/>
                <Bar dataKey={t==="Revenue"?"revenue":"value"} fill="#93c5fd" radius={[4,4,0,0]} activeBar={{fill:"#1d8cf8"}}/>
              </BarChart>
            </ResponsiveContainer>
          </Card>
        ))}
      </div>
      <Card style={{marginBottom:20}}>
        <div style={{fontWeight:700,color:"#1e3a5f",marginBottom:14}}>Inverter Production</div>
        <ResponsiveContainer width="100%" height={180}>
          <LineChart data={timeData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9"/>
            <XAxis dataKey="time" tick={{fontSize:10,fill:"#94a3b8"}} axisLine={false} tickLine={false}/>
            <YAxis tick={{fontSize:10,fill:"#94a3b8"}} axisLine={false} tickLine={false}/>
            <Tooltip contentStyle={{borderRadius:10,border:"none",fontSize:12}}/>
            <Line type="monotone" dataKey="s1" stroke="#1d8cf8" strokeWidth={2} dot={false}/>
            <Line type="monotone" dataKey="s2" stroke="#60a5fa" strokeWidth={2} dot={false}/>
            <Line type="monotone" dataKey="s3" stroke="#93c5fd" strokeWidth={2} dot={false}/>
          </LineChart>
        </ResponsiveContainer>
      </Card>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(200px,1fr))",gap:14}}>
        {DEVICES.map(d=>(
          <Card key={d.id} style={{padding:14}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:6}}><span style={{fontSize:18,color:"#64748b"}}>⬛</span><Dot s={d.status}/></div>
            <div style={{fontWeight:700,color:"#1d8cf8",fontSize:13}}>{d.name}</div>
            <div style={{fontSize:11,color:"#94a3b8",marginBottom:10}}>{d.at}</div>
            <div style={{display:"flex",gap:12}}>
              <div><div style={{fontSize:10,color:"#94a3b8"}}>Today</div><div style={{fontWeight:700,color:"#1d8cf8",fontSize:12}}>{d.today} Kw</div></div>
              <div><div style={{fontSize:10,color:"#94a3b8"}}>Total</div><div style={{fontWeight:700,color:"#1d8cf8",fontSize:12}}>{d.total} Kw</div></div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
