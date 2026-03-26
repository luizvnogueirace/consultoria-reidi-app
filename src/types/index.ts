export type UserRole = "consultor" | "cliente";

export type DocumentStatus =
  | "pendente"
  | "enviado"
  | "aprovado"
  | "rejeitado"
  | "nao_aplicavel";

export type ProjectStatus = "em_andamento" | "concluido" | "cancelado";

export interface Profile {
  id: string;
  role: UserRole;
  full_name: string;
  phone: string | null;
  created_at: string;
}

export interface Client {
  id: string;
  cnpj: string;
  razao_social: string;
  address: string | null;
  representante: string | null;
  email: string;
  whatsapp: string | null;
  user_id: string | null;
  consultor_id: string;
  created_at: string;
}

export interface Project {
  id: string;
  client_id: string;
  name: string;
  status: ProjectStatus;
  created_at: string;
}

export interface Document {
  id: string;
  project_id: string;
  name: string;
  status: DocumentStatus;
  file_path: string | null;
  file_name: string | null;
  onedrive_item_id: string | null;
  client_obs: string | null;
  internal_obs: string | null;
  updated_at: string;
}

export interface ProjectForm {
  id: string;
  project_id: string;
  submitted: boolean;
  // Dados PJ
  razao_social: string | null;
  cnpj: string | null;
  representante_legal: string | null;
  cpf_representante: string | null;
  responsavel_tecnico: string | null;
  cpf_tecnico: string | null;
  contador: string | null;
  cpf_contador: string | null;
  outros_projetos_reidi: boolean;
  // Dados do Projeto
  municipio: string | null;
  uf: string | null;
  distribuidora: string | null;
  uc: string | null;
  cusd: string | null;
  potencia_instalada: number | null;
  tensao_conexao: number | null;
  potencia_conexao: number | null;
  data_conclusao: string | null;
  data_conexao: string | null;
  fonte_geracao: string | null;
  descricao_projeto: string | null;
  licenca_ambiental: string | null;
  setor_projeto: string | null;
  // Investimentos
  investimentos_mes_base: string | null;
  bens_com: number;
  bens_sem: number;
  servicos_com: number;
  servicos_sem: number;
  outros_com: number;
  outros_sem: number;
  updated_at: string;
}

// Helper types for forms
export interface ClientFormData {
  cnpj: string;
  razao_social: string;
  address: string;
  representante: string;
  email: string;
  whatsapp: string;
  num_projetos: number;
}

export interface ProjectFormData
  extends Omit<ProjectForm, "id" | "project_id" | "updated_at"> {}

// Status label mappings
export const DOCUMENT_STATUS_LABELS: Record<DocumentStatus, string> = {
  pendente: "Pendente",
  enviado: "Enviado",
  aprovado: "Aprovado",
  rejeitado: "Rejeitado",
  nao_aplicavel: "Não Aplicável",
};

export const CHECKLIST_DOCUMENTS = [
  "Estatuto Social ou Contrato Social",
  "Parecer de Acesso",
  "Contrato CUSD",
  "Licença Ambiental ou dispensa",
  "ID do Representante Legal",
  "ID do Responsável Técnico",
  "ID do Contador",
  "Procuração Específica",
  "Outros documentos (contratos, etc.)",
];
