import { PROJECT_IDS } from "@/lib/static-params";
import ChecklistClient from "./client";

export function generateStaticParams() {
  return PROJECT_IDS.map((id) => ({ id }));
}

export default function ClienteChecklistPage() {
  return <ChecklistClient />;
}
