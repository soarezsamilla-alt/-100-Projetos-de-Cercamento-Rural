
"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { 
  Check, 
  X, 
  Zap, 
  Beef, 
  TrendingDown, 
  Sprout, 
  ClipboardList, 
  ShieldCheck, 
  Download, 
  MessageSquare, 
  Star,
  LayoutGrid,
  Mountain,
  DraftingCompass,
  Instagram,
  Mail,
  Clock,
  ArrowRight
} from "lucide-react";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { PurchaseNotification } from "@/components/PurchaseNotification";
import Autoplay from "embla-carousel-autoplay";
import Image from "next/image";

export default function Home() {
  const [isUpsellOpen, setIsUpsellOpen] = useState(false);
  const [timeLeft, setTimeLeft] = useState(600); // 10 minutes in seconds

  useEffect(() => {
    if (!isUpsellOpen) return;
    
    if (timeLeft <= 0) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [isUpsellOpen, timeLeft]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const sampleImages = [
    "https://www.image2url.com/r2/default/images/1781989584372-6e814638-793a-423a-9572-3c81fb0c0346.png",
    "https://www.image2url.com/r2/default/images/1781989610736-b5a9da48-5b7a-4bae-ad78-2831faf73e27.png",
    "https://www.image2url.com/r2/default/images/1781989635777-9cb9c43b-cc94-4969-a4d4-613ce972e4e4.png",
    "https://www.image2url.com/r2/default/images/1781989665146-b1c156da-36fe-43f9-bc31-8d82bee523e4.png",
    "https://www.image2url.com/r2/default/images/1781989704480-d94802a0-2c5f-4bb0-aadd-d9eaa13a26f1.jpeg",
    "https://www.image2url.com/r2/default/images/1781989730280-bcd413ca-eafd-415b-9643-f60f848b914a.png",
    "https://www.image2url.com/r2/default/images/1781989748882-58f75c02-c482-4a56-959c-0c2d84b91a70.png",
    "https://www.image2url.com/r2/default/images/1781989767772-ace79253-15de-4eae-a866-6679f36381dc.png",
    "https://www.image2url.com/r2/default/images/1781989787723-38bb21f8-c5df-431a-b6a1-5c39d2071fac.png",
    "https://www.image2url.com/r2/default/images/1781989813616-6df0b781-3fb3-4f0f-9a25-bd7bed4624ee.png"
  ];

  return (
    <div className="flex flex-col min-h-screen">
      {/* HERO */}
      <section className="relative bg-[#1a3d08] py-20 md:py-32 overflow-hidden hero-pattern">
        <div className="container mx-auto px-4 relative z-10 text-center">
          <Badge className="relative overflow-hidden bg-primary/20 text-[#C0DD97] border-[#639922]/50 mb-6 px-3 py-0.5 text-xs font-bold tracking-[0.2em] uppercase rounded-full after:content-[''] after:absolute after:top-0 after:left-0 after:w-full after:h-full after:bg-gradient-to-r after:from-transparent after:via-white/20 after:to-transparent after:animate-shimmer">
            Edição Premium 2026
          </Badge>
          <h1 className="text-white text-[38px] md:text-[38px] mb-6 max-w-5xl mx-auto animate-fade-up leading-tight">
            +100 Projetos de<br />
            <span className="text-[#CCD62D]">Cercamento Rural</span><br />
            que transforma sua terra solta em propriedade produtiva
          </h1>
          <p className="text-[#C0DD97]/80 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed font-normal animate-fade-up [animation-delay:100ms]">
            A maior biblioteca de projetos de cercamento do Brasil — com +100 plantas profissionais com medidas reais, tipos de arame, postes, porteiras e divisão estratégica.
          </p>

          <div className="mb-12 animate-fade-up [animation-delay:150ms] max-w-7xl mx-auto">
            <div className="animate-float">
              <Image 
                src="https://www.image2url.com/r2/default/images/1780796215295-2adfc9cd-7e99-4ec4-b656-4eb675920789.png" 
                alt="Mockup premium dos projetos de cercamento rural"
                width={1400}
                height={840}
                className="w-full h-auto"
                priority
                data-ai-hint="product mockup"
              />
            </div>
          </div>

          <div className="flex flex-col items-center gap-4 animate-fade-up [animation-delay:200ms]">
            <Button size="lg" asChild className="bg-[#CCD62D] text-[#1a3d08] hover:bg-[#b8c028] font-headline text-2xl h-16 px-12 rounded-lg shadow-xl shadow-black/20 animate-pulse-button border-none">
              <a href="#pricing">Quero Meu Projeto por R$ 9,90</a>
            </Button>
            <p className="text-[#C0DD97]/60 text-sm flex items-center gap-2 font-body">
              < Star className="h-4 w-4 fill-[#CCD62D] text-[#CCD62D]" /> Acesso imediato · 7 dias de garantia
            </p>
          </div>
        </div>
      </section>

      {/* PROBLEMS */}
      <section className="py-20 bg-[#F5F3EE]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <span className="text-xs font-bold tracking-[0.2em] text-[#3B6D11] uppercase block mb-4">Por que sua terra produz menos do que poderia</span>
            <h2 className="text-3xl md:text-5xl text-[#1a1a18] mb-4">Sem Cercamento Correto, Você Está Perdendo Dinheiro Todo Dia</h2>
            <p className="text-[#444441] text-lg max-w-2xl mx-auto font-body">A maioria dos pequenos produtores cerca no olho — e paga caro por isso.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: <Beef className="h-6 w-6 text-[#A32D2D]" />, title: "Animal no lugar errado", desc: "Sem divisão de piquetes, o gado come o pasto antes de recuperar — e você compra ração desnecessária." },
              { icon: <TrendingDown className="h-6 w-6 text-[#A32D2D]" />, title: "Material desperdiçado", desc: "Arame errado, postes mal espaçados, porteiras no lugar errado — dinheiro jogado fora na primeira semana." },
              { icon: <Sprout className="h-6 w-6 text-[#A32D2D]" />, title: "Plantio invadido", desc: "Sem separar as zonas produtivas, animal invade cultura e destrói o que levou meses para crescer." },
              { icon: <ClipboardList className="h-6 w-6 text-[#A32D2D]" />, title: "Projeto inexistente", desc: "Você busca referência rasa no YouTube sem medidas e sem clareza para executar." }
            ].map((p, idx) => (
              <Card key={idx} className="bg-white border-[#D3D1C7] shadow-sm hover:shadow-md transition-all">
                <CardContent className="p-8 text-center">
                  <div className="w-14 h-14 bg-[#FCEBEB] rounded-xl flex items-center justify-center mx-auto mb-6">
                    {p.icon}
                  </div>
                  <h3 className="text-lg font-bold mb-3 font-body">{p.title}</h3>
                  <p className="text-sm text-[#444441] leading-relaxed font-body">{p.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* SAMPLES CAROUSEL */}
      <section className="py-20 bg-white overflow-hidden">
        <div className="container mx-auto px-4 text-center mb-12">
          <span className="text-xs font-bold tracking-[0.2em] text-[#3B6D11] uppercase block mb-4">Um pouco do material que você vai receber</span>
          <h2 className="text-3xl md:text-5xl text-[#1a1a18] mb-4">Veja Exemplos Reais das Páginas do Projeto</h2>
          <p className="text-[#444441] text-lg max-w-2xl mx-auto mb-16 font-body">Padrão editorial profissional — medidas visíveis, zonas identificadas e especificação de material.</p>

          <Carousel 
            plugins={[Autoplay({ delay: 3000, stopOnInteraction: false })]}
            opts={{ loop: true }}
            className="max-w-[2400px] mx-auto px-4 md:px-12 relative group"
          >
            <CarouselContent>
              {sampleImages.map((src, idx) => (
                <CarouselItem key={idx}>
                  <div className="relative w-full h-[600px] md:h-[1500px] flex items-center justify-center">
                    <Image 
                      src={src} 
                      alt={`Amostra do projeto de cercamento ${idx + 1}`}
                      fill
                      className="object-contain"
                      priority={idx === 0}
                      data-ai-hint="technical plan"
                    />
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="flex left-2 md:left-10 h-8 w-8 bg-white/95 border-2 border-[#C0DD97] text-[#1a3d08] hover:bg-white hover:text-[#3B6D11] shadow-2xl transition-all z-20" />
            <CarouselNext className="flex right-2 md:right-10 h-8 w-8 bg-white/95 border-2 border-[#C0DD97] text-[#1a3d08] hover:bg-white hover:text-[#3B6D11] shadow-2xl transition-all z-20" />
          </Carousel>
          
          <div className="mt-16 p-6 bg-[#EAF3DE] border border-[#C0DD97] rounded-xl max-w-2xl mx-auto">
            <p className="text-[#27500A] text-sm font-body">
              <strong>Observação importante:</strong> Todos os +100 projetos seguem este padrão editorial premium com medidas em metros e especificação completa de material.
            </p>
          </div>
        </div>
      </section>

      {/* BEFORE / AFTER */}
      <section className="py-20 bg-white border-y">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <span className="text-xs font-bold tracking-[0.2em] text-[#3B6D11] uppercase block mb-4">A diferença entre improvisar e ter um projeto</span>
            <h2 className="text-3xl md:text-5xl text-[#1a1a18] mb-4">O Que Muda Quando Você Para de Cercar no Olho</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <Card className="bg-[#FCEBEB] border-[#F7C1C1]">
              <CardContent className="p-10">
                <span className="text-[10px] font-bold tracking-[0.2em] text-[#A32D2D] uppercase block mb-4">Antes</span>
                <h3 className="text-2xl text-[#A32D2D] mb-6 font-headline">O Caos da Improvisação</h3>
                <ul className="space-y-4">
                  {[
                    "Cerca que não segura o animal certo",
                    "Arame e poste comprado em excesso",
                    "Piquetes mal dimensionados",
                    "Porteiras no lugar errado",
                    "Cultura invadida por animal",
                    "Terra dividida de forma ineficiente"
                  ].map((item, idx) => (
                    <li key={idx} className="flex gap-3 text-sm text-[#444441] font-body">
                      <span className="w-5 h-5 rounded-full bg-[#F7C1C1] text-[#A32D2D] flex items-center justify-center shrink-0"><X className="h-3 w-3" /></span>
                      {item}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
            <Card className="bg-[#EAF3DE] border-[#C0DD97]">
              <CardContent className="p-10">
                <span className="text-[10px] font-bold tracking-[0.2em] text-[#3B6D11] uppercase block mb-4">Depois</span>
                <h3 className="text-2xl text-[#27500A] mb-6 font-headline">Propriedade que Funciona</h3>
                <ul className="space-y-4">
                  {[
                    "Cada área delimitada with medida clara",
                    "Material calculado — sem desperdício",
                    "Piquetes no tamanho certo para rotação",
                    "Porteiras posicionadas para manejo",
                    "Zonas produtivas separadas e protegidas",
                    "Terra trabalhando no potencial máximo"
                  ].map((item, idx) => (
                    <li key={idx} className="flex gap-3 text-sm text-[#444441] font-body">
                      <span className="w-5 h-5 rounded-full bg-[#C0DD97] text-[#27500A] flex items-center justify-center shrink-0"><Check className="h-3 w-3" /></span>
                      {item}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="py-20 bg-[#1a3d08]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <span className="text-xs font-bold tracking-[0.2em] text-[#CCD62D] uppercase block mb-4">Números que provam</span>
            <h2 className="text-3xl md:text-5xl text-white mb-4">Projetos Altamente Dimensionados, Não Ideias Vagas</h2>
            <p className="text-[#C0DD97]/70 text-lg max-w-2xl mx-auto font-body">Cada projeto foi desenhado com medidas reais em metros.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-1 bg-white/10 rounded-2xl overflow-hidden">
            {[
              { num: "+100", label: "Projetos Completos" },
              { num: "0,5–10ha", label: "Hectares Cobertos" },
              { num: "6", label: "Tipos de Criação" },
              { num: "5", label: "Biomas Brasileiros" },
              { num: "R$8K+", label: "Economia Material" },
              { num: "100%", label: "Medidas Testadas" },
              { num: "Fácil", label: "Passo a Passo" },
              { num: "∞", label: "Acesso Vitalício" }
            ].map((s, idx) => (
              <div key={idx} className="bg-white/5 p-8 text-center">
                <div className="text-[#CCD62D] text-4xl md:text-5xl font-headline mb-2">{s.num}</div>
                <div className="text-[#C0DD97]/70 text-[10px] md:text-xs font-bold uppercase tracking-widest font-body">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTENTS GRID */}
      <section className="py-24 bg-[#F5F3EE]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <span className="text-xs font-bold tracking-[0.2em] text-[#3B6D11] uppercase block mb-4">O que você vai receber hoje</span>
            <h2 className="text-3xl md:text-5xl text-[#1a1a18] mb-4">+100 Projetos Organizados Para Você Encontrar o Seu</h2>
            <p className="text-[#444441] text-lg max-w-2xl mx-auto font-body">Seja qual for o seu tamanho de terra, tem projeto para você.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
            {[
              { icon: <LayoutGrid />, num: "40", title: "Por Tamanho de Terreno", desc: "Projetos para 0,5ha, 1ha, 2ha, 3ha, 5ha e 10ha." },
              { icon: <Beef />, num: "30", title: "Por Tipo de Criação", desc: "Bovinos, ovinos, caprinos, suínos e aves." },
              { icon: <Mountain />, num: "20", title: "Por Bioma Brasileiro", desc: "Cerrado, Mata Atlântica, Caatinga, Amazônia e Pampa." },
              { icon: <Zap />, num: "10", title: "Projetos Especiais", desc: "Cerca elétrica, agrofloresta e rotação intensiva." },
              { icon: <Star />, num: "06", title: "Bônus Exclusivos", desc: "Receba todos os 6 guias e planilhas estratégicas." }
            ].map((c, idx) => (
              <Card key={idx} className="bg-white border-[#D3D1C7] p-8">
                <div className="flex gap-6 items-start">
                  <div className="text-[#CCD62D] text-5xl font-headline">{c.num}</div>
                  <div>
                    <h3 className="text-lg font-bold mb-2 font-body">{c.title}</h3>
                    <p className="text-sm text-[#444441] leading-relaxed font-body">{c.desc}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
          <div className="mt-16 text-center">
            <Button size="lg" asChild className="bg-[#3B6D11] text-white hover:bg-[#27500A] font-headline text-2xl h-16 px-12 rounded-lg animate-pulse-button border-none">
              <a href="#pricing">Quero Meu Projeto por R$ 9,90</a>
            </Button>
            <p className="mt-4 text-xs text-[#444441] font-semibold uppercase tracking-widest font-body">Acesso vitalício · Download imediato</p>
          </div>
        </div>
      </section>

      {/* BONUS */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <span className="text-xs font-bold tracking-[0.2em] text-[#3B6D11] uppercase block mb-4">Você produtor merece ainda mais</span>
            <h2 className="text-3xl md:text-5xl text-[#1a1a18] mb-4">Quem Garante o Plano Pro Leva Estes Bônus Estratégicos</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {[
              { num: "01", title: "Tabela de Materiais", desc: "Lista exata de arame, postes e grampos para cada projeto.", price: "R$ 37,90", image: "https://www.image2url.com/r2/default/images/1781988345139-ee7aff17-23ca-4923-bc05-4f26369ba184.png" },
              { num: "02", title: "Planilha de Custo", desc: "Calculadora editável que estima o custo total do cercamento.", price: "R$ 37,90", image: "https://www.image2url.com/r2/default/images/1781988664166-50c7efd5-86a3-4c21-8683-bf005922a026.png" },
              { num: "03", title: "Guia Cerca Elétrica", desc: "Como dimensionar eletrificador e aterramento.", price: "R$ 37,90", image: "https://www.image2url.com/r2/default/images/1781988704762-89d132d0-82c8-4f18-b372-858b43c67b82.png" },
              { num: "04", title: "Manual de Manutenção", desc: "Como aumentar a vida útil da sua cerca por anos.", price: "R$ 37,90", image: "https://www.image2url.com/r2/default/images/1781988760291-7ecc1303-a605-4016-afc8-8fae587822a3.png" },
              { num: "05", title: "Guia de Piquetes", desc: "Como calcular a rotação de pasto pelo rebanho.", price: "R$ 37,90", image: "https://www.image2url.com/r2/default/images/1781988843477-dd6afb0b-f1b4-4349-b9d3-4de62682aadc.png" },
              { num: "06", title: "Checklist de Execução", desc: "Passo a passo prático para o dia do trabalho.", price: "R$ 37,90", image: "https://www.image2url.com/r2/default/images/1781988907216-90882069-d1e4-4640-a0f5-67f47b446a49.png" }
            ].map((b, idx) => (
              <div key={idx} className="relative group">
                <div className="absolute -inset-0.5 bg-gradient-to-tr from-[#C0DD97] via-[#CCD62D] to-[#3B6D11] rounded-2xl opacity-100 blur-sm"></div>
                <Card 
                  className="relative bg-white border-none p-10 overflow-hidden min-h-[420px] flex flex-col justify-between shadow-sm transition-all duration-300 md:rounded-2xl"
                >
                  <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                    <div className="text-5xl font-headline">{b.num}</div>
                  </div>
                  
                  <div>
                    <Badge className="bg-[#FAEEDA] text-[#854F0B] hover:bg-[#FAEEDA] font-bold text-[10px] tracking-widest uppercase mb-4 font-body">Bônus {b.num}</Badge>
                    
                    <div className="mb-6 animate-float">
                      <Image 
                        src={b.image}
                        alt={`Mão segurando ${b.title}`}
                        width={300}
                        height={220}
                        className="w-full h-auto max-w-[220px] mx-auto transition-transform group-hover:scale-105 duration-500"
                        data-ai-hint="hand holding"
                      />
                    </div>

                    <h3 className="text-xl font-bold mb-3 font-body">{b.title}</h3>
                    <p className="text-sm text-[#444441] leading-relaxed mb-4 font-body">{b.desc}</p>
                  </div>
                  
                  <div className="text-xs font-semibold mt-auto border-t pt-4 font-body">
                    <span className="text-[#444441]/50 line-through mr-2">{b.price}</span>
                    <span className="text-[#3B6D11] uppercase tracking-widest font-bold">Grátis</span>
                  </div>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section className="py-24 bg-[#1a3d08]" id="pricing">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <span className="text-xs font-bold tracking-[0.2em] text-[#CCD62D] uppercase block mb-4">Garanta agora com preço especial</span>
            <h2 className="text-3xl md:text-5xl text-white mb-4">Escolha Seu Plano</h2>
            <p className="text-[#C0DD97]/70 text-lg max-w-2xl mx-auto font-body">Ambas as opções incluem acesso vitalício e 7 dias de garantia total.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* PLANO BÁSICO */}
            <Card className="bg-white/5 border-white/10 text-white p-6 md:p-8 flex flex-col items-center">
              <h3 className="text-3xl font-headline mb-1 text-center">Básico</h3>
              <p className="text-sm text-[#C0DD97]/60 mb-2 md:mb-4 text-center font-body">Tudo que você precisa para cercar certo.</p>
              <div className="mb-2 md:mb-4 text-center">
                <span className="text-xs text-white/30 line-through block mb-0.5 font-body">De R$ 97,00 por</span>
                <div className="text-6xl font-headline text-[#CCD62D] leading-none mb-1">R$9,90</div>
                <span className="text-xs text-[#C0DD97]/50 uppercase tracking-widest block font-body">Pagamento único · Acesso vitalício</span>
              </div>
              
              <div className="mb-2 md:mb-4 w-full animate-float">
                <Image 
                  src="https://www.image2url.com/r2/default/images/1780799719356-ddf824f5-6a51-4069-99c8-65cc23367889.png" 
                  alt="Mockup premium Básico"
                  width={600}
                  height={360}
                  className="w-full h-auto"
                  data-ai-hint="product mockup"
                />
              </div>

              <ul className="space-y-1 mb-4 md:mb-6 w-full">
                {["+100 projetos completos", "Acesso imediato", "Garantia de 7 dias", "Atualizações gratuitas"].map((f, i) => (
                  <li key={i} className="flex gap-3 text-sm text-[#C0DD97]/80 italic font-body">
                    <Check className="h-4 w-4 text-[#CCD62D] shrink-0" /> {f}
                  </li>
                ))}
              </ul>
              <Button 
                onClick={() => setIsUpsellOpen(true)}
                variant="outline" 
                className="w-full bg-white/10 border-white/20 hover:bg-white/20 text-white font-headline text-xl h-14 animate-pulse-button border-none"
              >
                Garantir Básico
              </Button>
            </Card>

            {/* PLANO PRO */}
            <Card className="bg-[#639922]/15 border-[#CCD62D] text-white p-6 md:p-8 relative flex flex-col items-center">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#CCD62D] text-[#1a3d08] px-4 py-1 text-[10px] font-bold tracking-widest uppercase rounded-md shadow-lg font-body">
                ★ Mais Escolhido ★
              </div>
              <h3 className="text-3xl font-headline mb-1 text-center">Pro</h3>
              <p className="text-sm text-[#C0DD97]/60 mb-2 md:mb-4 text-center font-body">Material completo + 6 bônus exclusivos.</p>
              <div className="mb-2 md:mb-4 text-center font-body">
                <span className="text-xs text-white/30 line-through block mb-0.5">De R$ 197,00 por</span>
                <div className="text-6xl font-headline text-[#CCD62D] leading-none mb-1">R$27,90</div>
                <span className="text-xs text-[#C0DD97]/50 uppercase tracking-widest block">Acesso vitalício + Bônus</span>
              </div>
              
              <div className="mb-2 md:mb-4 w-full animate-float">
                <Image 
                  src="https://www.image2url.com/r2/default/images/1780796215295-2adfc9cd-7e99-4ec4-b656-4eb675920789.png" 
                  alt="Mockup premium Pro"
                  width={600}
                  height={360}
                  className="w-full h-auto"
                  data-ai-hint="product mockup"
                />
              </div>

              <ul className="space-y-1 mb-4 md:mb-6 w-full font-body">
                <li className="flex gap-3 text-sm text-[#C0DD97]/80 font-bold">
                  <Check className="h-4 w-4 text-[#CCD62D] shrink-0" /> Tudo do Plano Básico
                </li>
                {["Tabela de Materiais", "Planilha de Custo", "Guia Cerca Elétrica", "Manual Manutenção", "Guia de Piquetes", "Checklist Execução"].map((f, i) => (
                  <li key={i} className="flex gap-3 text-sm text-[#C0DD97]/80">
                    <Check className="h-4 w-4 text-[#CCD62D] shrink-0" /> <span className="text-[#CCD62D] font-bold">BÔNUS:</span> {f}
                  </li>
                ))}
              </ul>
              <Button asChild className="w-full bg-[#CCD62D] text-[#1a3d08] hover:bg-[#b8c028] font-headline text-xl h-14 shadow-lg animate-pulse-button border-none">
                <a href="https://pay.wiapy.com/v-aRN4q-Y9D" target="_blank" rel="noopener noreferrer">
                  Quero o Plano Pro
                </a>
              </Button>
              <p className="mt-4 text-xs text-[#CCD62D] font-bold animate-pulse text-center uppercase tracking-tighter font-body">
                Você NÃO vai encontrar esse preço depois.
              </p>
            </Card>
          </div>
          <p className="text-center mt-12 text-sm text-[#C0DD97]/40 tracking-wider font-body">🔒 Pagamento 100% seguro &nbsp;⚡ Acesso imediato</p>
        </div>
      </section>

      {/* UPSELL MODAL */}
      <Dialog open={isUpsellOpen} onOpenChange={setIsUpsellOpen}>
        <DialogContent className="w-[95vw] max-w-[400px] bg-[#1a3d08] text-white border-[#CCD62D] p-0 overflow-hidden sm:max-w-[400px]">
          <div className="bg-[#CCD62D] text-[#1a3d08] py-3 text-center text-xs font-bold tracking-[0.2em] uppercase">
             ★ Oferta de Upgrade Única ★
          </div>
          
          <div className="p-6">
            <div className="flex justify-between items-center mb-6">
              <div className="flex items-center gap-2 text-[#CCD62D]">
                <Clock className="h-4 w-4 animate-pulse" />
                <span className="font-headline text-2xl tracking-widest">{formatTime(timeLeft)}</span>
              </div>
              <Badge variant="outline" className="border-[#CCD62D] text-[#CCD62D] font-body text-[10px] uppercase font-bold tracking-widest">
                Expira em Breve
              </Badge>
            </div>

            <DialogHeader className="mb-6 text-center">
              <DialogTitle className="text-3xl font-headline text-white leading-tight">
                Leve o <span className="text-[#CCD62D]">Plano Pro</span> por apenas <span className="text-[#CCD62D]">R$ 19,90</span>
              </DialogTitle>
              <DialogDescription className="text-[#C0DD97]/80 text-sm font-body">
                Por que escolher o Pro? É a opção mais completa para sua terra:
              </DialogDescription>
            </DialogHeader>

            <ul className="space-y-2.5 mb-8">
              {[
                "Todos os 6 Bônus Exclusivos inclusos",
                "Suporte VIP prioritário via WhatsApp",
                "Acesso a novos projetos antes de todos",
                "Economia real de tempo e materiais"
              ].map((item, idx) => (
                <li key={idx} className="flex gap-3 text-sm font-body">
                  <Check className="h-5 w-5 text-[#CCD62D] shrink-0" />
                  <span className="text-white/90">{item}</span>
                </li>
              ))}
            </ul>

            <div className="space-y-4">
              <Button asChild className="w-full bg-[#CCD62D] text-[#1a3d08] hover:bg-[#b8c028] font-headline text-2xl h-14 shadow-xl border-none animate-pulse-button">
                <a href="https://pay.wiapy.com/CvpfzdFE54V" target="_blank" rel="noopener noreferrer">
                  Sim! Eu quero o Plano Pro <ArrowRight className="ml-2 h-5 w-5" />
                </a>
              </Button>
              
              <a 
                href="https://pay.wiapy.com/5Y96ViYCPmn"
                className="w-full block text-center text-[10px] text-white hover:text-white uppercase tracking-widest font-bold font-body transition-colors"
              >
                Não, obrigado. Quero continuar com o Básico.
              </a>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* INSTAGRAM SECTION */}
      <section className="pt-16 pb-6 bg-[#0a1405] text-white overflow-hidden">
        <div className="container mx-auto px-4 text-center">
          <Badge className="bg-[#CCD62D]/10 text-[#CCD62D] border-[#CCD62D]/20 mb-4 px-3 py-0.5 text-[10px] font-bold tracking-[0.2em] uppercase rounded-full font-body">
            📱 Acompanhe de perto
          </Badge>
          <h2 className="text-3xl md:text-5xl mb-4 font-headline leading-tight">
            Nos siga no Instagram e veja o <span className="text-[#CCD62D]">Rural Planner em ação</span>
          </h2>
          <p className="text-white/60 text-base max-w-2xl mx-auto mb-10 italic font-body">
            Dicas de planejamento rural, projetos reais e conteúdo exclusivo toda semana. Ficou com dúvida? É só chamar por lá.
          </p>

          <div className="max-w-md mx-auto relative group">
            <div className="absolute -inset-0.5 bg-gradient-to-tr from-[#833ab4] via-[#fd1d1d] to-[#fcb045] rounded-3xl opacity-100 blur-sm"></div>
            
            <Card className="relative bg-[#151814] border-none rounded-3xl overflow-hidden text-white p-6">
              <div className="flex flex-col items-center mb-4">
                <div className="w-14 h-14 rounded-full p-1 bg-gradient-to-tr from-[#833ab4] via-[#fd1d1d] to-[#fcb045] mb-3">
                  <div className="w-full h-full rounded-full bg-[#151814] flex items-center justify-center overflow-hidden border-2 border-[#151814]">
                    <Image 
                      src="https://www.image2url.com/r2/default/images/1781999496189-698e2233-c3cb-4251-bc67-941ab3b812ce.jpeg"
                      alt="Rural Planner Avatar"
                      width={56}
                      height={56}
                      className="object-cover"
                      data-ai-hint="profile avatar"
                    />
                  </div>
                </div>
                <h3 className="text-base font-bold font-body">Rural Planner</h3>
                <p className="text-[#CCD62D] text-[10px] font-medium font-body">@ruralplanner.oficial</p>
                
                <div className="mt-2 flex flex-col items-center gap-0.5 text-[9px] text-white/70 font-body">
                  <p>🚜 Planejamento rural do jeito certo</p>
                  <p>📐+100 Projetos de Cercamento Rural</p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-1 mb-4 border-t border-b border-white/10 py-2">
                <div className="text-center font-body">
                  <div className="text-xs font-bold text-[#CCD62D]">+100</div>
                  <div className="text-[7px] uppercase tracking-widest text-white/40">Projetos</div>
                </div>
                <div className="text-center font-body">
                  <div className="text-xs font-bold text-[#CCD62D]">12 mil</div>
                  <div className="text-[7px] uppercase tracking-widest text-white/40">Produtores</div>
                </div>
                <div className="text-center font-body">
                  <div className="text-xs font-bold text-[#CCD62D]">15+</div>
                  <div className="text-[7px] uppercase tracking-widest text-white/40">Anos Exp.</div>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-1 mb-4">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="aspect-square bg-white/5 rounded-lg flex items-center justify-center overflow-hidden">
                     {i === 1 && <Sprout className="h-3 w-3 text-[#CCD62D]/40" />}
                     {i === 2 && <DraftingCompass className="h-3 w-3 text-[#CCD62D]/40" />}
                     {i === 3 && <Beef className="h-3 w-3 text-[#CCD62D]/40" />}
                  </div>
                ))}
              </div>

              <Button asChild className="w-full bg-gradient-to-r from-[#833ab4] via-[#fd1d1d] to-[#fcb045] text-white hover:opacity-90 font-bold py-3 rounded-xl h-auto animate-pulse-button text-[11px] border-none font-body">
                 <a href="https://www.instagram.com/ruralplanner.oficial?igsh=MWgyMGVhY29rczRzZg%3D%3D&utm_source=organic&utm_campaign=&utm_medium=&utm_content=&utm_term=" target="_blank" rel="noopener noreferrer">
                   <Instagram className="mr-2 h-3 w-3" /> VER @RURALPLANNER.OFICIAL
                 </a>
              </Button>
              <p className="mt-3 text-[7px] text-white/30 italic font-body">Ficou com dúvida? Fala com a gente direto no perfil!</p>
            </Card>
          </div>

          <div className="mt-12 text-[9px] md:text-[10px] font-bold tracking-[0.3em] text-[#CCD62D]/40 uppercase font-body">
            CONTEÚDO NOVO TODA SEMANA - DICAS REAIS DE PLANEJAMENTO RURAL - SEM ENROLAÇÃO
          </div>
        </div>
      </section>

      {/* DELIVERY SECTION */}
      <section className="pt-6 pb-20 bg-[#0a1405]">
        <div className="container mx-auto px-4">
          <div className="max-w-md mx-auto bg-black/40 border border-[#CCD62D]/30 rounded-3xl p-6 relative overflow-hidden">
             <Download className="absolute top-1/2 -right-10 -translate-y-1/2 h-40 w-40 text-[#CCD62D]/5 -rotate-12 pointer-events-none" />

             <div className="relative z-10">
                <Badge className="bg-[#CCD62D] text-[#1a3d08] mb-4 px-2 py-0.5 text-[8px] font-bold tracking-[0.2em] uppercase rounded-sm font-body border-none">
                  ENTREGA IMEDIATA
                </Badge>
                
                <h2 className="text-2xl text-white mb-4 font-headline leading-tight">
                  Como Você <span className="text-[#CCD62D]">Recebe o Material</span>
                </h2>

                <div className="flex gap-2 mb-4">
                  <div className="w-8 h-8 rounded-full border border-[#CCD62D]/30 flex items-center justify-center text-[#CCD62D]">
                    <Mail className="h-3 w-3" />
                  </div>
                  <div className="w-8 h-8 rounded-full border border-[#CCD62D]/30 flex items-center justify-center text-[#CCD62D]">
                    <MessageSquare className="h-3 w-3" />
                  </div>
                </div>

                <div className="space-y-4">
                  {[
                    { title: "PAGAMENTO CONFIRMADO", desc: "Acesso liberado segundos após a confirmação." },
                    { title: "E-MAIL E WHATSAPP", desc: "Enviados automaticamente no seu e-mail e whatsapp para você." },
                    { title: "ACESSO VITALÍCIO", desc: "Assista e baixe os projetos quando e onde quiser." },
                    { title: "SUPORTE VIP", desc: "Canal exclusivo para tirar suas dúvidas." }
                  ].map((step, idx) => (
                    <div key={idx} className="flex gap-3 items-start group font-body">
                      <div className="w-5 h-5 rounded-full bg-[#CCD62D] text-[#1a3d08] flex items-center justify-center shrink-0 font-bold text-[10px]">
                        {idx + 1}
                      </div>
                      <div>
                        <h3 className="text-[#CCD62D] font-bold text-[10px] mb-0.5 uppercase tracking-wider">{step.title}</h3>
                        <p className="text-white/60 text-[10px] leading-relaxed">{step.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-8 pt-4 border-t border-white/10 flex items-center gap-2 text-[8px] font-bold text-white/30 uppercase tracking-[0.2em] font-body">
                   <ShieldCheck className="h-2 w-2 text-[#CCD62D]" /> SISTEMA DE ENTREGA 100% SEGURO
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* GUARANTEE */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <Card className="max-w-xl mx-auto border-2 border-[#D3D1C7] text-center p-12">
            <div className="w-20 h-20 bg-[#EAF3DE] border-4 border-[#C0DD97] rounded-full flex items-center justify-center mx-auto mb-8">
              <div className="text-[#27500A] font-headline text-lg leading-none">7<br/>DIAS</div>
            </div>
            <h3 className="text-3xl font-headline mb-4">Garantia Incondicional</h3>
            <p className="text-[#444441] leading-relaxed font-body">
              Se em até 7 dias você achar que não vale o investimento, devolvemos <strong>100% do seu dinheiro</strong>. Sem perguntas. Sem burocracia. O risco é todo nosso.
            </p>
          </Card>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 bg-[#F5F3EE]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <span className="text-xs font-bold tracking-[0.2em] text-[#3B6D11] uppercase block mb-4">Dúvidas frequentes</span>
            <h2 className="text-3xl md:text-5xl text-[#1a1a18] mb-4">Perguntas Frequentes</h2>
          </div>
          <Accordion type="single" collapsible className="max-w-3xl mx-auto">
            {[
              { q: "Qual a diferença entre o Básico e o Pro?", a: "O Básico inclui os +100 projetos de cercamento completos with acesso vitalício. O Pro inclui tudo do Básico mais 6 bônus estratégicos como Tabela de Materiais, Planilha de Custo, Guia de Cerca Elétrica e suporte prioritário via WhatsApp." },
              { q: "Preciso ter experiência para usar os projetos?", a: "Não. Os projetos foram desenhados para qualquer produtor executar, independente de experiência técnica. Se você consegue ler uma planta com medidas, você consegue cercar sua terra." },
              { q: "Os projetos servem para qualquer região do Brasil?", a: "Sim. Temos projetos adaptados para Cerrado, Mata Atlântica, Caatinga, Amazônia e Pampa, considerando as variações de solo e material regional." },
              { q: "Em que formato o material é entregue?", a: "O material é entregue em PDF de alta resolução, pronto para visualizar no celular, tablet ou computador, além de ser otimizado para impressão." },
              { q: "Já tenho o Pack de Sítios Produtivos. Vale comprar esse?", a: "Com certeza — os dois se complementam. O Pack de Sítios diz ONDE cada zona fica. Os Projetos de Cercamento dizem COMO delimitar cada uma dessas zonas." }
            ].map((faq, i) => (
              <AccordionItem key={i} value={`item-${i}`} className="bg-white border mb-2 rounded-lg px-6">
                <AccordionTrigger className="text-left font-bold py-6 hover:no-underline font-body">{faq.q}</AccordionTrigger>
                <AccordionContent className="pb-6 text-[#444441] leading-relaxed font-body">{faq.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* NOTIFICAÇÃO DE COMPRA */}
      <PurchaseNotification />
    </div>
  );
}
