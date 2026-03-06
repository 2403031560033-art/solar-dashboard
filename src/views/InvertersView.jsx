import { useState, useEffect } from "react";
import { INVERTERS } from "../data/mockData";
import { Btn, Srch, Card, Dot } from "../components/ui/Atoms";

export default function InvertersView({ searchQuery }){
  const [q,setQ]=useState("");
  
  // Update search when voice command provides searchQuery
  useEffect(() => {
    if (searchQuery) {
      setQ(searchQuery);
    }
  }, [searchQuery]);
  
  const list=INVERTERS.filter(d=>d.name.toLowerCase().includes(q.toLowerCase()));
  return(
    <div>
      <div style={{display:"flex",alignItems:"center",marginBottom:24}}>
        <div style={{fontSize:24,fontWeight:800,color:"#1e3a5f"}}>Inverters <span style={{color:"#94a3b8",fontWeight:500,fontSize:18}}>({INVERTERS.length})</span></div>
        <div style={{flex:1}}/><Btn v="outline" style={{marginRight:10}}>🔽 Filter</Btn><Srch ph="Search Devices" value={q} onChange={setQ}/>
      </div>
      <Card style={{padding:0,overflow:"hidden"}}>
        <table style={{width:"100%",borderCollapse:"collapse"}}>
          <thead><tr style={{background:"#f0f6ff"}}>{["Device Name","Today Generation","Total Generation","Last Updated"].map(h=><th key={h} style={{padding:"14px 20px",textAlign:"left",fontSize:13,fontWeight:700,color:"#64748b"}}>{h}</th>)}</tr></thead>
          <tbody>{list.map((d,i)=>(
            <tr key={d.id} style={{borderTop:"1px solid #f1f5f9",background:i%2===0?"#fff":"#fafcff"}}>
              <td style={{padding:"14px 20px"}}><div style={{display:"flex",alignItems:"center",gap:10}}><Dot s={d.status}/><span style={{fontWeight:600,color:"#334155",fontSize:14}}>{d.name}</span></div></td>
              <td style={{padding:"14px 20px",color:"#64748b",fontSize:14}}>{d.todayG} Kwh</td>
              <td style={{padding:"14px 20px",color:"#64748b",fontSize:14}}>{d.totalG} Kwh</td>
              <td style={{padding:"14px 20px",color:"#94a3b8",fontSize:13}}>{d.at}</td>
            </tr>
          ))}</tbody>
        </table>
      </Card>
    </div>
  );
}
