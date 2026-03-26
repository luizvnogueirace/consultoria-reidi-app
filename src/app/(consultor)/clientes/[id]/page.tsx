"use client";

import { useEffect, useState, useCallback } from "react";
import { useParams } from "next/navigation";
import { Header } from "@/components/header";
import { Card } from "@/components/ui/card";
import { Select } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { ChecklistTable } from "@/components/checklist-table";
import { createClient } from "@/lib/supabase/client";
import type { Client, Project, Document, DocumentStatus, ProjectForm } from "@/types";
import Link from "next/link";

export default function ClienteDetailPage() {
  const params = useParams();
  const clientId = params.id as string;
  const supabase = createClient();

  const [client, setClient] = useState<Client | null>(null);
  const [projects, setProjects] = useState<Project[]>([]);
  const [selectedProjectId, setSelectedProjectId] = useState<string>("");
  const [documents, setDocuments] = useState<Document[]>([]);
  const [projectForm, setProjectForm] = useState<ProjectForm | null>(null);

  const loadClient = useCallback(async () => {
    const { data } = await supabase
      .from("clients")
      .select("*")
      .eq("id", clientId)
      .single();
    setClient(data);
  }, [supabase, clientId]);

  const loadProjects = useCallback(async () => {
    const { data } = await supabase
      .from("projects")
      .select("*")
      .eq("client_id", clientId)
      .order("created_at");
    if (data && data.length > 0) {
      setProjects(data);
      if (!selectedProjectId) setSelectedProjectId(data[0].id);
    }
  }, [supabase, clientId, selectedProjectId]);

  const loadDocuments = useCallback(async () => {
    if (!selectedProjectId) return;
    const { data } = await supabase
      .from("documents")
      .select("*")
      .eq("project_id", selectedProjectId)
      .order("id");
    setDocuments(data ?? []);
  }, [supabase, selectedProjectId]);

  const loadForm = useCallback(async () => {
    if (!selectedProjectId) return;
    const { data } = await supabase
      .from("project_forms")
      .select("*")
      .eq("project_id", selectedProjectId)
      .single();
    setProjectForm(data);
  }, [supabase, selectedProjectId]);

  useEffect(() => {
    loadClient();
    loadProjects();
  }, [loadClient, loadProjects]);

  useEffect(() => {
    loadDocuments();
    loadForm();
  }, [loadDocuments, loadForm]);

  async function handleStatusChange(docId: string, status: DocumentStatus) {
    await supabase.from("documents").update({ status }).eq("id", docId);
    loadDocuments();
  }

  if (!client) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-muted-foreground">Carregando...</p>
      </div>
    );
  }

  const selectedProject = projects.find((p) => p.id === selectedProjectId);

  return (
    <div>
      <Header
        title={client.razao_social}
        subtitle={`CNPJ: ${client.cnpj}`}
        backHref="/dashboard"
        backLabel="Voltar ao Painel"
      />
      <main className="p-4 sm:p-8">
        {/* Project Selector */}
        <div className="mb-6">
          <label className="mb-2 block text-muted-foreground">
            Selecione o Projeto para Análise:
          </label>
          <Select
            className="max-w-sm"
            value={selectedProjectId}
            onChange={(e) => setSelectedProjectId(e.target.value)}
          >
            {projects.map((project) => (
              <option key={project.id} value={project.id}>
                {project.name}
              </option>
            ))}
          </Select>
        </div>

        {/* Checklist */}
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
              onRefresh={loadDocuments}
            />
            <div className="mt-6 text-right">
              <Button onClick={() => alert("Notificação enviada ao cliente.")}>
                Notificar Cliente sobre Alterações
              </Button>
            </div>
          </Card>
        )}

        {/* Form Summary */}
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
                <Button variant="secondary">Ver e Editar Formulário Completo</Button>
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
