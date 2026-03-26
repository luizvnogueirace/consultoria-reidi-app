"use client";

import Link from "next/link";
import Image from "next/image";
import { LogOut, ArrowLeft } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";

interface HeaderProps {
  title: string;
  subtitle?: string;
  userName?: string;
  backHref?: string;
  backLabel?: string;
}

export function Header({
  title,
  subtitle,
  userName,
  backHref,
  backLabel,
}: HeaderProps) {
  const router = useRouter();
  const supabase = createClient();

  async function handleLogout() {
    await supabase.auth.signOut();
    router.push("/login");
  }

  return (
    <header className="flex items-center justify-between bg-card p-4 shadow-md">
      <div className="flex items-center gap-4">
        <Image
          src="https://i.ibb.co/JRL355DS/logo-simbolo.png"
          alt="REIDI SMAV"
          width={40}
          height={40}
          className="h-10 w-auto"
        />
        <div>
          <h1 className="text-2xl font-bold text-muted-foreground">{title}</h1>
          {subtitle && (
            <p className="text-sm text-muted-foreground">{subtitle}</p>
          )}
        </div>
      </div>
      <div className="flex items-center gap-4">
        {userName && <span className="text-sm">Olá, {userName}</span>}
        {backHref ? (
          <Link
            href={backHref}
            className="flex items-center gap-1 text-muted-foreground hover:text-primary"
          >
            <ArrowLeft size={16} />
            {backLabel ?? "Voltar"}
          </Link>
        ) : (
          <button
            onClick={handleLogout}
            className="flex items-center gap-1 text-muted-foreground hover:text-primary"
          >
            <LogOut size={16} /> Sair
          </button>
        )}
      </div>
    </header>
  );
}
