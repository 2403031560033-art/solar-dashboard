import { useState } from "react";
import { PLANTS, mkChart } from "../data/mockData";
import { Btn, Srch, Badge, MiniLine } from "../components/ui/Atoms";

export default function PlantsView({setView,setPlant}){
  const [q,setQ]=useState(""); const [vm,setVm]=useState("grid");
  const list=PLANTS.filter(p=>p.name.toLowerCase().includes(q.toLowerCase()));
  return(
    <div>
      <div style={{display:"flex",alignItems:"center",marginBottom:24}}>
        <div style={{fontSize:24,fontWeight:800,color:"#1e3a5f"}}>Plants <span style={{color:"#94a3b8",fontWeight:500,fontSize:18}}>({PLANTS.length})</span></div>
        <div style={{flex:1}}/>
        <div style={{display:"flex",gap:10,alignItems:"center"}}>
          <Btn v="outline">🔽 Filter</Btn>
          {["grid","list"].map(m=><button key={m} onClick={()=>setVm(m)} style={{width:36,height:36,borderRadius:8,border:"1px solid #e2e8f0",background:vm===m?"#1d8cf8":"#fff",color:vm===m?"#fff":"#64748b",cursor:"pointer",fontSize:14}}>{m==="grid"?"⊞":"☰"}</button>)}
          <Srch ph="Search Devices" value={q} onChange={setQ}/>
        </div>
      </div>
      <div style={{display:"grid",gridTemplateColumns:vm==="grid"?"repeat(auto-fill,minmax(280px,1fr))":"1fr",gap:16}}>
        {list.map(p=>(
          <div key={p.id} onClick={()=>{setPlant(p);setView("plant-detail");}}
            style={{border:"1px solid #e8edf5",borderRadius:16,padding:20,cursor:"pointer",background:"#fff",transition:"all .2s"}}
            onMouseEnter={e=>e.currentTarget.style.boxShadow="0 4px 20px rgba(29,140,248,.15)"}
            onMouseLeave={e=>e.currentTarget.style.boxShadow="none"}>
            <div style={{display:"flex",justifyContent:"space-between",marginBottom:6}}>
              <div style={{fontWeight:700,color:"#1d8cf8",fontSize:15}}>{p.name}</div><Badge s={p.status}/>
            </div>
            <div style={{fontSize:11,color:"#94a3b8",marginBottom:14}}>50 min ago</div>
            <div style={{display:"flex",gap:20,marginBottom:14}}>
              {[["Today",`${p.today}Kwh`],["Total",`${p.total}Kwh`],["Devices",p.devices]].map(([l,v])=>(
                <div key={l}><div style={{fontSize:10,color:"#94a3b8"}}>{l}</div><div style={{fontWeight:700,color:"#1d8cf8"}}>{v}</div></div>
              ))}
            </div>
            <MiniLine data={mkChart(12)}/>
          </div>
        ))}
      </div>
    </div>
  );
}
