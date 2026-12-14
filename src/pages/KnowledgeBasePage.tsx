import { Library } from "lucide-react";
import { PlannedModule } from "../components/modules/PlannedModule";

export function KnowledgeBasePage() {
  return (
    <PlannedModule
      icon={Library}
      moduleNumber={3}
      title="Academic Knowledge Base"
      description="A subject-linked index of your notes and documents, searchable across the whole degree."
      capabilities={[
        "Index notes and documents per subject and unit",
        "Full-text search across all your material",
        "Concept links that connect topics between subjects",
        "Source references on every result",
      ]}
      limitation="No retrieval index exists yet in this build. Searching the knowledge base is not available."
    />
  );
}
