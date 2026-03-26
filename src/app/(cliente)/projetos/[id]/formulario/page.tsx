"use client";

import { useEffect, useState, useCallback } from "react";
import { useParams, useRouter } from "next/navigation";
import { Header } from "@/components/header";
import { ProjectForm } from "@/components/project-form";
import { createClient } from "@/lib/supabase/client";
import type { ProjectForm as ProjectFormType, Project } from "@/types";

export default function ClienteFormularioPage() {
  const params = useParams();
  const router = useRouter();
  const projectId = params.id as string;
  const supabase = createClient();

  const [project, setProject] = useState<Project | null>(null);
  const [form, setForm] = useState<ProjectFormType | null>(null);

  const loadData = useCallback(async () => {
    const { data: projectData } = await supabase
      .from("projects")
      .select("*")
      .eq("id", projectId)
      .single();
    setProject(projectData);

    const { data: formData } = await supabase
      .from("project_forms")
      .select("*")
      .eq("project_id", projectId)
      .single();
    setForm(formData);
  }, [supabase, projectId]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  if (!project || !form) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-muted-foreground">Carregando formulário...</p>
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
        {/* Tabs */}
        <div className="mb-6 border-b border-border">
          <nav className="flex space-x-8">
            <button
              className="px-1 py-2 font-semibold text-muted-foreground hover:text-primary"
              onClick={() => router.push(`/projetos/${projectId}/checklist`)}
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
            onSaved={() => router.push("/projetos")}
          />
        </div>
      </main>
    </div>
  );
}
