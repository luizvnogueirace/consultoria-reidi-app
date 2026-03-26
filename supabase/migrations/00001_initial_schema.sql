-- ============================================================
-- Consultoria REIDI - Database Schema
-- ============================================================

-- Perfis de usuário (extensão do auth.users)
CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  role TEXT NOT NULL CHECK (role IN ('consultor', 'cliente')),
  full_name TEXT NOT NULL,
  phone TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "users_read_own_profile" ON profiles
  FOR SELECT USING (id = auth.uid());

CREATE POLICY "users_update_own_profile" ON profiles
  FOR UPDATE USING (id = auth.uid());

-- ============================================================
-- Clientes (empresas)
-- ============================================================
CREATE TABLE clients (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  cnpj TEXT UNIQUE NOT NULL,
  razao_social TEXT NOT NULL,
  address TEXT,
  representante TEXT,
  email TEXT NOT NULL,
  whatsapp TEXT,
  user_id UUID REFERENCES auth.users(id),        -- conta do cliente
  consultor_id UUID NOT NULL REFERENCES auth.users(id), -- consultor responsável
  created_at TIMESTAMPTZ DEFAULT now()
);

ALTER TABLE clients ENABLE ROW LEVEL SECURITY;

-- Consultor vê seus clientes; cliente vê só o próprio
CREATE POLICY "clients_access" ON clients
  FOR ALL USING (
    consultor_id = auth.uid() OR user_id = auth.uid()
  );

-- ============================================================
-- Projetos
-- ============================================================
CREATE TABLE projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  client_id UUID NOT NULL REFERENCES clients(id) ON DELETE CASCADE,
  name TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'em_andamento'
    CHECK (status IN ('em_andamento', 'concluido', 'cancelado')),
  created_at TIMESTAMPTZ DEFAULT now()
);

ALTER TABLE projects ENABLE ROW LEVEL SECURITY;

CREATE POLICY "projects_access" ON projects
  FOR ALL USING (
    client_id IN (
      SELECT id FROM clients
      WHERE consultor_id = auth.uid() OR user_id = auth.uid()
    )
  );

-- ============================================================
-- Documentos do checklist
-- ============================================================
CREATE TABLE documents (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'pendente'
    CHECK (status IN ('pendente','enviado','aprovado','rejeitado','nao_aplicavel')),
  file_path TEXT,               -- caminho no OneDrive ou Storage
  file_name TEXT,
  onedrive_item_id TEXT,        -- ID do arquivo no OneDrive (Graph API)
  client_obs TEXT,
  internal_obs TEXT,
  updated_at TIMESTAMPTZ DEFAULT now()
);

ALTER TABLE documents ENABLE ROW LEVEL SECURITY;

CREATE POLICY "documents_access" ON documents
  FOR ALL USING (
    project_id IN (
      SELECT p.id FROM projects p
      JOIN clients c ON c.id = p.client_id
      WHERE c.consultor_id = auth.uid() OR c.user_id = auth.uid()
    )
  );

-- ============================================================
-- Formulário de informações do projeto
-- ============================================================
CREATE TABLE project_forms (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id UUID UNIQUE NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  submitted BOOLEAN DEFAULT false,
  -- Dados PJ
  razao_social TEXT,
  cnpj TEXT,
  representante_legal TEXT,
  cpf_representante TEXT,
  responsavel_tecnico TEXT,
  cpf_tecnico TEXT,
  contador TEXT,
  cpf_contador TEXT,
  outros_projetos_reidi BOOLEAN DEFAULT false,
  -- Dados do Projeto
  municipio TEXT,
  uf TEXT,
  distribuidora TEXT,
  uc TEXT,
  cusd TEXT,
  potencia_instalada NUMERIC,
  tensao_conexao NUMERIC,
  potencia_conexao NUMERIC,
  data_conclusao DATE,
  data_conexao DATE,
  fonte_geracao TEXT,
  descricao_projeto TEXT,
  licenca_ambiental TEXT,
  setor_projeto TEXT,
  -- Estimativas de Investimentos
  investimentos_mes_base TEXT,
  bens_com NUMERIC DEFAULT 0,
  bens_sem NUMERIC DEFAULT 0,
  servicos_com NUMERIC DEFAULT 0,
  servicos_sem NUMERIC DEFAULT 0,
  outros_com NUMERIC DEFAULT 0,
  outros_sem NUMERIC DEFAULT 0,
  updated_at TIMESTAMPTZ DEFAULT now()
);

ALTER TABLE project_forms ENABLE ROW LEVEL SECURITY;

CREATE POLICY "project_forms_access" ON project_forms
  FOR ALL USING (
    project_id IN (
      SELECT p.id FROM projects p
      JOIN clients c ON c.id = p.client_id
      WHERE c.consultor_id = auth.uid() OR c.user_id = auth.uid()
    )
  );

-- ============================================================
-- Trigger: atualizar updated_at automaticamente
-- ============================================================
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER documents_updated_at
  BEFORE UPDATE ON documents
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER project_forms_updated_at
  BEFORE UPDATE ON project_forms
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- ============================================================
-- Function: criar checklist padrão ao inserir projeto
-- ============================================================
CREATE OR REPLACE FUNCTION create_default_checklist()
RETURNS TRIGGER AS $$
DECLARE
  doc_names TEXT[] := ARRAY[
    'Estatuto Social ou Contrato Social',
    'Parecer de Acesso',
    'Contrato CUSD',
    'Licença Ambiental ou dispensa',
    'ID do Representante Legal',
    'ID do Responsável Técnico',
    'ID do Contador',
    'Procuração Específica',
    'Outros documentos (contratos, etc.)'
  ];
  doc_name TEXT;
BEGIN
  FOREACH doc_name IN ARRAY doc_names LOOP
    INSERT INTO documents (project_id, name) VALUES (NEW.id, doc_name);
  END LOOP;

  -- Criar formulário vazio para o projeto
  INSERT INTO project_forms (project_id) VALUES (NEW.id);

  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER project_after_insert
  AFTER INSERT ON projects
  FOR EACH ROW EXECUTE FUNCTION create_default_checklist();

-- ============================================================
-- Índices para performance
-- ============================================================
CREATE INDEX idx_clients_consultor ON clients(consultor_id);
CREATE INDEX idx_clients_user ON clients(user_id);
CREATE INDEX idx_projects_client ON projects(client_id);
CREATE INDEX idx_documents_project ON documents(project_id);
CREATE INDEX idx_project_forms_project ON project_forms(project_id);
