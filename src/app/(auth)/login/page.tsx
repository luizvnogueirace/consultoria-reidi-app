"use client";

import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

type Stage = "initial" | "consultor" | "cliente" | "magic-sent";

export default function LoginPage() {
  const [stage, setStage] = useState<Stage>("initial");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  function handleConsultorLogin() {
    router.push("/dashboard");
  }

  function handleMagicLink() {
    if (email.trim()) {
      setStage("magic-sent");
    }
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

        {/* Seleção de Perfil */}
        {stage === "initial" && (
          <div className="flex flex-col gap-4 sm:flex-row">
            <Button onClick={() => setStage("consultor")} className="w-full">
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
            <Button onClick={handleConsultorLogin} className="mb-4 w-full">
              Entrar
            </Button>
            <button
              onClick={() => setStage("initial")}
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
            <Button onClick={handleMagicLink} className="mb-4 w-full">
              Enviar Link Mágico
            </Button>
            <button
              onClick={() => setStage("initial")}
              className="text-sm text-muted-foreground hover:text-primary"
            >
              Voltar
            </button>
          </div>
        )}

        {/* Magic Link Enviado */}
        {stage === "magic-sent" && (
          <div>
            <div className="mb-4 text-4xl text-primary">&#10003;</div>
            <h3 className="mb-2 text-xl font-bold">Link Enviado!</h3>
            <p className="text-muted-foreground">
              Verifique sua caixa de entrada em <strong>{email}</strong> e
              clique no link para acessar a plataforma.
            </p>
            <Button
              variant="secondary"
              className="mt-6"
              onClick={() => router.push("/projetos")}
            >
              Demo: Acessar como Cliente
            </Button>
            <br />
            <button
              onClick={() => {
                setStage("initial");
                setEmail("");
              }}
              className="mt-3 text-sm text-muted-foreground hover:text-primary"
            >
              Voltar ao início
            </button>
          </div>
        )}
      </Card>
    </div>
  );
}
