"use client"

import Image from "next/image"
import { Instagram, MapPin, Clock, Mail, Phone } from "lucide-react"
import { useSound } from "@/hooks/use-sound"

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  )
}

export function Footer() {
  const { playSound } = useSound()

  return (
    <footer id="contato" className="bg-[#080a0e] text-white">
      {/* Main footer content */}
      <div className="mx-auto max-w-7xl px-4 py-14 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4">

          {/* Brand */}
          <div className="flex flex-col gap-5 lg:col-span-1">
            <div className="flex items-center gap-3">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/lOGO-3xW9umXDaa2VIXRcxsN1t5mZHRPz2t.png"
                alt="Garota Da Praia"
                width={40}
                height={40}
                className="h-9 w-9"
              />
              <span className="font-serif text-xl font-bold tracking-tight text-white">
                Garota Da Praia
              </span>
            </div>
            <p className="max-w-xs text-sm leading-relaxed text-white/50">
              Moda praia feminina feita com amor. Peças unicas para voce se
              sentir linda e confiante na praia, piscina ou onde quiser.
            </p>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#5a7fc0]">
              Venha e se encante!
            </p>
            <div className="flex items-center gap-2 mt-1">
              <a
                href="https://www.instagram.com/garotadapraia.centrosaquarema/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                onClick={() => playSound("pop")}
                onMouseEnter={() => playSound("hover")}
                className="flex h-9 w-9 items-center justify-center border border-white/15 text-white/40 transition-all duration-300 hover:border-white/30 hover:text-white"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href="https://wa.me/5521997236876"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                onClick={() => playSound("pop")}
                onMouseEnter={() => playSound("hover")}
                className="flex h-9 w-9 items-center justify-center border border-white/15 text-white/40 transition-all duration-300 hover:border-[#25D366] hover:text-[#25D366]"
              >
                <WhatsAppIcon className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Contato */}
          <div className="flex flex-col gap-5">
            <h3 className="text-xs font-semibold uppercase tracking-[0.15em] text-white/30">
              Contato
            </h3>
            <div className="flex flex-col gap-4">
              <a
                href="https://wa.me/5521997236876"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => playSound("click")}
                onMouseEnter={() => playSound("hover")}
                className="flex items-center gap-3 text-sm text-white/60 transition-colors hover:text-[#5a7fc0]"
              >
                <WhatsAppIcon className="h-4 w-4 shrink-0" />
                (21) 99723-6876
              </a>
              <a
                href="mailto:contato@garotadapraia.com.br"
                onClick={() => playSound("click")}
                onMouseEnter={() => playSound("hover")}
                className="flex items-center gap-3 text-sm text-white/60 transition-colors hover:text-[#5a7fc0]"
              >
                <Mail className="h-4 w-4 shrink-0" />
                contato@garotadapraia.com.br
              </a>
            </div>
            <div className="flex items-start gap-3 mt-2 text-sm text-white/40">
              <Clock className="h-4 w-4 shrink-0 mt-0.5" />
              <div>
                <p>Seg a Sex: 9h as 19h</p>
                <p>Sab e Dom: 9h as 21h</p>
              </div>
            </div>
          </div>

          {/* Contato Administrativo */}
          <div className="flex flex-col gap-5 lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.15em] text-white/30">
              Contato Administrativo
            </h3>
            <p className="text-sm leading-relaxed text-white/45">
              Para trocas, devoluções, tabela de medidas, duvidas sobre produtos
              ou qualquer outra informacao, entre em contato diretamente conosco:
            </p>
            <div className="flex flex-col gap-4">
              <a
                href="mailto:contato.lojagarotadapraia@gmail.com"
                onClick={() => playSound("click")}
                onMouseEnter={() => playSound("hover")}
                className="flex items-start gap-3 text-sm text-white/60 transition-colors hover:text-[#5a7fc0]"
              >
                <Mail className="h-4 w-4 shrink-0 mt-0.5" />
                <span className="break-all">contato.lojagarotadapraia@gmail.com</span>
              </a>
              <a
                href="https://wa.me/5522999406681"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => playSound("click")}
                onMouseEnter={() => playSound("hover")}
                className="flex items-center gap-3 text-sm text-white/60 transition-colors hover:text-[#5a7fc0]"
              >
                <Phone className="h-4 w-4 shrink-0" />
                +55 22 99940-6681
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/8">
        <div className="mx-auto max-w-7xl px-4 py-5 lg:px-8">
          <p className="text-center text-xs text-white/25">
            {'Garota da Praia - Todos os direitos reservados - 2026'}
          </p>
        </div>
      </div>
    </footer>
  )
}
