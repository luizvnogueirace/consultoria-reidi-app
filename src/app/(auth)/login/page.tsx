"use client";

import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { createClient } from "@/lib/supabase/client";

type Stage = "initial" | "consultor" | "cliente" | "magic-sent";

export default function LoginPage() {
  const [stage, setStage] = useState<Stage>("initial");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const router = useRouter();
  const supabase = createClient();

  async function handleConsultorLogin() {
    setLoading(true);
    setError("");

    const { error: authError } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (authError) {
      setError("E-mail ou senha inválidos.");
      setLoading(false);
      return;
    }

    router.push("/dashboard");
  }

  async function handleMagicLink() {
    setLoading(true);
    setError("");

    const { error: authError } = await supabase.auth.signInWithOtp({
      email,
      options: {
        emailRedirectTo: `${window.location.origin}/projetos`,
      },
    });

    if (authError) {
      setError("Erro ao enviar link. Verifique o e-mail.");
      setLoading(false);
      return;
    }

    setStage("magic-sent");
    setLoading(false);
  }

  return (
    <div className="flex min-h-screen items-center justify-center p-4">
      <Card className="w-full max-w-md text-center">
        <Image
          src="https://i.ibb.co/JRL355DS/logo-simbolo.png"
          alt="REIDI SMAV"
          width={96}
          height={96}
          className="mx-auto mb-4 h-24 w-auto"
        />
        <h1 className="mb-2 text-3xl font-bold text-muted-foreground">
          REIDI SMAV
        </h1>
        <p className="mb-8 text-muted-foreground">
          Acesso à plataforma de consultoria
        </p>

        {error && (
          <p className="mb-4 rounded-lg bg-destructive/10 p-3 text-sm text-destructive">
            {error}
          </p>
        )}

        {/* Seleção de Perfil */}
        {stage === "initial" && (
          <div className="flex flex-col gap-4 sm:flex-row">
            <Button
              onClick={() => setStage("consultor")}
              className="w-full"
            >
              Entrar como Consultor
            </Button>
            <Button
              variant="secondary"
              onClick={() => setStage("cliente")}
              className="w-full"
            >
              Entrar como Cliente
            </Button>
          </div>
        )}

        {/* Login Consultor */}
        {stage === "consultor" && (
          <div>
            <div className="mb-4 text-left">
              <label className="mb-2 block text-muted-foreground">Email</label>
              <Input
                type="email"
                placeholder="seuemail@exemplo.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div className="mb-6 text-left">
              <label className="mb-2 block text-muted-foreground">Senha</label>
              <Input
                type="password"
                placeholder="********"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleConsultorLogin()}
              />
            </div>
            <Button
              onClick={handleConsultorLogin}
              disabled={loading}
              className="mb-4 w-full"
            >
              {loading ? "Entrando..." : "Entrar"}
            </Button>
            <button
              onClick={() => {
                setStage("initial");
                setError("");
              }}
              className="text-sm text-muted-foreground hover:text-primary"
            >
              Voltar
            </button>
          </div>
        )}

        {/* Login Cliente (Magic Link) */}
        {stage === "cliente" && (
          <div>
            <div className="mb-4 text-left">
              <label className="mb-2 block text-muted-foreground">Email</label>
              <Input
                type="email"
                placeholder="seuemail@exemplo.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleMagicLink()}
              />
            </div>
            <p className="my-4 text-sm text-muted-foreground">
              Um link de acesso será enviado para seu e-mail.
            </p>
            <Button
              onClick={handleMagicLink}
              disabled={loading}
              className="mb-4 w-full"
            >
              {loading ? "Enviando..." : "Enviar Link Mágico"}
            </Button>
            <button
              onClick={() => {
                setStage("initial");
                setError("");
              }}
              className="text-sm text-muted-foreground hover:text-primary"
            >
              Voltar
            </button>
          </div>
        )}

        {/* Magic Link Enviado */}
        {stage === "magic-sent" && (
          <div>
            <div className="mb-4 text-4xl text-primary">✓</div>
            <h3 className="mb-2 text-xl font-bold">Link Enviado!</h3>
            <p className="text-muted-foreground">
              Verifique sua caixa de entrada em <strong>{email}</strong> e
              clique no link para acessar a plataforma.
            </p>
            <button
              onClick={() => {
                setStage("initial");
                setEmail("");
              }}
              className="mt-6 text-sm text-muted-foreground hover:text-primary"
            >
              Voltar ao início
            </button>
          </div>
        )}
      </Card>
    </div>
  );
}
