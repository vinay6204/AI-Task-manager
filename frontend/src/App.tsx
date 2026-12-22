import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import MainLayout from "./layouts/Mainlayout";
import Dashboard from "./pages/Dashboard";
import Tasks from "./pages/Tasks";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route index element={<Dashboard />} />

          <Route path="tasks" element={<Tasks />} />
          <Route path="kanban" element={<h1>Kanban</h1>} />
          <Route path="calendar" element={<h1>Calendar</h1>} />
          <Route path="ai-assistant" element={<h1>AI Assistant</h1>} />
          <Route path="analytics" element={<h1>Analytics</h1>} />
          <Route path="settings" element={<h1>Settings</h1>} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
