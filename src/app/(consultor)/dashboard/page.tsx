"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { Header } from "@/components/header";
import { ClientCard } from "@/components/client-card";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";
import { MOCK_CLIENTS, MOCK_PROJECTS } from "@/lib/mock-data";
import type { Client } from "@/types";
import Link from "next/link";

export default function DashboardPage() {
  const [clients, setClients] = useState<Client[]>(MOCK_CLIENTS);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  function handleDelete() {
    if (!deleteId) return;
    setClients((prev) => prev.filter((c) => c.id !== deleteId));
    setDeleteId(null);
  }

  return (
    <div>
      <Header title="Painel do Consultor" userName="Consultor" />
      <main className="p-4 sm:p-8">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-xl font-semibold">Clientes Cadastrados</h2>
          <Link href="/clientes/novo">
            <Button>
              <Plus size={16} /> Novo Cliente
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {clients.map((client) => (
            <ClientCard
              key={client.id}
              client={client}
              projectCount={MOCK_PROJECTS[client.id]?.length ?? 0}
              onDelete={setDeleteId}
            />
          ))}
        </div>
      </main>

      <Modal open={!!deleteId} onClose={() => setDeleteId(null)}>
        <div className="text-center">
          <div className="mb-4 text-4xl text-destructive">&#9888;</div>
          <h3 className="mb-2 text-xl font-bold">Confirmar Exclusão</h3>
          <p className="text-muted-foreground">
            Tem certeza que deseja apagar este cliente? Esta ação não pode ser
            desfeita.
          </p>
          <div className="mt-6 flex justify-center gap-4">
            <Button variant="secondary" onClick={() => setDeleteId(null)}>
              Cancelar
            </Button>
            <Button variant="destructive" onClick={handleDelete}>
              Apagar
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
