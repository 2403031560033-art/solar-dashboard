import { useState } from "react";
import { supabase } from "../lib/supabase";
import { useAuth } from "../context/AuthContext";
import { FInput } from "../components/ui/Atoms";

export default function AuthScreen({onDone}){
  const [mode,setMode]=useState("login");
  const [email,setEmail]=useState("");
  const [pass,setPass]=useState("");
  const [pass2,setPass2]=useState("");
  const [showP,setShowP]=useState(false);
  const [showP2,setShowP2]=useState(false);
  const [busy,setBusy]=useState(false);
  const [err,setErr]=useState("");
  const [ok,setOk]=useState("");
  const {signIn,signUp}=useAuth();

  const go=async()=>{
    setErr(""); setOk("");
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){setErr("Enter a valid email.");return;}
    if(mode!=="forgot"&&pass.length<6){setErr("Password must be at least 6 characters.");return;}
    if(mode==="signup"&&pass!==pass2){setErr("Passwords do not match.");return;}
    setBusy(true);
    try{
      if(mode==="login"){ await signIn(email,pass); onDone(); }
      else if(mode==="signup"){
        const d=await signUp(email,pass);
        if(d?.user&&!d?.access_token){setOk("✅ Check your email to confirm your account, then sign in.");setMode("login");}
        else onDone();
      }else{
        await supabase.auth.resetPassword(email);
        setOk("✅ Password reset email sent! Check your inbox.");
      }
    }catch(e){setErr(e.message||"Something went wrong.");}
    setBusy(false);
  };

  return(
    <div style={{minHeight:"100vh",background:"linear-gradient(135deg,#f0f6ff,#e8f4fd,#dbeafe)",display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"'Outfit',sans-serif",padding:20}}>
      <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800;900&display=swap" rel="stylesheet"/>
      <div style={{background:"#fff",borderRadius:28,padding:"48px 44px",width:"100%",maxWidth:460,boxShadow:"0 24px 80px rgba(29,140,248,.13)",border:"1px solid #e0f0ff"}}>
        {/* Logo */}
        <div style={{textAlign:"center",marginBottom:32}}>
          <div style={{display:"inline-flex",alignItems:"center",justifyContent:"center",width:60,height:60,background:"linear-gradient(135deg,#1d8cf8,#1560bd)",borderRadius:18,marginBottom:16,boxShadow:"0 8px 24px rgba(29,140,248,.3)",fontSize:26}}>☀️</div>
          <div style={{fontSize:13,fontWeight:600,color:"#94a3b8",letterSpacing:2,textTransform:"uppercase",marginBottom:6}}>Welcome to</div>
          <div style={{fontSize:30,fontWeight:900,color:"#1e3a5f"}}><span style={{color:"#1d8cf8"}}>Aalok</span> Solar</div>
          <div style={{fontSize:14,color:"#64748b",marginTop:4}}>Solar Monitoring Dashboard</div>
        </div>

        {/* Tabs */}
        {mode!=="forgot"&&(
          <div style={{display:"flex",background:"#f0f6ff",borderRadius:12,padding:4,marginBottom:28}}>
            {["login","signup"].map(m=>(
              <button key={m} onClick={()=>{setMode(m);setErr("");setOk("");}}
                style={{flex:1,height:40,border:"none",borderRadius:9,background:mode===m?"#fff":"transparent",color:mode===m?"#1d8cf8":"#64748b",fontWeight:700,fontSize:14,cursor:"pointer",boxShadow:mode===m?"0 2px 8px rgba(0,0,0,.08)":"none",transition:"all .2s",fontFamily:"'Outfit',sans-serif"}}>
                {m==="login"?"Sign In":"Sign Up"}
              </button>
            ))}
          </div>
        )}

        {err&&<div style={{background:"#fee2e2",border:"1px solid #fca5a5",borderRadius:10,padding:"10px 14px",marginBottom:18,fontSize:13,color:"#dc2626"}}>⚠️ {err}</div>}
        {ok&&<div style={{background:"#dcfce7",border:"1px solid #86efac",borderRadius:10,padding:"10px 14px",marginBottom:18,fontSize:13,color:"#16a34a"}}>{ok}</div>}

        <FInput label="Email Address" type="email" value={email} onChange={setEmail} placeholder="you@example.com"/>
        {mode!=="forgot"&&<FInput label="Password" type={showP?"text":"password"} value={pass} onChange={setPass} placeholder={mode==="signup"?"Min. 6 characters":"Your password"} right={showP?"🙈":"👁"} onRight={()=>setShowP(!showP)}/>}
        {mode==="signup"&&<FInput label="Confirm Password" type={showP2?"text":"password"} value={pass2} onChange={setPass2} placeholder="Re-enter password" right={showP2?"🙈":"👁"} onRight={()=>setShowP2(!showP2)}/>}

        {mode==="login"&&<div style={{textAlign:"right",marginTop:-12,marginBottom:20}}><button onClick={()=>{setMode("forgot");setErr("");setOk("");}} style={{background:"none",border:"none",color:"#1d8cf8",fontSize:13,fontWeight:600,cursor:"pointer",fontFamily:"'Outfit',sans-serif"}}>Forgot Password?</button></div>}

        <button onClick={go} disabled={busy} style={{width:"100%",height:52,background:busy?"#93c5fd":"linear-gradient(135deg,#1d8cf8,#1560bd)",color:"#fff",border:"none",borderRadius:14,fontSize:16,fontWeight:700,cursor:busy?"not-allowed":"pointer",transition:"all .2s",fontFamily:"'Outfit',sans-serif",boxShadow:"0 4px 16px rgba(29,140,248,.3)",marginBottom:16}}>
          {busy?"⏳ Please wait…":mode==="login"?"Sign In":mode==="signup"?"Create Account":"Send Reset Email"}
        </button>

        {mode==="forgot"&&<div style={{textAlign:"center"}}><button onClick={()=>{setMode("login");setErr("");setOk("");}} style={{background:"none",border:"none",color:"#1d8cf8",fontSize:13,fontWeight:600,cursor:"pointer",fontFamily:"'Outfit',sans-serif"}}>← Back to Sign In</button></div>}

        {/* Setup hint */}
        <div style={{marginTop:16,padding:"12px 16px",background:"#fffbeb",borderRadius:12,border:"1px dashed #fbbf24"}}>
          <div style={{fontSize:11,color:"#92400e",fontWeight:700,textTransform:"uppercase",letterSpacing:1,marginBottom:6}}>⚙️ Setup Required</div>
          <div style={{fontSize:12,color:"#78350f",lineHeight:1.6}}>Replace <code style={{background:"#fef3c7",padding:"1px 5px",borderRadius:4}}>SUPABASE_URL</code> and <code style={{background:"#fef3c7",padding:"1px 5px",borderRadius:4}}>SUPABASE_ANON_KEY</code> at the top of the file with your Supabase project credentials.</div>
        </div>
      </div>
    </div>
  );
}
