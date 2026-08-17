import { Building2 } from "lucide-react"
import { cn } from "@/lib/utils"

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <div className={cn("flex items-center gap-3", light ? "text-primary-foreground" : "text-foreground")}>
      <div className="flex size-9 items-center justify-center rounded-full border border-current/30">
        <Building2 className="size-4" />
      </div>
      <div>
        <p className="font-serif text-lg leading-none">Bouchra</p>
        <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.25em] opacity-65">Hotel operations</p>
      </div>
    </div>
  )
}
