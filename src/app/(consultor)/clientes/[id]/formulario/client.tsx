"use client";

import { useParams, useRouter } from "next/navigation";
import { Header } from "@/components/header";
import { ProjectForm } from "@/components/project-form";
import { MOCK_PROJECTS, MOCK_FORMS } from "@/lib/mock-data";

export default function ConsultorFormClient() {
  const params = useParams();
  const router = useRouter();
  const clientId = params.id as string;

  const projects = MOCK_PROJECTS[clientId] ?? [];
  const form = projects[0] ? MOCK_FORMS[projects[0].id] : null;

  if (!form) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-muted-foreground">Formulário não encontrado.</p>
      </div>
    );
  }

  return (
    <div>
      <Header
        title="Editando Formulário"
        backHref={`/clientes/${clientId}`}
        backLabel="Voltar"
      />
      <main className="mx-auto max-w-5xl p-4 sm:p-8">
        <ProjectForm
          form={form}
          onSaved={() => router.push(`/clientes/${clientId}`)}
        />
      </main>
    </div>
  );
}
