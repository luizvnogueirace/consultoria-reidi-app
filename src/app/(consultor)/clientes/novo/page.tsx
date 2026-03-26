"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Header } from "@/components/header";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { createClient } from "@/lib/supabase/client";
import { clientFormSchema, type ClientFormValues } from "@/lib/validators";
import { formatCNPJ, formatPhone } from "@/lib/utils";

export default function NovoClientePage() {
  const router = useRouter();
  const supabase = createClient();
  const [saving, setSaving] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const [form, setForm] = useState<ClientFormValues>({
    cnpj: "",
    razao_social: "",
    address: "",
    representante: "",
    email: "",
    whatsapp: "",
    num_projetos: 1,
  });

  function update<K extends keyof ClientFormValues>(
    field: K,
    value: ClientFormValues[K],
  ) {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: "" }));
  }

  async function handleSave() {
    const result = clientFormSchema.safeParse(form);
    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      result.error.issues.forEach((issue) => {
        const field = issue.path[0] as string;
        fieldErrors[field] = issue.message;
      });
      setErrors(fieldErrors);
      return;
    }

    setSaving(true);

    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) return;

    // Create client
    const { data: client, error: clientError } = await supabase
      .from("clients")
      .insert({
        cnpj: form.cnpj,
        razao_social: form.razao_social,
        address: form.address,
        representante: form.representante,
        email: form.email,
        whatsapp: form.whatsapp,
        consultor_id: user.id,
      })
      .select()
      .single();

    if (clientError || !client) {
      alert("Erro ao cadastrar cliente. Verifique se o CNPJ já existe.");
      setSaving(false);
      return;
    }

    // Create projects (trigger creates checklist + form automatically)
    const projects = Array.from({ length: form.num_projetos }, (_, i) => ({
      client_id: client.id,
      name: `Projeto ${i + 1}`,
    }));

    await supabase.from("projects").insert(projects);

    router.push("/dashboard");
  }

  return (
    <div>
      <Header
        title="Cadastrar Novo Cliente"
        backHref="/dashboard"
        backLabel="Voltar"
      />
      <main className="mx-auto max-w-4xl p-4 sm:p-8">
        <Card>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div>
              <label className="mb-2 block text-muted-foreground">CNPJ</label>
              <Input
                placeholder="00.000.000/0001-00"
                value={form.cnpj}
                onChange={(e) => update("cnpj", formatCNPJ(e.target.value))}
                maxLength={18}
              />
              {errors.cnpj && (
                <p className="mt-1 text-sm text-destructive">{errors.cnpj}</p>
              )}
            </div>
            <div>
              <label className="mb-2 block text-muted-foreground">
                Razão Social
              </label>
              <Input
                value={form.razao_social}
                onChange={(e) => update("razao_social", e.target.value)}
              />
              {errors.razao_social && (
                <p className="mt-1 text-sm text-destructive">
                  {errors.razao_social}
                </p>
              )}
            </div>
            <div>
              <label className="mb-2 block text-muted-foreground">
                Endereço
              </label>
              <Input
                value={form.address}
                onChange={(e) => update("address", e.target.value)}
              />
            </div>
            <div>
              <label className="mb-2 block text-muted-foreground">
                Representante Legal
              </label>
              <Input
                value={form.representante}
                onChange={(e) => update("representante", e.target.value)}
              />
            </div>
            <div>
              <label className="mb-2 block text-muted-foreground">
                E-mail para Contato
              </label>
              <Input
                type="email"
                value={form.email}
                onChange={(e) => update("email", e.target.value)}
              />
              {errors.email && (
                <p className="mt-1 text-sm text-destructive">{errors.email}</p>
              )}
            </div>
            <div>
              <label className="mb-2 block text-muted-foreground">
                WhatsApp
              </label>
              <Input
                value={form.whatsapp}
                onChange={(e) => update("whatsapp", formatPhone(e.target.value))}
                maxLength={15}
              />
            </div>
            <div>
              <label className="mb-2 block text-muted-foreground">
                Quantidade de Projetos
              </label>
              <Input
                type="number"
                min={1}
                max={50}
                value={form.num_projetos}
                onChange={(e) =>
                  update("num_projetos", parseInt(e.target.value) || 1)
                }
              />
            </div>
          </div>
          <div className="mt-8 flex justify-end gap-4">
            <Button variant="secondary" onClick={() => router.push("/dashboard")}>
              Cancelar
            </Button>
            <Button onClick={handleSave} disabled={saving}>
              {saving ? "Salvando..." : "Salvar Cliente"}
            </Button>
          </div>
        </Card>
      </main>
    </div>
  );
}
