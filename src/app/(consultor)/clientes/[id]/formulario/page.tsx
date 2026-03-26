import { CLIENT_IDS } from "@/lib/static-params";
import ConsultorFormClient from "./client";

export function generateStaticParams() {
  return CLIENT_IDS.map((id) => ({ id }));
}

export default function ConsultorFormPage() {
  return <ConsultorFormClient />;
}
