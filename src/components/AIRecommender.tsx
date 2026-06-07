"use client";

import { useState } from "react";
import { recommendProjects, type ProjectRecommenderOutput } from "@/ai/flows/project-recommender-flow";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Loader2, Zap, Trees, Mountain, Beef } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export function AIRecommender() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ProjectRecommenderOutput | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData(e.currentTarget);
    
    try {
      const output = await recommendProjects({
        soilType: formData.get("soilType") as string,
        animalsRaised: formData.get("animalsRaised") as string,
        geographicalRegion: formData.get("geographicalRegion") as string,
        additionalDetails: formData.get("additionalDetails") as string,
      });
      setResult(output);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="w-full max-w-4xl mx-auto space-y-8" id="ai-recommender">
      <div className="text-center space-y-2">
        <Badge variant="secondary" className="px-4 py-1 text-sm font-bold tracking-widest uppercase">Inteligência Rural</Badge>
        <h2 className="text-3xl md:text-5xl font-headline text-foreground leading-tight">Seletor Inteligente IA</h2>
        <p className="text-muted-foreground max-w-xl mx-auto">
          Descreva sua propriedade e nossa IA recomendará os projetos mais adequados do nosso catálogo de +100 opções.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
        <Card className="border-2">
          <form onSubmit={handleSubmit}>
            <CardHeader>
              <CardTitle className="text-xl">Dados da Propriedade</CardTitle>
              <CardDescription>Preencha os campos abaixo para uma análise precisa.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="soilType">Tipo de Solo</Label>
                <Input name="soilType" id="soilType" placeholder="Ex: Argiloso, Arenoso, Fértil..." required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="animalsRaised">Animais Criados</Label>
                <Input name="animalsRaised" id="animalsRaised" placeholder="Ex: Gado de corte, Ovinos, Aves..." required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="geographicalRegion">Bioma / Região</Label>
                <Input name="geographicalRegion" id="geographicalRegion" placeholder="Ex: Cerrado, Mata Atlântica, Pampa..." required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="additionalDetails">Detalhes Adicionais (Opcional)</Label>
                <Textarea name="additionalDetails" id="additionalDetails" placeholder="Fale sobre relevo, objetivos ou limitações..." className="min-h-[100px]" />
              </div>
            </CardContent>
            <CardFooter>
              <Button type="submit" className="w-full bg-[#CCD62D] text-[#1a3d08] hover:bg-[#b8c028] font-headline text-lg" disabled={loading}>
                {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Zap className="mr-2 h-4 w-4" />}
                Recomendar Projetos Agora
              </Button>
            </CardFooter>
          </form>
        </Card>

        <div className="space-y-4 min-h-[400px]">
          {loading ? (
            <div className="flex flex-col items-center justify-center h-full space-y-4 text-center p-8 border-2 border-dashed rounded-lg animate-pulse">
              <Loader2 className="h-12 w-12 text-primary animate-spin" />
              <p className="font-medium text-muted-foreground">Analisando catálogo AgroPlanos 2026...</p>
            </div>
          ) : result ? (
            <div className="space-y-6 animate-fade-up">
              <div className="p-4 bg-primary/5 border rounded-lg">
                <h3 className="font-bold text-primary mb-2">Resumo da Recomendação</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{result.summary}</p>
              </div>
              
              <div className="grid gap-4">
                {result.recommendations.map((rec) => (
                  <Card key={rec.id} className="overflow-hidden border-l-4 border-l-primary">
                    <CardContent className="p-4">
                      <div className="flex justify-between items-start mb-2">
                        <span className="text-xs font-bold text-muted-foreground">ID #{rec.id}</span>
                        <Badge variant="outline">{rec.bioma}</Badge>
                      </div>
                      <h4 className="font-bold text-lg mb-1">{rec.name}</h4>
                      <p className="text-sm text-muted-foreground mb-3">{rec.description}</p>
                      <div className="flex items-center gap-4 text-xs font-semibold">
                        <span className="flex items-center gap-1"><Mountain className="h-3 w-3" /> {rec.area}</span>
                        <span className="flex items-center gap-1 text-primary"><Trees className="h-3 w-3" /> Recomendado para você</span>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center h-full text-center p-8 border-2 border-dashed rounded-lg bg-muted/30">
              <Beef className="h-12 w-12 text-muted-foreground mb-4 opacity-20" />
              <p className="text-muted-foreground">Aguardando informações para gerar recomendações personalizadas.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
