import { Sparkles } from "lucide-react";
import { PlannedModule } from "../components/modules/PlannedModule";

export function GeneratorPage() {
  return (
    <PlannedModule
      icon={Sparkles}
      moduleNumber={6}
      title="Smart Notes Generator"
      description="Generate structured, revision-ready notes from the material already stored in a subject."
      capabilities={[
        "Unit summaries generated from your own documents",
        "Consistent structure: definitions, concepts, examples",
        "Adjustable depth for quick revision or full detail",
        "Save generated notes back into the subject",
      ]}
      limitation="No language model is connected in this build, so no notes are generated. The page is a preview of the planned module only."
    />
  );
}
