import { GraduationCap } from "lucide-react";
import { PlannedModule } from "../components/modules/PlannedModule";

export function StudyAssistantPage() {
  return (
    <PlannedModule
      icon={GraduationCap}
      moduleNumber={4}
      title="AI Study Assistant"
      description="A subject-aware study companion that answers questions using your own notes and documents."
      capabilities={[
        "Ask questions grounded in a chosen subject's material",
        "Step-by-step explanations for difficult concepts",
        "Practice questions generated per unit",
        "Suggested revision plans before assessments",
      ]}
      limitation="No assistant is connected in this build. Questions are not answered and no study plans are produced."
    />
  );
}
