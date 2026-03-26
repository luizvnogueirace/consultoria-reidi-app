import { z } from "zod";

export const cnpjSchema = z
  .string()
  .regex(
    /^\d{2}\.\d{3}\.\d{3}\/\d{4}-\d{2}$/,
    "CNPJ inválido. Use o formato 00.000.000/0001-00",
  );

export const cpfSchema = z
  .string()
  .regex(
    /^\d{3}\.\d{3}\.\d{3}-\d{2}$/,
    "CPF inválido. Use o formato 000.000.000-00",
  );

export const clientFormSchema = z.object({
  cnpj: cnpjSchema,
  razao_social: z.string().min(3, "Razão social deve ter ao menos 3 caracteres"),
  address: z.string().optional().default(""),
  representante: z.string().optional().default(""),
  email: z.string().email("E-mail inválido"),
  whatsapp: z.string().optional().default(""),
  num_projetos: z.number().min(1, "Mínimo de 1 projeto").max(50).default(1),
});

export const projectFormSchema = z.object({
  submitted: z.boolean().default(false),
  razao_social: z.string().nullable(),
  cnpj: z.string().nullable(),
  representante_legal: z.string().nullable(),
  cpf_representante: z.string().nullable(),
  responsavel_tecnico: z.string().nullable(),
  cpf_tecnico: z.string().nullable(),
  contador: z.string().nullable(),
  cpf_contador: z.string().nullable(),
  outros_projetos_reidi: z.boolean().default(false),
  municipio: z.string().nullable(),
  uf: z.string().nullable(),
  distribuidora: z.string().nullable(),
  uc: z.string().nullable(),
  cusd: z.string().nullable(),
  potencia_instalada: z.number().nullable(),
  tensao_conexao: z.number().nullable(),
  potencia_conexao: z.number().nullable(),
  data_conclusao: z.string().nullable(),
  data_conexao: z.string().nullable(),
  fonte_geracao: z.string().nullable(),
  descricao_projeto: z.string().nullable(),
  licenca_ambiental: z.string().nullable(),
  setor_projeto: z.string().nullable(),
  investimentos_mes_base: z.string().nullable(),
  bens_com: z.number().default(0),
  bens_sem: z.number().default(0),
  servicos_com: z.number().default(0),
  servicos_sem: z.number().default(0),
  outros_com: z.number().default(0),
  outros_sem: z.number().default(0),
});

export type ClientFormValues = z.infer<typeof clientFormSchema>;
export type ProjectFormValues = z.infer<typeof projectFormSchema>;
