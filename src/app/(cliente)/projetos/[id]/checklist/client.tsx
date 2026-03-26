"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Header } from "@/components/header";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ChecklistTable } from "@/components/checklist-table";
import { MOCK_PROJECTS, MOCK_DOCUMENTS } from "@/lib/mock-data";
import type { Document } from "@/types";

export default function ChecklistClient() {
  const params = useParams();
  const router = useRouter();
  const projectId = params.id as string;

  const allProjects = Object.values(MOCK_PROJECTS).flat();
  const project = allProjects.find((p) => p.id === projectId);

  const [documents] = useState<Document[]>(
    MOCK_DOCUMENTS[projectId] ?? [],
  );

  const allReady = documents.every((d) =>
    ["enviado", "aprovado", "nao_aplicavel"].includes(d.status),
  );

  if (!project) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-muted-foreground">Projeto não encontrado.</p>
      </div>
    );
  }

  return (
    <div>
      <Header
        title={project.name}
        subtitle="Checklist de Documentos"
        backHref="/projetos"
        backLabel="Voltar para Meus Projetos"
      />
      <main className="p-4 sm:p-8">
        <div className="mb-6 border-b border-border">
          <nav className="flex space-x-8">
            <button className="border-b-2 border-primary px-1 py-2 font-semibold text-primary">
              1. Checklist de Documentos
            </button>
            <button
              className={`px-1 py-2 font-semibold ${
                allReady
                  ? "text-muted-foreground hover:text-primary"
                  : "cursor-not-allowed text-muted-foreground opacity-50"
              }`}
              onClick={() =>
                allReady && router.push(`/projetos/${projectId}/formulario`)
              }
              disabled={!allReady}
            >
              2. Formulário de Informações
            </button>
          </nav>
        </div>

        <Card>
          <h2 className="mb-4 text-xl font-semibold">
            Checklist de Documentos
          </h2>
          <ChecklistTable
            documents={documents}
            isConsultor={false}
            onRefresh={() => {}}
          />
          <div className="mt-8 text-right">
            <Button
              onClick={() =>
                router.push(`/projetos/${projectId}/formulario`)
              }
              disabled={!allReady}
              className={!allReady ? "cursor-not-allowed opacity-50" : ""}
            >
              Submeter Documentos e Ir para Formulário
            </Button>
          </div>
        </Card>
      </main>
    </div>
  );
}
