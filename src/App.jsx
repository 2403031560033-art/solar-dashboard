import { useState, useEffect } from "react";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { PLANTS } from "./data/mockData";
import AuthScreen from "./views/AuthScreen";
import Slidebar from "./components/Slidebar";
import DashView from "./views/DashboardView";
import PlantsView from "./views/PlantView";
import PlantDetail from "./views/PlantDetail";
import InvertersView from "./views/InvertersView";
import SLMSView from "./views/SLMSView";
import SensorsView from "./views/SensorsView";
import AlertsView from "./views/AltersView";
import ExportView from "./views/ExportView";
import ProfileView from "./views/ProfileView";
import VoiceAssistant from "./components/VoiceAssistant";

export function AppShell(){
  const {user,signOut}=useAuth();
  const [view,setView]=useState("dashboard");
  const [plant,setPlant]=useState(PLANTS[1]);
  const [authed,setAuthed]=useState(false);
  const [inverterSearch,setInverterSearch]=useState("");

  useEffect(()=>{if(user)setAuthed(true);},[user]);

  // Loading state
  if(user===undefined){
    return(
      <div style={{minHeight:"100vh",display:"flex",alignItems:"center",justifyContent:"center",background:"#f4f8fd",fontFamily:"'Outfit',sans-serif"}}>
        <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800;900&display=swap" rel="stylesheet"/>
        <div style={{textAlign:"center"}}>
          <div style={{width:60,height:60,background:"linear-gradient(135deg,#1d8cf8,#1560bd)",borderRadius:18,margin:"0 auto 16px",display:"flex",alignItems:"center",justifyContent:"center",fontSize:24,boxShadow:"0 8px 24px rgba(29,140,248,.3)"}}>☀️</div>
          <div style={{fontSize:16,fontWeight:600,color:"#64748b"}}>Loading Aalok…</div>
        </div>
      </div>
    );
  }

  if(!user&&!authed){
    return <AuthScreen onDone={()=>setAuthed(true)}/>;
  }

  const navMap={dashboard:"dashboard",plants:"plants","plant-detail":"plants",inverters:"inverters",slms:"slms",sensors:"sensors",alerts:"alerts",export:"export",profile:"profile"};

  const doLogout=async()=>{
    await signOut();
    setAuthed(false);
    setView("dashboard");
  };

  return(
    <div style={{minHeight:"100vh",background:"#f4f8fd",fontFamily:"'Outfit',sans-serif",display:"flex"}}>
      <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800;900&display=swap" rel="stylesheet"/>
      <Slidebar active={navMap[view]||"dashboard"} setActive={setView} user={user} onProfile={()=>setView("profile")} onLogout={doLogout}/>
      <div style={{marginLeft:64,flex:1,padding:"28px 36px",overflowY:"auto",maxHeight:"100vh"}}>
        {/* Breadcrumb */}
        {view!=="dashboard"&&(
          <div style={{fontSize:12,color:"#94a3b8",marginBottom:8}}>
            <span style={{cursor:"pointer",color:"#1d8cf8"}} onClick={()=>setView("dashboard")}>Dashboard</span>
            {view==="plant-detail"&&<> / <span style={{cursor:"pointer",color:"#1d8cf8"}} onClick={()=>setView("plants")}>Plants</span> / {plant?.name}</>}
            {view!=="dashboard"&&view!=="plant-detail"&&<> / {view.charAt(0).toUpperCase()+view.slice(1)}</>}
          </div>
        )}
        {view==="dashboard"&&<DashView setView={setView} setPlant={setPlant} user={user}/>}
        {view==="plants"&&<PlantsView setView={setView} setPlant={setPlant}/>}
        {view==="plant-detail"&&<PlantDetail plant={plant}/>}
        {view==="inverters"&&<InvertersView searchQuery={inverterSearch}/>}
        {view==="slms"&&<SLMSView/>}
        {view==="sensors"&&<SensorsView/>}
        {view==="alerts"&&<AlertsView/>}
        {view==="export"&&<ExportView/>}
        {view==="profile"&&<ProfileView user={user} onLogout={doLogout}/>}
      </div>
      
      {/* Voice Assistant */}
      <VoiceAssistant 
        setView={setView} 
        onSearchInverter={setInverterSearch}
      />
    </div>
  );
}

export default function App(){
  return <AuthProvider><AppShell/></AuthProvider>;
}
