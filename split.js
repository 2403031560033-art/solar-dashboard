const fs = require("fs");
const path = require("path");

const srcFile = "aalok-solar-dashboard (1).jsx";
const content = fs.readFileSync(srcFile, "utf-8");

const sections = [
    { name: "Supabase Client", dir: "src/lib", file: "supabase.js" },
    { name: "Auth Context", dir: "src/context", file: "AuthContext.jsx" },
    { name: "Mock Data", dir: "src/data", file: "mockData.js" },
    { name: "Helpers", dir: "src/utils", file: "helpers.js" },
    { name: "UI Atoms", dir: "src/components/ui", file: "Atoms.jsx" },
    { name: "Auth Screen", dir: "src/views", file: "AuthScreen.jsx" },
    { name: "Sidebar", dir: "src/components", file: "Sidebar.jsx" },
    { name: "Profile View", dir: "src/views", file: "ProfileView.jsx" },
    { name: "Dashboard View", dir: "src/views", file: "DashboardView.jsx" },
    { name: "Plants List", dir: "src/views", file: "PlantsView.jsx" },
    { name: "Plant Detail", dir: "src/views", file: "PlantDetail.jsx" },
    { name: "Inverters", dir: "src/views", file: "InvertersView.jsx" },
    { name: "SLMS", dir: "src/views", file: "SLMSView.jsx" },
    { name: "Sensors", dir: "src/views", file: "SensorsView.jsx" },
    { name: "Alerts", dir: "src/views", file: "AlertsView.jsx" },
    { name: "Export", dir: "src/views", file: "ExportView.jsx" },
    { name: "App Shell", dir: "src", file: "App.jsx" }
];

// Helper to make directories
sections.forEach(s => {
    fs.mkdirSync(s.dir, { recursive: true });
});

let remaining = content;

sections.forEach((s, idx) => {
    let startMatch = new RegExp(`// ─── ${s.name} ─+`).exec(remaining);
    if (!startMatch) {
        console.log("Could not find", s.name);
        return;
    }

    let startIndex = startMatch.index;
    let endMatch = -1;
    if (idx < sections.length - 1) {
        let nextS = sections[idx + 1];
        let nextMatch = new RegExp(`// ─── ${nextS.name} ─+`).exec(remaining);
        if (nextMatch) {
            endMatch = nextMatch.index;
        }
    }

    let chunk = "";
    if (endMatch !== -1) {
        chunk = remaining.substring(startIndex, endMatch);
    } else {
        chunk = remaining.substring(startIndex);
    }

    // Modify chunk lines
    let lines = chunk.split("\n");
    let newLines = [];

    lines.forEach(line => {
        // Exclude the section comment line
        if (line.startsWith("// ───")) return;

        // Exclude `import { ... } from "react";` and `import { ... } from "recharts";` that might be at the top of the whole file. They will belong to App Shell if it was from the very top, wait. At the very top, before Supabase Client, there are imports. We can just ignore them during chunking since the first chunk boundary is `Supabase Client`. 

        // Add export to consts, lets, functions if they are at top level
        // For mockData
        if (s.name === "Mock Data" || s.name === "Helpers" || s.name === "UI Atoms") {
            if (line.startsWith("const ") && !line.startsWith("const segs")) line = "export " + line;
        }
        if (s.name === "Supabase Client") {
            if (line.startsWith("const supabase")) line = "export " + line;
        }
        if (s.name === "Auth Context") {
            if (line.startsWith("const AuthCtx")) line = "export " + line;
            if (line.startsWith("const useAuth")) line = "export " + line;
            if (line.startsWith("function AuthProvider")) line = "export " + line;
        }
        if (["Sidebar", "Auth Screen", "Profile View", "Dashboard View", "Plants List", "Plant Detail", "Inverters", "SLMS", "Sensors", "Alerts", "Export"].includes(s.name)) {
            if (line.startsWith("function ")) line = "export default " + line;
        }
        if (s.name === "App Shell") {
            if (line.startsWith("function AppShell")) line = "export " + line;
        }

        newLines.push(line);
    });

    s.code = newLines.join("\n");
});

// Now define imports
function addImports(name) {
    if (name === "Auth Context") return `import { useState, useEffect, createContext, useContext } from "react";\nimport { supabase } from "../lib/supabase";\n`;
    if (name === "UI Atoms") return `import { LineChart, Line, ResponsiveContainer } from "recharts";\nimport { SC, SB } from "../../utils/helpers";\n`;
    if (name === "Sidebar") return `import { useState } from "react";\nimport { ALERTS } from "../data/mockData";\n`;
    if (name === "Auth Screen") return `import { useState } from "react";\nimport { supabase } from "../lib/supabase";\nimport { useAuth } from "../context/AuthContext";\nimport { FInput } from "../components/ui/Atoms";\n`;
    if (name === "Profile View") return `import { useState } from "react";\nimport { Card, Btn } from "../components/ui/Atoms";\n`;
    if (name === "Dashboard View") return `import { useState } from "react";\nimport { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";\nimport { PLANTS, mkChart } from "../data/mockData";\nimport { SC } from "../utils/helpers";\nimport { Card, Gauge, Badge, MiniLine, Srch } from "../components/ui/Atoms";\n`;
    if (name === "Plants List") return `import { useState } from "react";\nimport { PLANTS, mkChart } from "../data/mockData";\nimport { Btn, Srch, Badge, MiniLine } from "../components/ui/Atoms";\n`;
    if (name === "Plant Detail") return `import { useState } from "react";\nimport { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";\nimport { mkTime, mkChart, DEVICES } from "../data/mockData";\nimport { SC } from "../utils/helpers";\nimport { Btn, Card, Dot } from "../components/ui/Atoms";\n`;
    if (name === "Inverters") return `import { useState } from "react";\nimport { INVERTERS } from "../data/mockData";\nimport { Btn, Srch, Card, Dot } from "../components/ui/Atoms";\n`;
    if (name === "SLMS") return `import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";\nimport { mkTime, SLMS } from "../data/mockData";\nimport { Btn, Card, Dot } from "../components/ui/Atoms";\n`;
    if (name === "Sensors") return `import { useState } from "react";\nimport { SENSORS } from "../data/mockData";\nimport { Btn, Srch, Card, Dot } from "../components/ui/Atoms";\n`;
    if (name === "Alerts") return `import { useState } from "react";\nimport { ALERTS, PLANTS } from "../data/mockData";\nimport { Srch, Card } from "../components/ui/Atoms";\n`;
    if (name === "Export") return `import { useState } from "react";\nimport { PLANTS, DEVICES } from "../data/mockData";\nimport { Card, Srch, Btn } from "../components/ui/Atoms";\n`;
    if (name === "App Shell") return `import { useState, useEffect } from "react";\nimport { AuthProvider, useAuth } from "./context/AuthContext";\nimport { PLANTS } from "./data/mockData";\nimport AuthScreen from "./views/AuthScreen";\nimport Sidebar from "./components/Sidebar";\nimport DashView from "./views/DashboardView";\nimport PlantsView from "./views/PlantsView";\nimport PlantDetail from "./views/PlantDetail";\nimport InvertersView from "./views/InvertersView";\nimport SLMSView from "./views/SLMSView";\nimport SensorsView from "./views/SensorsView";\nimport AlertsView from "./views/AlertsView";\nimport ExportView from "./views/ExportView";\nimport ProfileView from "./views/ProfileView";\n`;
    return "";
}

sections.forEach(s => {
    let finalCode = addImports(s.name) + "\n" + s.code;
    fs.writeFileSync(path.join(s.dir, s.file), finalCode.trim() + "\n");
    console.log("Written", s.file);
});
console.log("Done");
