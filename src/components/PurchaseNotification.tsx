"use client";

import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle } from "lucide-react";
import { cn } from "@/lib/utils";

const purchases = [
  { name: "João S.", city: "Uberlândia - MG" },
  { name: "Maria O.", city: "Ribeirão Preto - SP" },
  { name: "Ricardo F.", city: "Cascavel - PR" },
  { name: "Ana P.", city: "Feira de Santana - BA" },
  { name: "Paulo R.", city: "Rio Verde - GO" },
  { name: "Fernanda M.", city: "Passo Fundo - RS" },
  { name: "Marcos T.", city: "Cuiabá - MT" },
  { name: "José A.", city: "Petrolina - PE" },
  { name: "Lucas B.", city: "Dourados - MS" },
  { name: "Carla V.", city: "Chapecó - SC" },
];

export function PurchaseNotification() {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const triggerNotification = () => {
      // Exibe a notificação
      setIsVisible(true);
      
      // Esconde após 3 segundos
      const hideTimeout = setTimeout(() => {
        setIsVisible(false);
        // Prepara o próximo índice após sumir
        setTimeout(() => {
          setCurrentIdx((prev) => (prev + 1) % purchases.length);
        }, 500);
      }, 3000);

      return hideTimeout;
    };

    // Delay inicial para a primeira aparição
    const initialTimer = setTimeout(triggerNotification, 4000);

    // Repete o ciclo a cada 6 segundos
    const interval = setInterval(triggerNotification, 6000);

    return () => {
      clearTimeout(initialTimer);
      clearInterval(interval);
    };
  }, []);

  const purchase = purchases[currentIdx];

  return (
    <div
      className={cn(
        "fixed bottom-4 left-4 z-[100] transition-all duration-500 transform",
        isVisible ? "translate-y-0 opacity-100 scale-100" : "translate-y-10 opacity-0 scale-95 pointer-events-none"
      )}
    >
      <Card className="bg-[#1a3d08] border-[#CCD62D]/30 text-white shadow-2xl min-w-[260px] max-w-[300px] md:rounded-2xl overflow-hidden">
        <CardContent className="p-3 flex items-center gap-3">
          <div className="bg-[#CCD62D] rounded-full p-1.5 text-[#1a3d08] shadow-lg shadow-[#CCD62D]/20">
            <CheckCircle className="h-4 w-4" />
          </div>
          <div className="flex flex-col">
            <p className="text-[10px] font-bold text-[#CCD62D] leading-tight uppercase tracking-[0.1em] mb-0.5 font-body">
              Compra Aprovada
            </p>
            <p className="text-[13px] font-bold font-body leading-tight text-white">
              {purchase.name} de {purchase.city}
            </p>
            <p className="text-[10px] text-white/60 font-medium font-body mt-0.5">
              Acabou de adquirir o <span className="text-[#CCD62D]">Plano Pro</span>
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
