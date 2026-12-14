import { ScanLine } from "lucide-react";
import { PlannedModule } from "../components/modules/PlannedModule";

export function ScannerPage() {
  return (
    <PlannedModule
      icon={ScanLine}
      moduleNumber={2}
      title="Smart Notes Scanner"
      description="Turn photographed handwritten notes into clean, searchable text attached to the right subject unit."
      capabilities={[
        "Capture pages with a phone camera or file upload",
        "Handwriting recognition that produces editable text",
        "Automatic subject and unit suggestions for each scan",
        "Review and correction before a scan is saved",
      ]}
      limitation="No scanning, OCR or handwriting recognition runs in this build. Uploading a page here would not produce any text."
    />
  );
}
