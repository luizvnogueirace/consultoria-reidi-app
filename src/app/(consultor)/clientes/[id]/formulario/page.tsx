"use client";

import { useEffect, useState, useCallback } from "react";
import { useParams, useRouter } from "next/navigation";
import { Header } from "@/components/header";
import { ProjectForm } from "@/components/project-form";
import { createClient } from "@/lib/supabase/client";
import type { ProjectForm as ProjectFormType } from "@/types";

export default function ConsultorFormPage() {
  const params = useParams();
  const router = useRouter();
  const clientId = params.id as string;
  const supabase = createClient();

  const [form, setForm] = useState<ProjectFormType | null>(null);

  const loadForm = useCallback(async () => {
    // Get first project's form for this client
    const { data: projects } = await supabase
      .from("projects")
      .select("id")
      .eq("client_id", clientId)
      .limit(1);

    if (!projects || projects.length === 0) return;

    const { data } = await supabase
      .from("project_forms")
      .select("*")
      .eq("project_id", projects[0].id)
      .single();

    setForm(data);
  }, [supabase, clientId]);

  useEffect(() => {
    loadForm();
  }, [loadForm]);

  if (!form) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-muted-foreground">Carregando formulário...</p>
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
