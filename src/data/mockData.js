export const PLANTS = [
  { id:1, name:"Dehgam Plant", status:"Active", today:"4567", total:"4567", devices:55, location:"Dehgam, Gujarat", type:"Rooftop", installed:"9/5/24", state:"Gujarat", city:"Dehgam" },
  { id:2, name:"Goa Shipyard Limited", status:"Active", today:"62", total:"50.45", devices:14, location:"Vaddem, Vasco Da Gama, Goa", type:"Rooftop", installed:"9/5/24", state:"Goa", city:"Goa" },
  { id:3, name:"Kutch Plant", status:"Alert", today:"3210", total:"3210", devices:40, location:"Kutch, Gujarat", type:"Ground Mount", installed:"1/3/24", state:"Gujarat", city:"Kutch" },
  { id:4, name:"Pune Solar Farm", status:"Partially Active", today:"1890", total:"1890", devices:30, location:"Pune, Maharashtra", type:"Rooftop", installed:"5/10/23", state:"Maharashtra", city:"Pune" },
  { id:5, name:"Chennai Plant", status:"Expired", today:"0", total:"9870", devices:25, location:"Chennai, Tamil Nadu", type:"Ground Mount", installed:"3/2/22", state:"Tamil Nadu", city:"Chennai" },
];

export const mkChart = (n=22) => Array.from({length:n},(_,i)=>({date:i+1,value:Math.floor(20+Math.random()*25),revenue:Math.floor(15+Math.random()*30)}));
export const mkTime = () => Array.from({length:12},(_,i)=>({time:`${String(i*2).padStart(2,"0")}:00`,s1:Math.floor(5+Math.sin(i*.5)*10+Math.random()*3),s2:Math.floor(4+Math.sin(i*.5+.3)*9+Math.random()*3),s3:Math.floor(3+Math.sin(i*.5+.6)*8+Math.random()*3)}));

export const DEVICES = Array.from({length:14},(_,i)=>({id:i+1,name:`SPS_INVERTER_${i+1}`,status:["Active","Active","Active","Alert","Active"][i%5],today:(70000+Math.floor(Math.random()*10000)).toLocaleString(),total:(40000000+Math.floor(Math.random()*5000000)).toLocaleString(),at:"Jan 10, 8:00 AM"}));
export const ALERTS = Array.from({length:25},(_,i)=>({id:i+1,name:["Grid issue","Overvoltage","Comm fault","Low generation","Temp alert"][i%5],plant:PLANTS[i%5].name,device:`Inverter ${(i%4)+1}`,sev:["critical","warning","critical","critical","warning"][i%5],time:"Jan 10, 8:00 AM",active:i%3!==0}));
export const SENSORS = Array.from({length:25},(_,i)=>({id:i+1,name:`Kutch Plant - Sensor ${i+1}`,status:["warning","active","active","error","active"][i%5],irr:(36000+Math.floor(Math.random()*1000)).toLocaleString(),totalIrr:(36000+Math.floor(Math.random()*1000)).toLocaleString(),temp:45,power:(36000+Math.floor(Math.random()*1000)).toLocaleString(),energy:(36000+Math.floor(Math.random()*1000)).toLocaleString(),at:"Jan 10, 8:00 AM"}));
export const INVERTERS = Array.from({length:25},(_,i)=>({id:i+1,name:`Kutch Plant - INV ${i+1}`,status:["warning","active","active","error","active"][i%5],todayG:(36000+Math.floor(Math.random()*1000)).toLocaleString(),totalG:(36000+Math.floor(Math.random()*1000)).toLocaleString(),at:"Jan 10, 8:00 AM"}));
export const SLMS = Array.from({length:25},(_,i)=>({id:i+1,name:`Kutch Plant - SLMS ${i+1}`,status:["warning","active","active","error","active"][i%5],ct:Math.floor(5+Math.random()*10),cur:(36000+Math.floor(Math.random()*1000)).toLocaleString(),at:"Jan 10, 8:00 AM"}));
