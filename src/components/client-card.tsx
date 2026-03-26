"use client";

import Link from "next/link";
import { Pencil, Trash2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import type { Client } from "@/types";

interface ClientCardProps {
  client: Client;
  projectCount: number;
  onDelete: (id: string) => void;
}

export function ClientCard({ client, projectCount, onDelete }: ClientCardProps) {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-start justify-between">
          <CardTitle className="pr-2">{client.razao_social}</CardTitle>
          <div className="flex gap-3">
            <Link href={`/clientes/${client.id}`}>
              <button className="text-muted-foreground hover:text-primary">
                <Pencil size={16} />
              </button>
            </Link>
            <button
              className="text-muted-foreground hover:text-destructive"
              onClick={() => onDelete(client.id)}
            >
              <Trash2 size={16} />
            </button>
          </div>
        </div>
        <p className="text-sm text-muted-foreground">CNPJ: {client.cnpj}</p>
      </CardHeader>
      <CardContent>
        <div className="flex justify-between">
          <span className="font-semibold">Projetos:</span>
          <span>{projectCount}</span>
        </div>
        <div className="flex justify-between">
          <span className="font-semibold">E-mail:</span>
          <span className="text-muted-foreground">{client.email}</span>
        </div>
        <Link href={`/clientes/${client.id}`} className="mt-4 block">
          <Button variant="secondary" className="w-full">
            Abrir Painel do Cliente
          </Button>
        </Link>
      </CardContent>
    </Card>
  );
}
