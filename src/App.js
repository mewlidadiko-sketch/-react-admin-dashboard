import CssBaseline from "@mui/material/CssBaseline";
import { ColorModeContext, useMode } from "./theme";
import { ThemeProvider } from "@mui/material/styles";
import Topbar from "./scenes/global/Topbar";
import { Route, Routes } from "react-router-dom";
import Dashboard from "./scenes/dashboard";
import Sidebar from "./scenes/global/Sidebar";
import Team from "./scenes/team";
import Invoices from "./scenes/invoices/Invoices.jsx";
import Contacts from "./scenes/contacts/index.jsx";
import Bar from "./scenes/bar";
import Form from "./scenes/form";
import Line from "./scenes/line";
import lineChart from "./components/LineChart";
import Pie from "./scenes/pie";
import FAQ from "./scenes/faq";
import Geography from "./scenes/geo"
// import Calander from "./scenes/calander";
import Calendar from "./scenes/Calender";
import useMediaQuery from "@mui/material/useMediaQuery";
import { useState } from "react";
import BarChart from "./components/BarChart.jsx";
import PieChart from "./components/PieChart.jsx";
import LineChart from "./components/LineChart";
import Geo from "./scenes/geo";
function App() {
  const [theme, colorMode] = useMode();
  const isMobile = useMediaQuery("(max-width:900px)");
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  return (
    <ColorModeContext.Provider value={colorMode}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <div className="app">
          <Sidebar
            isMobile={isMobile}
            mobileOpen={mobileSidebarOpen}
            onMobileClose={() => setMobileSidebarOpen(false)}
          />
          <main className="content">
            <Topbar
              isMobile={isMobile}
              onMenuClick={() => setMobileSidebarOpen(true)}
              
            />
          
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/team" element={<Team />} />
              <Route path="/contacts" element={<Contacts />} />
              <Route path="/invoices" element={<Invoices />} />
              <Route path="/form" element={<Form />} />
              <Route path="/Calendar" element={<Calendar />} />
              <Route path="/faq" element={<FAQ />} />
              <Route path="/bar" element={<BarChart />} />
              <Route path="/pie" element={<PieChart />} />
              <Route path="/line" element={<LineChart />} />
              <Route path="/Geography" element={<Geography />} />
              {/* <Route path="/team" element={<Team />} />
              <Route path="/contacts" element={<Contacts />} />
              <Route path="/invoices" element={<Invoices />} />
              <Route path="/form" element={<Form />} />
              <Route path="/bar" element={<Bar />} />
              <Route path="/pie" element={<Pie />} />
              <Route path="/line" element={<Line />} />
              <Route path="/faq" element={<FAQ />} />
              <Route path="/geo" element={<Geography />} />
              <Route path="/calander" element={<Calander />} /> */}
            </Routes>
          </main>
        </div>
      </ThemeProvider>
    </ColorModeContext.Provider>
  );
}

export default App;
