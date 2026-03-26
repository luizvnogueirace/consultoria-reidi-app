"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import { Header } from "@/components/header";
import { Card } from "@/components/ui/card";
import { Select } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { ChecklistTable } from "@/components/checklist-table";
import {
  MOCK_CLIENTS,
  MOCK_PROJECTS,
  MOCK_DOCUMENTS,
  MOCK_FORMS,
} from "@/lib/mock-data";
import type { DocumentStatus } from "@/types";
import Link from "next/link";

export default function ClienteDetailClient() {
  const params = useParams();
  const clientId = params.id as string;

  const client = MOCK_CLIENTS.find((c) => c.id === clientId);
  const projects = MOCK_PROJECTS[clientId] ?? [];

  const [selectedProjectId, setSelectedProjectId] = useState(
    projects[0]?.id ?? "",
  );
  const [documents, setDocuments] = useState(
    MOCK_DOCUMENTS[projects[0]?.id] ?? [],
  );

  const selectedProject = projects.find((p) => p.id === selectedProjectId);
  const projectForm = MOCK_FORMS[selectedProjectId];

  function handleProjectChange(projectId: string) {
    setSelectedProjectId(projectId);
    setDocuments(MOCK_DOCUMENTS[projectId] ?? []);
  }

  function handleStatusChange(docId: string, status: DocumentStatus) {
    setDocuments((prev) =>
      prev.map((d) => (d.id === docId ? { ...d, status } : d)),
    );
  }

  if (!client) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-muted-foreground">Cliente não encontrado.</p>
      </div>
    );
  }

  return (
    <div>
      <Header
        title={client.razao_social}
        subtitle={`CNPJ: ${client.cnpj}`}
        backHref="/dashboard"
        backLabel="Voltar ao Painel"
      />
      <main className="p-4 sm:p-8">
        <div className="mb-6">
          <label className="mb-2 block text-muted-foreground">
            Selecione o Projeto para Análise:
          </label>
          <Select
            className="max-w-sm"
            value={selectedProjectId}
            onChange={(e) => handleProjectChange(e.target.value)}
          >
            {projects.map((project) => (
              <option key={project.id} value={project.id}>
                {project.name}
              </option>
            ))}
          </Select>
        </div>

        {selectedProject && (
          <Card className="mb-8">
            <h2 className="mb-4 text-xl font-semibold">
              Checklist de Documentos —{" "}
              <span className="text-primary">{selectedProject.name}</span>
            </h2>
            <ChecklistTable
              documents={documents}
              isConsultor={true}
              onStatusChange={handleStatusChange}
              onRefresh={() => {}}
            />
            <div className="mt-6 text-right">
              <Button
                onClick={() => alert("Demo: Notificação enviada ao cliente.")}
              >
                Notificar Cliente sobre Alterações
              </Button>
            </div>
          </Card>
        )}

        {projectForm?.submitted ? (
          <Card>
            <h2 className="mb-4 text-xl font-semibold">
              Formulário de Informações —{" "}
              <span className="text-primary">{selectedProject?.name}</span>
            </h2>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              <div>
                <strong className="text-primary">Razão Social:</strong>{" "}
                {projectForm.razao_social}
              </div>
              <div>
                <strong className="text-primary">CNPJ:</strong>{" "}
                {projectForm.cnpj}
              </div>
              <div>
                <strong className="text-primary">Representante Legal:</strong>{" "}
                {projectForm.representante_legal}
              </div>
              <div>
                <strong className="text-primary">Localização:</strong>{" "}
                {projectForm.municipio} - {projectForm.uf}
              </div>
              <div>
                <strong className="text-primary">Potência Instalada:</strong>{" "}
                {projectForm.potencia_instalada} kW
              </div>
              <div>
                <strong className="text-primary">Fonte de Geração:</strong>{" "}
                {projectForm.fonte_geracao}
              </div>
            </div>
            <div className="mt-4 text-right">
              <Link href={`/clientes/${clientId}/formulario`}>
                <Button variant="secondary">
                  Ver e Editar Formulário Completo
                </Button>
              </Link>
            </div>
          </Card>
        ) : (
          <Card>
            <h2 className="mb-4 text-xl font-semibold">
              Formulário de Informações
            </h2>
            <p className="text-muted-foreground">
              Cliente ainda não submeteu o formulário.
            </p>
          </Card>
        )}
      </main>
    </div>
  );
}
