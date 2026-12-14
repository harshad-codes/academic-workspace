import { Link } from "react-router-dom";
import { Compass } from "lucide-react";
import { EmptyState } from "../components/ui/EmptyState";
import { buttonClasses } from "../components/ui/Button";

export function NotFoundPage() {
  return (
    <EmptyState
      icon={Compass}
      title="Page not found"
      description="The page you were looking for does not exist in this workspace."
      action={
        <Link to="/" className={buttonClasses()}>
          Back to dashboard
        </Link>
      }
    />
  );
}
