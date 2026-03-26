"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Pencil } from "lucide-react";
import { Header } from "@/components/header";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { MOCK_CLIENTS, MOCK_PROJECTS } from "@/lib/mock-data";
import type { Project } from "@/types";

export default function ClienteProjetosPage() {
  const router = useRouter();
  const client = MOCK_CLIENTS[0]; // Demo: first client
  const [projects, setProjects] = useState<Project[]>(
    MOCK_PROJECTS[client.id] ?? [],
  );
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState("");

  function saveProjectName(projectId: string, name: string) {
    if (!name.trim()) return;
    setProjects((prev) =>
      prev.map((p) => (p.id === projectId ? { ...p, name: name.trim() } : p)),
    );
    setEditingId(null);
  }

  return (
    <div>
      <Header title={client.razao_social} subtitle={`ID: ${client.id}`} />
      <main className="p-4 sm:p-8">
        <Card className="mx-auto max-w-4xl">
          <h2 className="mb-2 text-xl font-semibold">Bem-vindo!</h2>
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
                      onBlur={() => saveProjectName(project.id, editName)}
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
        </Card>
      </main>
    </div>
  );
}
