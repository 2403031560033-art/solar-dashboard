import { useState } from "react";
import { Card, Btn } from "../components/ui/Atoms";

export default function ProfileView({user,onLogout}){
  const [confirm,setConfirm]=useState(false);
  const [busy,setBusy]=useState(false);
  const joined=user?.created_at?new Date(user.created_at).toLocaleDateString("en-IN",{year:"numeric",month:"long",day:"numeric"}):"N/A";
  const lastIn=user?.last_sign_in_at?new Date(user.last_sign_in_at).toLocaleString("en-IN"):"N/A";
  const doLogout=async()=>{setBusy(true);await onLogout();};

  return(
    <div style={{maxWidth:620}}>
      <div style={{fontSize:24,fontWeight:800,color:"#1e3a5f",marginBottom:24}}>My Account</div>
      <Card style={{marginBottom:20}}>
        <div style={{display:"flex",alignItems:"center",gap:20,marginBottom:24}}>
          <div style={{width:72,height:72,borderRadius:"50%",background:"linear-gradient(135deg,#1d8cf8,#1560bd)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:26,fontWeight:900,color:"#fff",boxShadow:"0 6px 20px rgba(29,140,248,.3)"}}>
            {(user?.email||"U").slice(0,2).toUpperCase()}
          </div>
          <div>
            <div style={{fontSize:20,fontWeight:800,color:"#1e3a5f"}}>{user?.email?.split("@")[0]||"User"}</div>
            <div style={{fontSize:14,color:"#64748b",marginTop:2}}>{user?.email}</div>
            <span style={{fontSize:12,fontWeight:600,color:"#22c55e",background:"#dcfce7",padding:"3px 12px",borderRadius:20,marginTop:8,display:"inline-block"}}>✓ Verified</span>
          </div>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14}}>
          {[["Email",user?.email||"N/A"],["User ID",(user?.id||"N/A").slice(0,20)+"…"],["Joined",joined],["Last Sign In",lastIn]].map(([k,v])=>(
            <div key={k} style={{background:"#f8fafc",borderRadius:12,padding:14}}>
              <div style={{fontSize:11,color:"#94a3b8",fontWeight:600,textTransform:"uppercase",letterSpacing:.5,marginBottom:4}}>{k}</div>
              <div style={{fontSize:13,fontWeight:600,color:"#334155",wordBreak:"break-all"}}>{v}</div>
            </div>
          ))}
        </div>
      </Card>

      <Card style={{marginBottom:20}}>
        <div style={{fontWeight:700,color:"#1e3a5f",marginBottom:12}}>Session</div>
        <div style={{display:"flex",alignItems:"center",gap:10}}>
          <div style={{width:10,height:10,borderRadius:"50%",background:"#22c55e"}}/>
          <span style={{fontSize:14,color:"#334155",fontWeight:500}}>Active session on this device</span>
        </div>
        <div style={{fontSize:12,color:"#94a3b8",marginTop:6}}>Provider: {user?.app_metadata?.provider||"email"} · Role: {user?.role||"authenticated"}</div>
      </Card>

      <Card style={{border:"1px solid #fecaca"}}>
        <div style={{fontWeight:700,color:"#dc2626",marginBottom:8}}>⚠️ Sign Out</div>
        <div style={{fontSize:13,color:"#64748b",marginBottom:16}}>You will be signed out and returned to the login screen.</div>
        {!confirm
          ?<Btn v="danger" onClick={()=>setConfirm(true)}>🚪 Sign Out of Aalok</Btn>
          :<div style={{display:"flex",gap:10,alignItems:"center"}}>
            <span style={{fontSize:14,color:"#64748b"}}>Are you sure?</span>
            <Btn v="danger" onClick={doLogout} disabled={busy}>{busy?"Signing out…":"Yes, Sign Out"}</Btn>
            <Btn v="outline" onClick={()=>setConfirm(false)}>Cancel</Btn>
          </div>
        }
      </Card>
    </div>
  );
}
