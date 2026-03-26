"use client";

import { useEffect, useState, useCallback } from "react";
import { Plus } from "lucide-react";
import { Header } from "@/components/header";
import { ClientCard } from "@/components/client-card";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";
import { createClient } from "@/lib/supabase/client";
import type { Client } from "@/types";
import Link from "next/link";

export default function DashboardPage() {
  const [clients, setClients] = useState<(Client & { project_count: number })[]>([]);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const supabase = createClient();

  const loadClients = useCallback(async () => {
    const { data: clientsData } = await supabase
      .from("clients")
      .select("*")
      .order("created_at", { ascending: false });

    if (!clientsData) return;

    // Get project counts
    const clientsWithCounts = await Promise.all(
      clientsData.map(async (client) => {
        const { count } = await supabase
          .from("projects")
          .select("*", { count: "exact", head: true })
          .eq("client_id", client.id);
        return { ...client, project_count: count ?? 0 };
      }),
    );

    setClients(clientsWithCounts);
  }, [supabase]);

  useEffect(() => {
    loadClients();
  }, [loadClients]);

  async function handleDelete() {
    if (!deleteId) return;
    await supabase.from("clients").delete().eq("id", deleteId);
    setDeleteId(null);
    loadClients();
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

        {clients.length === 0 ? (
          <div className="rounded-xl border border-dashed border-border p-12 text-center text-muted-foreground">
            <p className="text-lg">Nenhum cliente cadastrado ainda.</p>
            <p className="mt-2">Clique em &quot;Novo Cliente&quot; para começar.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {clients.map((client) => (
              <ClientCard
                key={client.id}
                client={client}
                projectCount={client.project_count}
                onDelete={setDeleteId}
              />
            ))}
          </div>
        )}
      </main>

      {/* Modal de confirmação de exclusão */}
      <Modal open={!!deleteId} onClose={() => setDeleteId(null)}>
        <div className="text-center">
          <div className="mb-4 text-4xl text-destructive">⚠</div>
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
