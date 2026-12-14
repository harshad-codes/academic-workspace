import { ClipboardCheck } from "lucide-react";
import { PlannedModule } from "../components/modules/PlannedModule";

export function ExamAssistantPage() {
  return (
    <PlannedModule
      icon={ClipboardCheck}
      moduleNumber={5}
      title="AI Examination Assistant"
      description="Prepare for examinations with mock papers, timed practice and feedback on your answers."
      capabilities={[
        "Mock papers assembled from subject units",
        "Timed practice sessions with saved attempts",
        "Answer evaluation with marking guidance",
        "Weak-topic reports to focus revision",
      ]}
      limitation="Answers are not evaluated in this build, and no mock papers are generated. The module is not connected to any model."
    />
  );
}
