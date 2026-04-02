"use client"

import Image from "next/image"
import { Instagram } from "lucide-react"
import { useSound } from "@/hooks/use-sound"

const feedImages = [
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/12-0uLcT0IBQmWoUg0EQ2ySy1shq2324n.png",
    alt: "Modelo com biquini e shorts rosa na praia com flores",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/15.png-LFQ2pUg5pK74Ih0gdjVK9eZzXSRVYj.jpeg",
    alt: "Modelo sorrindo com top triangulo rosa na praia",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/1772310172340-zNWH6WjX08v4RsB1nBQ9GNeM63MTRm.png",
    alt: "Modelo com biquini azul em cenario boho",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/13-WZbhEsVq3PDJLACuzRD97bEVRIt166.png",
    alt: "Modelo com biquini azul vista traseira",
  },
]

export function InstagramSection() {
  const { playSound } = useSound()
  return (
    <section id="instagram" className="relative py-20 lg:py-28 overflow-hidden">
      {/* Dark background */}
      <div className="absolute inset-0 bg-[#0a0d12]" />

      <div className="relative mx-auto max-w-7xl px-4 lg:px-8">
        <div className="mb-14 text-center">
          <span className="inline-flex items-center gap-2 border-b border-white/20 pb-1 text-[10px] font-medium uppercase tracking-[0.3em] text-white/60">
            <Instagram className="h-3.5 w-3.5" />
            Instagram
          </span>
          <h2 className="mt-6 font-serif text-3xl font-bold text-white md:text-4xl lg:text-5xl text-balance">
            Acompanhe nosso dia a dia
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-white/50 leading-relaxed">
            Siga nosso perfil para novidades, lancamentos e inspiracoes de looks
            de praia.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-5">
          {feedImages.map((img, index) => (
            <a
              key={index}
              href="https://www.instagram.com/garotadapraia.centrosaquarema/"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => playSound("pop")}
              onMouseEnter={() => playSound("hover")}
              className="group relative aspect-square overflow-hidden border border-white/10"
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                sizes="(max-width: 768px) 50vw, 25vw"
              />
              <div className="absolute inset-0 bg-black/0 transition-all duration-500 group-hover:bg-black/50" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="flex h-12 w-12 items-center justify-center bg-white/0 transition-all duration-500 group-hover:bg-white/10 scale-50 opacity-0 group-hover:scale-100 group-hover:opacity-100">
                  <Instagram className="h-5 w-5 text-white" />
                </div>
              </div>
            </a>
          ))}
        </div>

        <div className="mt-12 text-center">
          <a
            href="https://www.instagram.com/garotadapraia.centrosaquarema/"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => playSound("pop")}
            onMouseEnter={() => playSound("hover")}
            className="inline-flex items-center gap-2 border border-white/20 px-6 py-3 text-[11px] font-medium uppercase tracking-[0.1em] text-white/80 transition-all duration-300 hover:bg-white/10 hover:border-white/40 hover:text-white"
          >
            <Instagram className="h-4 w-4" />
            Seguir no Instagram
          </a>
        </div>
      </div>
    </section>
  )
}
