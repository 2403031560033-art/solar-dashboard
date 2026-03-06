import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { mkTime, SLMS } from "../data/mockData";
import { Btn, Card, Dot } from "../components/ui/Atoms";

export default function SLMSView(){
  const td=mkTime();
  return(
    <div>
      <div style={{display:"flex",alignItems:"center",marginBottom:24}}>
        <div style={{fontSize:24,fontWeight:800,color:"#1e3a5f"}}>SLMS <span style={{color:"#94a3b8",fontWeight:500,fontSize:18}}>({SLMS.length})</span></div>
        <div style={{flex:1}}/><Btn v="primary">📥 Export</Btn>
      </div>
      <Card style={{marginBottom:20}}>
        <div style={{fontWeight:700,color:"#1e3a5f",marginBottom:14}}>Inverter Production</div>
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={td}>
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
      <Card style={{padding:0,overflow:"hidden"}}>
        <table style={{width:"100%",borderCollapse:"collapse"}}>
          <thead><tr style={{background:"#f0f6ff"}}>{["Device Name","# CT","Total Current","Last Updated"].map(h=><th key={h} style={{padding:"14px 20px",textAlign:"left",fontSize:13,fontWeight:700,color:"#64748b"}}>{h}</th>)}</tr></thead>
          <tbody>{SLMS.map((d,i)=>(
            <tr key={d.id} style={{borderTop:"1px solid #f1f5f9",background:i%2===0?"#fff":"#fafcff"}}>
              <td style={{padding:"14px 20px"}}><div style={{display:"flex",alignItems:"center",gap:10}}><Dot s={d.status}/><span style={{fontWeight:600,color:"#334155",fontSize:14}}>{d.name}</span></div></td>
              <td style={{padding:"14px 20px",color:"#64748b",fontSize:14}}>{d.ct}</td>
              <td style={{padding:"14px 20px",color:"#64748b",fontSize:14}}>{d.cur} Kwh</td>
              <td style={{padding:"14px 20px",color:"#94a3b8",fontSize:13}}>{d.at}</td>
            </tr>
          ))}</tbody>
        </table>
      </Card>
    </div>
  );
}
