"use client";

import { useParams, useRouter } from "next/navigation";
import { Header } from "@/components/header";
import { ProjectForm } from "@/components/project-form";
import { MOCK_PROJECTS, MOCK_FORMS } from "@/lib/mock-data";

export default function FormularioClient() {
  const params = useParams();
  const router = useRouter();
  const projectId = params.id as string;

  const allProjects = Object.values(MOCK_PROJECTS).flat();
  const project = allProjects.find((p) => p.id === projectId);
  const form = MOCK_FORMS[projectId];

  if (!project || !form) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-muted-foreground">Formulário não encontrado.</p>
      </div>
    );
  }

  return (
    <div>
      <Header
        title={project.name}
        subtitle="Formulário de Informações"
        backHref={`/projetos/${projectId}/checklist`}
        backLabel="Voltar ao Checklist"
      />
      <main className="p-4 sm:p-8">
        <div className="mb-6 border-b border-border">
          <nav className="flex space-x-8">
            <button
              className="px-1 py-2 font-semibold text-muted-foreground hover:text-primary"
              onClick={() =>
                router.push(`/projetos/${projectId}/checklist`)
              }
            >
              1. Checklist de Documentos
            </button>
            <button className="border-b-2 border-primary px-1 py-2 font-semibold text-primary">
              2. Formulário de Informações
            </button>
          </nav>
        </div>

        <div className="mx-auto max-w-5xl">
          <ProjectForm
            form={form}
            onSaved={() => {
              alert("Demo: Formulário salvo com sucesso!");
              router.push("/projetos");
            }}
          />
        </div>
      </main>
    </div>
  );
}
