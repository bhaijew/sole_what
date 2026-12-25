import Link from "next/link";
import { ShieldCheck, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ChatDisabledPage() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center p-4">
      <div className="max-w-md w-full rounded-2xl border border-border/70 bg-card p-8 text-center shadow-sm space-y-4">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-600">
          <ShieldCheck className="h-7 w-7" />
        </div>
        <h1 className="text-xl font-bold text-foreground">
          Chat Inbox Disabled (Privacy Mode)
        </h1>
        <p className="text-sm text-muted-foreground leading-relaxed">
          Customer privacy ki wajah se dashboard par live WhatsApp chat viewing band kar di gayi hai.
          Aap ki automated WhatsApp alerts, AI Auto-Responder aur Broadcast services 100% normal kaam kar rahi hain.
        </p>
        <div className="pt-2">
          <Link href="/dashboard">
            <Button className="gap-2 rounded-lg">
              <ArrowLeft className="h-4 w-4" />
              Back to Dashboard
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
