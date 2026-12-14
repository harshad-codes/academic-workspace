import { BrowserRouter, Route, Routes } from "react-router-dom";
import { AppShell } from "./components/layout/AppShell";
import { ToastProvider } from "./components/ui/Toast";
import { WorkspaceProvider } from "./lib/workspaceStore";
import { DashboardPage } from "./pages/DashboardPage";
import { SubjectsPage } from "./pages/SubjectsPage";
import { SubjectDetailPage } from "./pages/SubjectDetailPage";
import { DocumentsPage } from "./pages/DocumentsPage";
import { ScannerPage } from "./pages/ScannerPage";
import { GeneratorPage } from "./pages/GeneratorPage";
import { KnowledgeBasePage } from "./pages/KnowledgeBasePage";
import { StudyAssistantPage } from "./pages/StudyAssistantPage";
import { ExamAssistantPage } from "./pages/ExamAssistantPage";
import { SettingsPage } from "./pages/SettingsPage";
import { NotFoundPage } from "./pages/NotFoundPage";

export default function App() {
  return (
    <BrowserRouter>
      <WorkspaceProvider>
        <ToastProvider>
          <AppShell>
            <Routes>
              <Route path="/" element={<DashboardPage />} />
              <Route path="/subjects" element={<SubjectsPage />} />
              <Route path="/subjects/:id" element={<SubjectDetailPage />} />
              <Route path="/documents" element={<DocumentsPage />} />
              <Route path="/scanner" element={<ScannerPage />} />
              <Route path="/generator" element={<GeneratorPage />} />
              <Route path="/knowledge-base" element={<KnowledgeBasePage />} />
              <Route path="/study-assistant" element={<StudyAssistantPage />} />
              <Route path="/exam-assistant" element={<ExamAssistantPage />} />
              <Route path="/settings" element={<SettingsPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </AppShell>
        </ToastProvider>
      </WorkspaceProvider>
    </BrowserRouter>
  );
}
