import { useState } from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { PLANTS, mkChart } from "../data/mockData";
import { SC } from "../utils/helpers";
import { Card, Gauge, Badge, MiniLine, Srch } from "../components/ui/Atoms";

export default function DashView({setView,setPlant,user}){
  const [cMode,setCMode]=useState("Energy Generation");
  const [tRange,setTRange]=useState("Monthly");
  const chartData=mkChart(22);
  const name=(user?.email||"User").split("@")[0];

  return(
    <div>
      <div style={{marginBottom:24}}>
        <div style={{fontSize:15,color:"#64748b",fontWeight:500}}>Namaste, {name}!</div>
        <div style={{fontSize:26,fontWeight:800,color:"#1e3a5f"}}>Solar Performance Overview</div>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"340px 1fr 200px",gap:20,marginBottom:20}}>
        {/* Production card */}
        <Card>
          <div style={{fontWeight:700,color:"#1e3a5f",marginBottom:12}}>Total Energy Production</div>
          <Gauge pct={0.5075}/>
          <div style={{textAlign:"center",fontSize:15,fontWeight:700,color:"#1e40af",marginTop:-4}}>20 kWh</div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginTop:16}}>
            {[["Total Production","42.8 kWh"],["Total Capacity","42.8 kWh"]].map(([l,v])=>(
              <div key={l} style={{background:"#f0f6ff",borderRadius:12,padding:12}}>
                <div style={{fontSize:11,color:"#64748b"}}>{l}</div>
                <div style={{fontSize:16,fontWeight:800,color:"#1d8cf8"}}>{v}</div>
              </div>
            ))}
          </div>
          <div style={{marginTop:16}}>
            <div style={{fontWeight:700,color:"#1e3a5f",marginBottom:10}}>Total Devices</div>
            <div style={{display:"flex",height:12,borderRadius:6,overflow:"hidden",gap:2}}>
              {[[5,"#1e40af"],[1,"#3b82f6"],[2,"#60a5fa"],[4,"#93c5fd"]].map(([v,c],i,a)=>(
                <div key={i} style={{flex:v,background:c,borderRadius:i===0?"6px 0 0 6px":i===a.length-1?"0 6px 6px 0":0}}/>
              ))}
            </div>
            <div style={{display:"flex",gap:12,marginTop:8,flexWrap:"wrap"}}>
              {[["MFM",5,"#1e40af"],["WFM",1,"#3b82f6"],["SLMS",2,"#60a5fa"],["Inv",4,"#93c5fd"]].map(([n,v,c])=>(
                <div key={n} style={{display:"flex",alignItems:"center",gap:4,fontSize:11,color:"#64748b"}}>
                  <span style={{width:8,height:8,borderRadius:2,background:c,display:"inline-block"}}/>{n} – {v}
                </div>
              ))}
            </div>
          </div>
        </Card>

        {/* Center: Plants status + chart */}
        <div style={{display:"flex",flexDirection:"column",gap:16}}>
          <Card style={{padding:16}}>
            <div style={{fontWeight:700,color:"#1e3a5f",marginBottom:10}}>Plants Status</div>
            <div style={{display:"flex",gap:20}}>
              <div>
                <div style={{fontSize:28,fontWeight:800,color:"#334155"}}>45</div>
                <div style={{fontSize:11,color:"#64748b"}}>Total Plants</div>
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"6px 20px",marginTop:10}}>
                  {[["30","Active","#22c55e"],["10","Alert","#f97316"],["10","Partially Active","#eab308"],["10","Expired","#ef4444"]].map(([n,l,c])=>(
                    <div key={l}><span style={{fontSize:20,fontWeight:800,color:c}}>{n}</span><div style={{fontSize:10,color:c}}>{l}</div></div>
                  ))}
                </div>
              </div>
              <div style={{flex:1,background:"#f0f6ff",borderRadius:12,height:110,position:"relative",overflow:"hidden",display:"flex",alignItems:"center",justifyContent:"center"}}>
                <span style={{fontSize:11,color:"#94a3b8"}}>India Plants Map</span>
                {PLANTS.map((p,i)=>(
                  <div key={p.id} onClick={()=>{setPlant(p);setView("plant-detail");}}
                    style={{position:"absolute",width:12,height:12,borderRadius:"50%",background:SC(p.status),border:"2px solid #fff",cursor:"pointer",boxShadow:`0 0 6px ${SC(p.status)}`,left:`${18+i*15}%`,top:`${25+(i%3)*20}%`}} title={p.name}/>
                ))}
              </div>
            </div>
          </Card>
          <Card style={{padding:16}}>
            <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:12}}>
              {["Energy Generation","Revenue"].map(m=>(
                <button key={m} onClick={()=>setCMode(m)} style={{padding:"6px 14px",borderRadius:8,border:"none",background:cMode===m?"#1d8cf8":"#f0f6ff",color:cMode===m?"#fff":"#64748b",fontWeight:600,fontSize:13,cursor:"pointer",fontFamily:"'Outfit',sans-serif"}}>{m}</button>
              ))}
              <div style={{flex:1}}/>
              {["Monthly","Yearly"].map(t=>(
                <button key={t} onClick={()=>setTRange(t)} style={{padding:"4px 10px",borderRadius:6,border:"none",background:"none",color:tRange===t?"#1d8cf8":"#94a3b8",fontWeight:600,fontSize:12,cursor:"pointer",fontFamily:"'Outfit',sans-serif"}}>{t}</button>
              ))}
            </div>
            <ResponsiveContainer width="100%" height={140}>
              <BarChart data={chartData} margin={{top:0,right:0,bottom:0,left:-20}}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false}/>
                <XAxis dataKey="date" tick={{fontSize:10,fill:"#94a3b8"}} axisLine={false} tickLine={false}/>
                <YAxis tick={{fontSize:10,fill:"#94a3b8"}} axisLine={false} tickLine={false}/>
                <Tooltip contentStyle={{borderRadius:10,border:"none",fontSize:12}}/>
                <Bar dataKey={cMode==="Revenue"?"revenue":"value"} fill="#93c5fd" radius={[4,4,0,0]} activeBar={{fill:"#1d8cf8"}}/>
              </BarChart>
            </ResponsiveContainer>
          </Card>
        </div>

        {/* Net Zero */}
        <Card style={{background:"linear-gradient(160deg,#e0f2fe,#dbeafe)"}}>
          <div style={{fontWeight:700,color:"#1e3a5f",marginBottom:16}}>Net Zero Footprint</div>
          <div style={{fontSize:12,color:"#64748b",marginBottom:4}}>🌿 CO₂ Reduced</div>
          <div style={{fontSize:28,fontWeight:800,color:"#1d8cf8",marginBottom:16}}>1.03k<span style={{fontSize:12,fontWeight:500}}>T</span></div>
          {[["Coal Saved","1.4 T","#334155"],["Trees Eq.","2.1k","#22c55e"]].map(([l,v,c])=>(
            <div key={l} style={{background:"#fff",borderRadius:12,padding:"12px 16px",marginBottom:10}}>
              <div style={{fontSize:11,color:"#64748b"}}>{l}</div>
              <div style={{fontSize:22,fontWeight:800,color:c}}>{v}</div>
            </div>
          ))}
        </Card>
      </div>

      {/* Plants grid */}
      <Card>
        <div style={{display:"flex",alignItems:"center",marginBottom:16}}>
          <div style={{fontSize:18,fontWeight:800,color:"#1e3a5f"}}>Plants Details</div>
          <div style={{flex:1}}/>
          <Srch ph="Search Plants" value="" onChange={()=>{}}/>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(240px,1fr))",gap:16}}>
          {PLANTS.map(p=>(
            <div key={p.id} onClick={()=>{setPlant(p);setView("plant-detail");}}
              style={{border:"1px solid #e8edf5",borderRadius:14,padding:16,cursor:"pointer",transition:"all .2s"}}
              onMouseEnter={e=>e.currentTarget.style.boxShadow="0 4px 20px rgba(29,140,248,.15)"}
              onMouseLeave={e=>e.currentTarget.style.boxShadow="none"}>
              <div style={{display:"flex",justifyContent:"space-between",marginBottom:8}}>
                <div style={{fontWeight:700,color:"#1e3a5f",fontSize:14}}>{p.name}</div>
                <Badge s={p.status}/>
              </div>
              <div style={{fontSize:11,color:"#94a3b8",marginBottom:12}}>50 min ago</div>
              <div style={{display:"flex",gap:16,marginBottom:12}}>
                {[["Today",`${p.today}Kwh`],["Total",`${p.total}Kwh`],["Devices",p.devices]].map(([l,v])=>(
                  <div key={l}><div style={{fontSize:10,color:"#94a3b8"}}>{l}</div><div style={{fontWeight:700,color:"#1d8cf8",fontSize:13}}>{v}</div></div>
                ))}
              </div>
              <MiniLine data={mkChart(12)}/>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
