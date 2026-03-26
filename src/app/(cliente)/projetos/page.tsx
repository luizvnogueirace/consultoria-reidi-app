"use client";

import { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { Pencil } from "lucide-react";
import { Header } from "@/components/header";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { createClient } from "@/lib/supabase/client";
import type { Client, Project } from "@/types";

export default function ClienteProjetosPage() {
  const router = useRouter();
  const supabase = createClient();

  const [client, setClient] = useState<Client | null>(null);
  const [projects, setProjects] = useState<Project[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState("");
  const [needsNaming, setNeedsNaming] = useState(false);

  const loadData = useCallback(async () => {
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) return;

    const { data: clientData } = await supabase
      .from("clients")
      .select("*")
      .eq("user_id", user.id)
      .single();

    if (!clientData) return;
    setClient(clientData);

    const { data: projectsData } = await supabase
      .from("projects")
      .select("*")
      .eq("client_id", clientData.id)
      .order("created_at");

    if (projectsData) {
      setProjects(projectsData);
      setNeedsNaming(projectsData.some((p) => !p.name || p.name.startsWith("Projeto ")));
    }
  }, [supabase]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  async function saveProjectName(projectId: string, name: string) {
    if (!name.trim()) return;
    await supabase
      .from("projects")
      .update({ name: name.trim() })
      .eq("id", projectId);
    setEditingId(null);
    loadData();
  }

  async function confirmNames() {
    const unnamed = projects.filter(
      (p) => !p.name || p.name.startsWith("Projeto "),
    );
    if (unnamed.length > 0) {
      alert("Por favor, nomeie todos os projetos antes de continuar.");
      return;
    }
    setNeedsNaming(false);
  }

  if (!client) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-muted-foreground">Carregando...</p>
      </div>
    );
  }

  return (
    <div>
      <Header title={client.razao_social} subtitle={`ID: ${client.id}`} />
      <main className="p-4 sm:p-8">
        <Card className="mx-auto max-w-4xl">
          <h2 className="mb-2 text-xl font-semibold">Bem-vindo!</h2>

          {needsNaming ? (
            <>
              <p className="mb-6 text-muted-foreground">
                Você tem <strong>{projects.length}</strong> projeto(s) contratado(s).
                Por favor, nomeie cada um deles para continuar.
              </p>
              <div className="space-y-4">
                {projects.map((project, index) => (
                  <div key={project.id}>
                    <label className="mb-2 block text-muted-foreground">
                      Nome do Projeto {index + 1}
                    </label>
                    <Input
                      value={project.name}
                      onChange={(e) => {
                        setProjects((prev) =>
                          prev.map((p) =>
                            p.id === project.id
                              ? { ...p, name: e.target.value }
                              : p,
                          ),
                        );
                      }}
                      onBlur={() => saveProjectName(project.id, project.name)}
                      placeholder="Ex: UFV Solar I"
                    />
                  </div>
                ))}
              </div>
              <div className="mt-6 text-right">
                <Button onClick={confirmNames}>Confirmar Nomes</Button>
              </div>
            </>
          ) : (
            <>
              <p className="mb-6 text-muted-foreground">
                Selecione um projeto para visualizar ou atualizar as informações.
              </p>
              <div className="space-y-3">
                {projects.map((project) => (
                  <div
                    key={project.id}
                    className="flex items-center justify-between rounded-lg bg-muted p-4"
                  >
                    <div className="flex items-center gap-4">
                      {editingId === project.id ? (
                        <Input
                          className="text-lg"
                          value={editName}
                          onChange={(e) => setEditName(e.target.value)}
                          onBlur={() =>
                            saveProjectName(project.id, editName)
                          }
                          onKeyDown={(e) => {
                            if (e.key === "Enter")
                              saveProjectName(project.id, editName);
                          }}
                          autoFocus
                        />
                      ) : (
                        <span className="text-lg font-semibold">
                          {project.name}
                        </span>
                      )}
                      <button
                        onClick={() => {
                          setEditingId(project.id);
                          setEditName(project.name);
                        }}
                        className="text-muted-foreground hover:text-primary"
                      >
                        <Pencil size={16} />
                      </button>
                    </div>
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() =>
                        router.push(`/projetos/${project.id}/checklist`)
                      }
                    >
                      Acessar Projeto
                    </Button>
                  </div>
                ))}
              </div>
            </>
          )}
        </Card>
      </main>
    </div>
  );
}
