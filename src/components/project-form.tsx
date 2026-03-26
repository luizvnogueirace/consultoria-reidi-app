"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { formatCurrency } from "@/lib/utils";
import type { ProjectForm as ProjectFormType } from "@/types";

interface ProjectFormProps {
  form: ProjectFormType;
  readOnly?: boolean;
  onSaved?: () => void;
}

export function ProjectForm({
  form,
  readOnly = false,
  onSaved,
}: ProjectFormProps) {
  const [data, setData] = useState(form);
  const [saving, setSaving] = useState(false);

  function update<K extends keyof ProjectFormType>(
    field: K,
    value: ProjectFormType[K],
  ) {
    setData((prev) => ({ ...prev, [field]: value }));
  }

  function handleSave(submit = false) {
    setSaving(true);
    setTimeout(() => {
      if (submit) setData((prev) => ({ ...prev, submitted: true }));
      setSaving(false);
      onSaved?.();
    }, 500);
  }

  const totalCom =
    (data.bens_com ?? 0) + (data.servicos_com ?? 0) + (data.outros_com ?? 0);
  const totalSem =
    (data.bens_sem ?? 0) + (data.servicos_sem ?? 0) + (data.outros_sem ?? 0);

  return (
    <Card>
      <h2 className="mb-4 text-xl font-semibold">Formulário de Informações</h2>

      {/* Dados PJ */}
      <section className="mb-6">
        <h3 className="mb-4 border-b border-border pb-2 text-lg font-semibold text-primary">
          Dados da Pessoa Jurídica Titular do Projeto
        </h3>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <label className="mb-1 block text-muted-foreground">
              Razão Social
            </label>
            <Input
              value={data.razao_social ?? ""}
              onChange={(e) => update("razao_social", e.target.value)}
              readOnly={readOnly}
            />
          </div>
          <div>
            <label className="mb-1 block text-muted-foreground">CNPJ</label>
            <Input
              value={data.cnpj ?? ""}
              onChange={(e) => update("cnpj", e.target.value)}
              readOnly={readOnly}
            />
          </div>
          <div>
            <label className="mb-1 block text-muted-foreground">
              Nome do Representante Legal
            </label>
            <Input
              value={data.representante_legal ?? ""}
              onChange={(e) => update("representante_legal", e.target.value)}
              readOnly={readOnly}
            />
          </div>
          <div>
            <label className="mb-1 block text-muted-foreground">
              CPF do Representante Legal
            </label>
            <Input
              value={data.cpf_representante ?? ""}
              onChange={(e) => update("cpf_representante", e.target.value)}
              readOnly={readOnly}
            />
          </div>
          <div>
            <label className="mb-1 block text-muted-foreground">
              Nome do Responsável Técnico
            </label>
            <Input
              value={data.responsavel_tecnico ?? ""}
              onChange={(e) => update("responsavel_tecnico", e.target.value)}
              readOnly={readOnly}
            />
          </div>
          <div>
            <label className="mb-1 block text-muted-foreground">
              CPF do Responsável Técnico
            </label>
            <Input
              value={data.cpf_tecnico ?? ""}
              onChange={(e) => update("cpf_tecnico", e.target.value)}
              readOnly={readOnly}
            />
          </div>
          <div>
            <label className="mb-1 block text-muted-foreground">
              Nome do Contador
            </label>
            <Input
              value={data.contador ?? ""}
              onChange={(e) => update("contador", e.target.value)}
              readOnly={readOnly}
            />
          </div>
          <div>
            <label className="mb-1 block text-muted-foreground">
              CPF do Contador
            </label>
            <Input
              value={data.cpf_contador ?? ""}
              onChange={(e) => update("cpf_contador", e.target.value)}
              readOnly={readOnly}
            />
          </div>
          <div className="md:col-span-2">
            <label className="mb-1 block text-muted-foreground">
              Titular de outros projetos com pedido de enquadramento no REIDI?
            </label>
            <Select
              value={data.outros_projetos_reidi ? "Sim" : "Não"}
              onChange={(e) =>
                update("outros_projetos_reidi", e.target.value === "Sim")
              }
              disabled={readOnly}
            >
              <option value="Não">Não</option>
              <option value="Sim">Sim</option>
            </Select>
          </div>
        </div>
      </section>

      {/* Dados do Projeto */}
      <section className="mb-6">
        <h3 className="mb-4 border-b border-border pb-2 text-lg font-semibold text-primary">
          Dados do Projeto
        </h3>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          <div>
            <label className="mb-1 block text-muted-foreground">
              Município(s)
            </label>
            <Input
              value={data.municipio ?? ""}
              onChange={(e) => update("municipio", e.target.value)}
              readOnly={readOnly}
            />
          </div>
          <div>
            <label className="mb-1 block text-muted-foreground">UF(s)</label>
            <Input
              value={data.uf ?? ""}
              onChange={(e) => update("uf", e.target.value)}
              readOnly={readOnly}
            />
          </div>
          <div>
            <label className="mb-1 block text-muted-foreground">
              Nome da Distribuidora
            </label>
            <Input
              value={data.distribuidora ?? ""}
              onChange={(e) => update("distribuidora", e.target.value)}
              readOnly={readOnly}
            />
          </div>
          <div>
            <label className="mb-1 block text-muted-foreground">
              Nº da Unidade Consumidora (UC)
            </label>
            <Input
              value={data.uc ?? ""}
              onChange={(e) => update("uc", e.target.value)}
              readOnly={readOnly}
            />
          </div>
          <div>
            <label className="mb-1 block text-muted-foreground">
              Número do CUSD
            </label>
            <Input
              value={data.cusd ?? ""}
              onChange={(e) => update("cusd", e.target.value)}
              readOnly={readOnly}
            />
          </div>
          <div>
            <label className="mb-1 block text-muted-foreground">
              Potência Instalada (kW)
            </label>
            <Input
              type="number"
              value={data.potencia_instalada ?? ""}
              onChange={(e) =>
                update("potencia_instalada", Number(e.target.value) || null)
              }
              readOnly={readOnly}
            />
          </div>
          <div>
            <label className="mb-1 block text-muted-foreground">
              Tensão nominal de conexão (kV)
            </label>
            <Input
              type="number"
              value={data.tensao_conexao ?? ""}
              onChange={(e) =>
                update("tensao_conexao", Number(e.target.value) || null)
              }
              readOnly={readOnly}
            />
          </div>
          <div>
            <label className="mb-1 block text-muted-foreground">
              Potência nominal de conexão (kW)
            </label>
            <Input
              type="number"
              value={data.potencia_conexao ?? ""}
              onChange={(e) =>
                update("potencia_conexao", Number(e.target.value) || null)
              }
              readOnly={readOnly}
            />
          </div>
          <div>
            <label className="mb-1 block text-muted-foreground">
              Data prevista de conclusão
            </label>
            <Input
              type="date"
              value={data.data_conclusao ?? ""}
              onChange={(e) => update("data_conclusao", e.target.value)}
              readOnly={readOnly}
            />
          </div>
          <div>
            <label className="mb-1 block text-muted-foreground">
              Data prevista de conexão
            </label>
            <Input
              type="date"
              value={data.data_conexao ?? ""}
              onChange={(e) => update("data_conexao", e.target.value)}
              readOnly={readOnly}
            />
          </div>
          <div className="lg:col-span-2">
            <label className="mb-1 block text-muted-foreground">
              Tipo de fonte de geração
            </label>
            <Select
              value={data.fonte_geracao ?? ""}
              onChange={(e) => update("fonte_geracao", e.target.value)}
              disabled={readOnly}
            >
              <option>Solar Fotovoltaica</option>
              <option>Hídrica (CGH)</option>
              <option>Eólica</option>
              <option>Térmica</option>
            </Select>
          </div>
          <div className="md:col-span-2 lg:col-span-3">
            <label className="mb-1 block text-muted-foreground">
              Descrição dos equipamentos e do projeto
            </label>
            <Textarea
              value={data.descricao_projeto ?? ""}
              onChange={(e) => update("descricao_projeto", e.target.value)}
              rows={3}
              readOnly={readOnly}
            />
          </div>
          <div>
            <label className="mb-1 block text-muted-foreground">
              Nº da Licença Ambiental ou dispensa
            </label>
            <Input
              value={data.licenca_ambiental ?? ""}
              onChange={(e) => update("licenca_ambiental", e.target.value)}
              readOnly={readOnly}
            />
          </div>
          <div className="lg:col-span-2">
            <label className="mb-1 block text-muted-foreground">
              Especificação do setor do projeto
            </label>
            <Input
              value={data.setor_projeto ?? ""}
              onChange={(e) => update("setor_projeto", e.target.value)}
              readOnly={readOnly}
            />
          </div>
        </div>
      </section>

      {/* Investimentos */}
      <section className="mb-6">
        <h3 className="mb-4 border-b border-border pb-2 text-lg font-semibold text-primary">
          Estimativas de Investimentos (R$)
        </h3>
        <div className="grid grid-cols-1 items-center gap-4 md:grid-cols-3">
          <div className="md:col-span-3">
            <label className="mb-1 block text-muted-foreground">
              Mês base das estimativas
            </label>
            <Input
              value={data.investimentos_mes_base ?? ""}
              onChange={(e) =>
                update("investimentos_mes_base", e.target.value)
              }
              placeholder="mm/aaaa"
              readOnly={readOnly}
            />
          </div>

          <div className="font-semibold text-muted-foreground">Categoria</div>
          <div className="font-semibold text-muted-foreground">
            Com Incidência de PIS/COFINS
          </div>
          <div className="font-semibold text-muted-foreground">
            Sem Incidência de PIS/COFINS
          </div>

          <div>Bens (máquinas, equipamentos, etc.)</div>
          <Input
            type="number"
            value={data.bens_com}
            onChange={(e) => update("bens_com", Number(e.target.value))}
            readOnly={readOnly}
          />
          <Input
            type="number"
            value={data.bens_sem}
            onChange={(e) => update("bens_sem", Number(e.target.value))}
            readOnly={readOnly}
          />

          <div>Serviços de Terceiros</div>
          <Input
            type="number"
            value={data.servicos_com}
            onChange={(e) => update("servicos_com", Number(e.target.value))}
            readOnly={readOnly}
          />
          <Input
            type="number"
            value={data.servicos_sem}
            onChange={(e) => update("servicos_sem", Number(e.target.value))}
            readOnly={readOnly}
          />

          <div>Outros</div>
          <Input
            type="number"
            value={data.outros_com}
            onChange={(e) => update("outros_com", Number(e.target.value))}
            readOnly={readOnly}
          />
          <Input
            type="number"
            value={data.outros_sem}
            onChange={(e) => update("outros_sem", Number(e.target.value))}
            readOnly={readOnly}
          />

          <div className="font-bold text-primary">Total</div>
          <div className="text-lg font-bold">{formatCurrency(totalCom)}</div>
          <div className="text-lg font-bold">{formatCurrency(totalSem)}</div>
        </div>
      </section>

      {!readOnly && (
        <div className="flex justify-end gap-4">
          <Button
            variant="secondary"
            onClick={() => handleSave(false)}
            disabled={saving}
          >
            {saving ? "Salvando..." : "Salvar Rascunho"}
          </Button>
          {!data.submitted && (
            <Button onClick={() => handleSave(true)} disabled={saving}>
              Submeter Informações
            </Button>
          )}
        </div>
      )}
    </Card>
  );
}
