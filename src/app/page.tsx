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
  Users,
  LayoutGrid,
  Mountain
} from "lucide-react";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* HERO */}
      <section className="relative bg-[#1a3d08] py-20 md:py-32 overflow-hidden hero-pattern">
        <div className="container mx-auto px-4 relative z-10 text-center">
          <Badge className="bg-primary/20 text-[#C0DD97] border-[#639922]/50 mb-6 px-4 py-1 text-sm font-bold tracking-[0.2em] uppercase rounded-full">
            Edição Premium 2026
          </Badge>
          <h1 className="text-white text-4xl md:text-7xl mb-6 max-w-5xl mx-auto animate-fade-up">
            +100 Projetos de<br />
            <span className="text-[#CCD62D]">Cercamento Rural</span><br />
            que transforma sua terra solta em propriedade produtiva
          </h1>
          <p className="text-[#C0DD97]/80 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed font-normal animate-fade-up [animation-delay:100ms]">
            A maior biblioteca de projetos de cercamento do Brasil — com +100 plantas profissionais com medidas reais, tipos de arame, postes, porteiras e divisão estratégica.
          </p>

          {/* MOCKUP IMAGE - CLEAN */}
          <div className="mb-12 animate-fade-up [animation-delay:150ms] max-w-4xl mx-auto">
            <Image 
              src="https://www.image2url.com/r2/default/images/1780796215295-2adfc9cd-7e99-4ec4-b656-4eb675920789.png" 
              alt="Mockup premium dos projetos de cercamento rural"
              width={1000}
              height={600}
              className="w-full h-auto"
              priority
              data-ai-hint="product mockup"
            />
          </div>

          <div className="flex flex-col items-center gap-4 animate-fade-up [animation-delay:200ms]">
            <Button size="lg" asChild className="bg-[#CCD62D] text-[#1a3d08] hover:bg-[#b8c028] font-headline text-2xl h-16 px-12 rounded-lg shadow-xl shadow-black/20">
              <a href="#pricing">Quero Meu Projeto por R$ 9,90</a>
            </Button>
            <p className="text-[#C0DD97]/60 text-sm flex items-center gap-2">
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
            <p className="text-[#444441] text-lg max-w-2xl mx-auto">A maioria dos pequenos produtores cerca no olho — e paga caro por isso.</p>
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
                  <h3 className="text-lg font-bold mb-3">{p.title}</h3>
                  <p className="text-sm text-[#444441] leading-relaxed">{p.desc}</p>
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
          <p className="text-[#444441] text-lg max-w-2xl mx-auto mb-12">Padrão editorial profissional — medidas visíveis, zonas identificadas e especificação de material.</p>

          <Carousel className="max-w-4xl mx-auto">
            <CarouselContent>
              {[
                { title: "Bovinos de Corte", area: "1 Hectare", bioma: "Cerrado", zones: "Piquete A — 2.500m²", specs: ["320m Arame", "42 Mourões", "4 Piquetes"] },
                { title: "Ovinos e Caprinos", area: "0,5ha", bioma: "Caatinga", zones: "Divisão em 6 Piquetes", specs: ["240m Tela", "38 Moirões", "6 Piquetes"] },
                { title: "Misto: Criação + Cultivo", area: "2 Hectares", bioma: "Mata Atlântica", zones: "Zona Animal + Vegetal", specs: ["580m Arame", "74 Mourões", "5 Zonas"] },
                { title: "Cercamento Elétrico", area: "3 Hectares", bioma: "Cerrado", zones: "Sistema 5 Fios", specs: ["720m Fio", "1 Eletrificador", "8 Piquetes"] }
              ].map((s, idx) => (
                <CarouselItem key={idx}>
                  <div className="bg-[#F5F3EE] p-8 md:p-12 rounded-2xl flex items-center justify-center min-h-[450px]">
                    <Card className="w-full max-w-xl border-[#D3D1C7] shadow-xl">
                      <CardContent className="p-8 text-left">
                        <div className="flex justify-between items-center border-b-2 border-[#EAF3DE] pb-4 mb-6">
                          <h4 className="text-xl text-[#27500A] font-headline">Projeto {idx + 1} — {s.title}</h4>
                          <Badge className="bg-[#EAF3DE] text-[#3B6D11] hover:bg-[#EAF3DE] font-bold text-[10px] tracking-wider uppercase">
                            {s.area} · {s.bioma}
                          </Badge>
                        </div>
                        <div className="bg-[#EAF3DE] border-2 border-dashed border-[#C0DD97] rounded-xl h-48 flex flex-col items-center justify-center relative overflow-hidden mb-6">
                          <div className="grid grid-cols-4 grid-rows-3 absolute inset-0 opacity-20 pointer-events-none">
                            {Array.from({length: 12}).map((_, i) => <div key={i} className="border-r border-b border-[#3B6D11]" />)}
                          </div>
                          <div className="relative z-10 text-center">
                            <div className="bg-[#3B6D11] text-white px-4 py-2 rounded-lg font-bold text-sm mb-2">{s.zones}</div>
                            <span className="text-[10px] font-semibold text-[#3B6D11] uppercase tracking-wider">Medidas Reais Aplicadas</span>
                          </div>
                        </div>
                        <div className="grid grid-cols-3 gap-4">
                          {s.specs.map((spec, sidx) => (
                            <div key={sidx} className="bg-[#F5F3EE] p-3 rounded-lg text-center">
                              <div className="text-[#27500A] font-headline text-lg">{spec.split(' ')[0]}</div>
                              <div className="text-[10px] text-[#444441] font-bold uppercase">{spec.split(' ').slice(1).join(' ')}</div>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            < CarouselPrevious className="hidden md:flex -left-12 h-12 w-12" />
            <CarouselNext className="hidden md:flex -right-12 h-12 w-12" />
          </Carousel>
          
          <div className="mt-12 p-6 bg-[#EAF3DE] border border-[#C0DD97] rounded-xl max-w-2xl mx-auto">
            <p className="text-[#27500A] text-sm">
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
                    <li key={idx} className="flex gap-3 text-sm text-[#444441]">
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
                    <li key={idx} className="flex gap-3 text-sm text-[#444441]">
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
            <p className="text-[#C0DD97]/70 text-lg max-w-2xl mx-auto">Cada projeto foi desenhado com medidas reais em metros.</p>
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
                <div className="text-[#C0DD97]/70 text-[10px] md:text-xs font-bold uppercase tracking-widest">{s.label}</div>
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
            <p className="text-[#444441] text-lg max-w-2xl mx-auto">Seja qual for o seu tamanho de terra, tem projeto para você.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto">
            {[
              { icon: <LayoutGrid />, num: "40", title: "Por Tamanho de Terreno", desc: "Projetos para 0,5ha, 1ha, 2ha, 3ha, 5ha e 10ha." },
              { icon: <Beef />, num: "30", title: "Por Tipo de Criação", desc: "Bovinos, ovinos, caprinos, suínos e aves." },
              { icon: <Mountain />, num: "20", title: "Por Bioma Brasileiro", desc: "Cerrado, Mata Atlântica, Caatinga, Amazônia e Pampa." },
              { icon: <Zap />, num: "10", title: "Projetos Especiais", desc: "Cerca elétrica, agrofloresta e rotação intensiva." }
            ].map((c, idx) => (
              <Card key={idx} className="bg-white border-[#D3D1C7] p-8">
                <div className="flex gap-6 items-start">
                  <div className="text-[#CCD62D] text-5xl font-headline">{c.num}</div>
                  <div>
                    <h3 className="text-lg font-bold mb-2">{c.title}</h3>
                    <p className="text-sm text-[#444441] leading-relaxed">{c.desc}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
          <div className="mt-16 text-center">
            <Button size="lg" asChild className="bg-[#3B6D11] text-white hover:bg-[#27500A] font-headline text-2xl h-16 px-12 rounded-lg">
              <a href="#pricing">Quero Meu Projeto por R$ 9,90</a>
            </Button>
            <p className="mt-4 text-xs text-[#444441] font-semibold uppercase tracking-widest">Acesso vitalício · Download imediato</p>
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
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {[
              { num: "01", title: "Tabela de Materiais", desc: "Lista exata de arame, postes e grampos para cada projeto.", price: "R$ 37,90" },
              { num: "02", title: "Planilha de Custo", desc: "Calculadora editável que estima o custo total do cercamento.", price: "R$ 37,90" },
              { num: "03", title: "Guia Cerca Elétrica", desc: "Como dimensionar eletrificador e aterramento.", price: "R$ 37,90" },
              { num: "04", title: "Manual de Manutenção", desc: "Como aumentar a vida útil da sua cerca por years.", price: "R$ 37,90" },
              { num: "05", title: "Guia de Piquetes", desc: "Como calcular a rotação de pasto pelo rebanho.", price: "R$ 37,90" },
              { num: "06", title: "Checklist de Execução", desc: "Passo a passo prático para o dia do trabalho.", price: "R$ 37,90" }
            ].map((b, idx) => (
              <Card 
                key={idx} 
                className="bg-white border-2 border-transparent [background:linear-gradient(white,white)_padding-box,linear-gradient(to_bottom_right,rgba(192,221,151,0.4),rgba(204,214,45,0.4))_border-box] p-6 relative overflow-hidden group min-h-[300px] flex flex-col justify-between shadow-[0_0_15px_-5px_rgba(204,214,45,0.2)]"
              >
                <div className="absolute top-0 right-0 p-3 opacity-5 group-hover:opacity-10 transition-opacity">
                  <div className="text-5xl font-headline">{b.num}</div>
                </div>
                
                <div>
                  <Badge className="bg-[#FAEEDA] text-[#854F0B] hover:bg-[#FAEEDA] font-bold text-[9px] tracking-widest uppercase mb-3">Bônus {b.num}</Badge>
                  
                  {idx === 0 && (
                    <div className="mb-4">
                      <Image 
                        src="https://www.image2url.com/r2/default/images/1781988345139-ee7aff17-23ca-4923-bc05-4f26369ba184.png"
                        alt="Mão segurando Tabela de Materiais"
                        width={250}
                        height={180}
                        className="w-full h-auto max-w-[200px] mx-auto"
                        data-ai-hint="hand holding"
                      />
                    </div>
                  )}

                  {idx === 1 && (
                    <div className="mb-4">
                      <Image 
                        src="https://www.image2url.com/r2/default/images/1781988664166-50c7efd5-86a3-4c21-8683-bf005922a026.png"
                        alt="Mão segurando Planilha de Custo"
                        width={250}
                        height={180}
                        className="w-full h-auto max-w-[200px] mx-auto"
                        data-ai-hint="hand holding"
                      />
                    </div>
                  )}

                  {idx === 2 && (
                    <div className="mb-4">
                      <Image 
                        src="https://www.image2url.com/r2/default/images/1781988704762-89d132d0-82c8-4f18-b372-858b43c67b82.png"
                        alt="Mão segurando Guia Cerca Elétrica"
                        width={250}
                        height={180}
                        className="w-full h-auto max-w-[200px] mx-auto"
                        data-ai-hint="hand holding"
                      />
                    </div>
                  )}

                  {idx === 3 && (
                    <div className="mb-4">
                      <Image 
                        src="https://www.image2url.com/r2/default/images/1781988760291-7ecc1303-a605-4016-afc8-8fae587822a3.png"
                        alt="Mão segurando Manual de Manutenção"
                        width={250}
                        height={180}
                        className="w-full h-auto max-w-[200px] mx-auto"
                        data-ai-hint="hand holding"
                      />
                    </div>
                  )}

                  {idx === 4 && (
                    <div className="mb-4">
                      <Image 
                        src="https://www.image2url.com/r2/default/images/1781988843477-dd6afb0b-f1b4-4349-b9d3-4de62682aadc.png"
                        alt="Mão segurando Guia de Piquetes"
                        width={250}
                        height={180}
                        className="w-full h-auto max-w-[200px] mx-auto"
                        data-ai-hint="hand holding"
                      />
                    </div>
                  )}

                  {idx === 5 && (
                    <div className="mb-4">
                      <Image 
                        src="https://www.image2url.com/r2/default/images/1781988907216-90882069-d1e4-4640-a0f5-67f47b446a49.png"
                        alt="Mão segurando Checklist de Execução"
                        width={250}
                        height={180}
                        className="w-full h-auto max-w-[200px] mx-auto"
                        data-ai-hint="hand holding"
                      />
                    </div>
                  )}

                  <h3 className="text-lg font-bold mb-2">{b.title}</h3>
                  <p className="text-sm text-[#444441] leading-relaxed mb-4">{b.desc}</p>
                </div>
                
                <div className="text-xs font-semibold mt-auto">
                  <span className="text-[#444441]/50 line-through mr-2">{b.price}</span>
                  <span className="text-[#3B6D11] uppercase tracking-wider">Grátis</span>
                </div>
              </Card>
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
            <p className="text-[#C0DD97]/70 text-lg max-w-2xl mx-auto">Ambas as opções incluem acesso vitalício e 7 dias de garantia total.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* PLANO BÁSICO */}
            <Card className="bg-white/5 border-white/10 text-white p-10 flex flex-col items-center">
              <h3 className="text-3xl font-headline mb-2 text-center">Básico</h3>
              <p className="text-sm text-[#C0DD97]/60 mb-10 text-center">Tudo que você precisa para cercar certo.</p>
              <div className="mb-10 text-center">
                <span className="text-xs text-white/30 line-through block mb-1">De R$ 97,00 por</span>
                <div className="text-6xl font-headline text-[#CCD62D] leading-none mb-2">R$9,90</div>
                <span className="text-xs text-[#C0DD97]/50 uppercase tracking-widest block">Pagamento único · Acesso vitalício</span>
              </div>
              
              {/* CARD MOCKUP IMAGE - BASIC */}
              <div className="mb-8 w-full">
                <Image 
                  src="https://www.image2url.com/r2/default/images/1780799719356-ddf824f5-6a51-4069-99c8-65cc23367889.png" 
                  alt="Mockup premium Básico"
                  width={600}
                  height={360}
                  className="w-full h-auto"
                  data-ai-hint="product mockup"
                />
              </div>

              <ul className="space-y-4 mb-10 w-full">
                {["+100 projetos completos", "Acesso imediato", "Garantia de 7 dias", "Atualizações gratuitas"].map((f, i) => (
                  <li key={i} className="flex gap-3 text-sm text-[#C0DD97]/80 italic">
                    <Check className="h-4 w-4 text-[#CCD62D] shrink-0" /> {f}
                  </li>
                ))}
              </ul>
              <Button variant="outline" className="w-full bg-white/10 border-white/20 hover:bg-white/20 text-white font-headline text-xl h-14">
                Garantir Básico
              </Button>
            </Card>

            {/* PLANO PRO */}
            <Card className="bg-[#639922]/15 border-[#CCD62D] text-white p-10 relative flex flex-col items-center">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#CCD62D] text-[#1a3d08] px-4 py-1 text-[10px] font-bold tracking-widest uppercase rounded-md shadow-lg">
                ★ Mais Escolhido ★
              </div>
              <h3 className="text-3xl font-headline mb-2 text-center">Pro</h3>
              <p className="text-sm text-[#C0DD97]/60 mb-10 text-center">Material completo + 6 bônus exclusivos.</p>
              <div className="mb-10 text-center">
                <span className="text-xs text-white/30 line-through block mb-1">De R$ 197,00 por</span>
                <div className="text-6xl font-headline text-[#CCD62D] leading-none mb-2">R$27,90</div>
                <span className="text-xs text-[#C0DD97]/50 uppercase tracking-widest block">Acesso vitalício + Bônus</span>
              </div>
              
              {/* CARD MOCKUP IMAGE - CLEAN PRO */}
              <div className="mb-8 w-full">
                <Image 
                  src="https://www.image2url.com/r2/default/images/1780796215295-2adfc9cd-7e99-4ec4-b656-4eb675920789.png" 
                  alt="Mockup premium Pro"
                  width={600}
                  height={360}
                  className="w-full h-auto"
                  data-ai-hint="product mockup"
                />
              </div>

              <ul className="space-y-4 mb-10 w-full">
                <li className="flex gap-3 text-sm text-[#C0DD97]/80 font-bold">
                  <Check className="h-4 w-4 text-[#CCD62D] shrink-0" /> Tudo do Plano Básico
                </li>
                {["Tabela de Materiais", "Planilha de Custo", "Guia Cerca Elétrica", "Manual Manutenção", "Guia de Piquetes", "Checklist Execução"].map((f, i) => (
                  <li key={i} className="flex gap-3 text-sm text-[#C0DD97]/80">
                    <Check className="h-4 w-4 text-[#CCD62D] shrink-0" /> <span className="text-[#CCD62D] font-bold">BÔNUS:</span> {f}
                  </li>
                ))}
                {["Atualizações gratuitas semanal", "Acesso prioritário a novos projetos", "Suporte prioritário via WhatsApp"].map((f, i) => (
                  <li key={`extra-${i}`} className="flex gap-3 text-sm text-[#C0DD97]/80 font-medium">
                    <Check className="h-4 w-4 text-[#CCD62D] shrink-0" /> {f}
                  </li>
                ))}
              </ul>
              <Button className="w-full bg-[#CCD62D] text-[#1a3d08] hover:bg-[#b8c028] font-headline text-xl h-14 shadow-lg">
                Quero o Plano Pro
              </Button>
              <p className="mt-4 text-xs text-[#CCD62D] font-bold animate-pulse text-center uppercase tracking-tighter">
                Você NÃO vai encontrar esse preço depois.
              </p>
            </Card>
          </div>
          <p className="text-center mt-12 text-sm text-[#C0DD97]/40 tracking-wider">🔒 Pagamento 100% seguro &nbsp;⚡ Acesso imediato</p>
        </div>
      </section>

      {/* CREATOR */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto bg-[#EAF3DE] border border-[#C0DD97] rounded-3xl p-10 md:p-16 flex flex-col md:flex-row gap-12 items-center">
            <div className="w-32 h-32 md:w-48 md:h-48 rounded-full bg-[#1a3d08] flex items-center justify-center text-white text-5xl font-headline shrink-0 border-4 border-white shadow-xl">
              RA
            </div>
            <div>
              <span className="text-xs font-bold tracking-[0.2em] text-[#3B6D11] uppercase block mb-2">Quem está por trás do projeto</span>
              <h2 className="text-3xl text-[#27500A] mb-2">Ricardo Almeida</h2>
              <div className="text-[#3B6D11] font-bold text-sm mb-6 uppercase tracking-wider">Engenheiro Agrônomo · Especialista em Planejamento</div>
              <p className="text-[#444441] leading-relaxed mb-8">
                Engenheiro agrônomo with mais de 15 anos de experiência em planejamento rural no Brasil. Já visitou mais de 3.000 sítios e chácaras e atendeu pessoalmente mais de 12 mil produtores rurais brasileiros — de norte a sul do país.
              </p>
              <div className="flex flex-wrap gap-8">
                <div>
                  <div className="text-3xl text-[#27500A] font-headline leading-none">15+</div>
                  <div className="text-[10px] text-[#3B6D11] font-bold uppercase tracking-widest mt-1">Anos Exp.</div>
                </div>
                <div>
                  <div className="text-3xl text-[#27500A] font-headline leading-none">3.000+</div>
                  <div className="text-[10px] text-[#3B6D11] font-bold uppercase tracking-widest mt-1">Visitas</div>
                </div>
                <div>
                  <div className="text-3xl text-[#27500A] font-headline leading-none">12 mil</div>
                  <div className="text-[10px] text-[#3B6D11] font-bold uppercase tracking-widest mt-1">Produtores</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DELIVERY STEPS */}
      <section className="py-24 bg-[#F5F3EE]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <span className="text-xs font-bold tracking-[0.2em] text-[#3B6D11] uppercase block mb-4">Entrega imediata</span>
            <h2 className="text-3xl md:text-5xl text-[#1a1a18] mb-4">Como Você Recebe o Material</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
            {[
              { icon: <ShieldCheck />, title: "Pagamento Confirmado", desc: "Acesso liberado segundos após a confirmação." },
              { icon: <MessageSquare />, title: "E-mail e WhatsApp", desc: "Enviados automaticamente para você." },
              { icon: <Download />, title: "Acesso Vitalício", desc: "Baixe e consulte quando e onde quiser." },
              { icon: <Users />, title: "Suporte VIP", desc: "Canal exclusivo para tirar suas dúvidas." }
            ].map((step, idx) => (
              <div key={idx} className="text-center relative">
                {idx < 3 && <div className="hidden md:block absolute top-1/4 right-[-20px] text-[#C0DD97] text-2xl">→</div>}
                <div className="w-16 h-16 bg-[#EAF3DE] border-2 border-[#C0DD97] rounded-full flex items-center justify-center mx-auto mb-6 text-[#27500A]">
                  <span className="text-xl font-headline">{idx + 1}</span>
                </div>
                <h4 className="text-sm font-bold mb-2 uppercase tracking-wide">{step.title}</h4>
                <p className="text-xs text-[#444441] leading-relaxed">{step.desc}</p>
              </div>
            ))}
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
            <p className="text-[#444441] leading-relaxed">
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
                <AccordionTrigger className="text-left font-bold py-6 hover:no-underline">{faq.q}</AccordionTrigger>
                <AccordionContent className="pb-6 text-[#444441] leading-relaxed">{faq.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>
    </div>
  );
}
