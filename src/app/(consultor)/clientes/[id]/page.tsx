import { CLIENT_IDS } from "@/lib/static-params";
import ClienteDetailClient from "./client";

export function generateStaticParams() {
  return CLIENT_IDS.map((id) => ({ id }));
}

export default function ClienteDetailPage() {
  return <ClienteDetailClient />;
}
