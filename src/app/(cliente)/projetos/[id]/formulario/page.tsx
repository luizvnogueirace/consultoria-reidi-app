import { PROJECT_IDS } from "@/lib/static-params";
import FormularioClient from "./client";

export function generateStaticParams() {
  return PROJECT_IDS.map((id) => ({ id }));
}

export default function ClienteFormularioPage() {
  return <FormularioClient />;
}
