"use client";

import { useState } from "react";
import { CheckCircle, XCircle, Upload } from "lucide-react";
import { StatusBadge } from "@/components/status-badge";
import { Textarea } from "@/components/ui/textarea";
import type { Document, DocumentStatus } from "@/types";
import { createClient } from "@/lib/supabase/client";

interface ChecklistTableProps {
  documents: Document[];
  isConsultor: boolean;
  onStatusChange?: (docId: string, status: DocumentStatus) => void;
  onRefresh?: () => void;
}

export function ChecklistTable({
  documents,
  isConsultor,
  onStatusChange,
  onRefresh,
}: ChecklistTableProps) {
  const [uploading, setUploading] = useState<string | null>(null);
  const supabase = createClient();

  async function handleFileUpload(doc: Document, file: File) {
    if (file.size > 100 * 1024 * 1024) {
      alert("O arquivo excede o limite de 100MB.");
      return;
    }

    setUploading(doc.id);

    // Update document record with file info and status
    const { error } = await supabase
      .from("documents")
      .update({
        file_name: file.name,
        file_path: `projects/${doc.project_id}/${doc.id}/${file.name}`,
        status: "enviado" as DocumentStatus,
      })
      .eq("id", doc.id);

    if (error) {
      alert("Erro ao enviar arquivo. Tente novamente.");
      console.error(error);
    }

    setUploading(null);
    onRefresh?.();
  }

  async function handleObsChange(
    docId: string,
    field: "client_obs" | "internal_obs",
    value: string,
  ) {
    await supabase.from("documents").update({ [field]: value }).eq("id", docId);
  }

  async function markNotApplicable(docId: string) {
    await supabase
      .from("documents")
      .update({ status: "nao_aplicavel", file_name: null, file_path: null })
      .eq("id", docId);
    onRefresh?.();
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left">
        <thead className="border-b-2 border-muted-foreground/30">
          <tr>
            <th className="p-2">Documento</th>
            <th className="p-2">Status</th>
            <th className="p-2">Arquivo</th>
            <th className="p-2">Ações</th>
            {isConsultor && <th className="p-2">Obs. Internas</th>}
            <th className="p-2">Obs. Cliente</th>
          </tr>
        </thead>
        <tbody>
          {documents.map((doc) => (
            <tr key={doc.id} className="border-b border-border">
              <td className="p-2">{doc.name}</td>
              <td className="p-2">
                <StatusBadge status={doc.status as DocumentStatus} />
              </td>
              <td className="p-2">
                {doc.file_name ? (
                  <span className="text-green-400">{doc.file_name}</span>
                ) : doc.status === "nao_aplicavel" ? (
                  <span className="italic text-muted-foreground">N/A</span>
                ) : (
                  <span className="text-muted-foreground">Nenhum</span>
                )}
              </td>
              <td className="p-2">
                {isConsultor && doc.status === "enviado" && (
                  <div className="flex gap-2">
                    <button
                      onClick={() => onStatusChange?.(doc.id, "aprovado")}
                      className="flex items-center gap-1 text-green-500 hover:text-green-400"
                    >
                      <CheckCircle size={16} /> Aprovar
                    </button>
                    <button
                      onClick={() => onStatusChange?.(doc.id, "rejeitado")}
                      className="flex items-center gap-1 text-red-500 hover:text-red-400"
                    >
                      <XCircle size={16} /> Rejeitar
                    </button>
                  </div>
                )}
                {!isConsultor &&
                  (doc.status === "pendente" || doc.status === "rejeitado") && (
                    <div className="flex items-center gap-4">
                      <label className="flex cursor-pointer items-center gap-1 text-blue-400 hover:underline">
                        <input
                          type="file"
                          className="hidden"
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (file) handleFileUpload(doc, file);
                          }}
                        />
                        <Upload size={16} />
                        {uploading === doc.id
                          ? "Enviando..."
                          : doc.status === "rejeitado"
                            ? "Reenviar"
                            : "Enviar"}
                      </label>
                      <button
                        onClick={() => markNotApplicable(doc.id)}
                        className="flex items-center gap-1 text-red-500 hover:underline"
                      >
                        <XCircle size={16} /> Não se aplica
                      </button>
                    </div>
                  )}
              </td>
              {isConsultor && (
                <td className="p-2">
                  <Textarea
                    defaultValue={doc.internal_obs ?? ""}
                    placeholder="Observação interna..."
                    rows={2}
                    className="text-sm"
                    onBlur={(e) =>
                      handleObsChange(doc.id, "internal_obs", e.target.value)
                    }
                  />
                </td>
              )}
              <td className="p-2">
                {isConsultor ? (
                  <Textarea
                    defaultValue={doc.client_obs ?? ""}
                    placeholder="Observação para o cliente..."
                    rows={2}
                    className="text-sm"
                    onBlur={(e) =>
                      handleObsChange(doc.id, "client_obs", e.target.value)
                    }
                  />
                ) : (
                  <span>{doc.client_obs || "-"}</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
