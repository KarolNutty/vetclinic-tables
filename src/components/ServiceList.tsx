import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Trash2, GripVertical } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { ServiceItem } from "@/types/priceTable";

interface ServiceListProps {
  services: ServiceItem[];
  onUpdate: (services: ServiceItem[]) => void;
}

const ServiceList = ({ services, onUpdate }: ServiceListProps) => {
  const addService = () => {
    const newService: ServiceItem = {
      id: crypto.randomUUID(),
      name: "",
      price: "",
      duration: "",
    };
    onUpdate([...services, newService]);
  };

  const updateService = (id: string, field: keyof ServiceItem, value: string) => {
    onUpdate(services.map(s => s.id === id ? { ...s, [field]: value } : s));
  };

  const removeService = (id: string) => {
    onUpdate(services.filter(s => s.id !== id));
  };

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-[1fr_120px_100px_40px] gap-3 px-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
        <span>Serviço</span>
        <span>Preço (R$)</span>
        <span>Duração</span>
        <span></span>
      </div>
      <AnimatePresence mode="popLayout">
        {services.map((service) => (
          <motion.div
            key={service.id}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.2 }}
            className="grid grid-cols-[1fr_120px_100px_40px] gap-3 items-center group"
          >
            <div className="flex items-center gap-2">
              <GripVertical className="h-4 w-4 text-muted-foreground/40 opacity-0 group-hover:opacity-100 transition-opacity cursor-grab" />
              <Input
                placeholder="Nome do serviço"
                value={service.name}
                onChange={(e) => updateService(service.id, "name", e.target.value)}
                className="border-transparent bg-secondary/50 focus:bg-card focus:border-input transition-all"
              />
            </div>
            <Input
              placeholder="0,00"
              value={service.price}
              onChange={(e) => updateService(service.id, "price", e.target.value)}
              className="border-transparent bg-secondary/50 focus:bg-card focus:border-input transition-all"
            />
            <Input
              placeholder="30min"
              value={service.duration}
              onChange={(e) => updateService(service.id, "duration", e.target.value)}
              className="border-transparent bg-secondary/50 focus:bg-card focus:border-input transition-all"
            />
            <Button
              variant="ghost"
              size="icon"
              onClick={() => removeService(service.id)}
              className="opacity-0 group-hover:opacity-100 transition-opacity text-destructive hover:text-destructive hover:bg-destructive/10 h-8 w-8"
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </motion.div>
        ))}
      </AnimatePresence>
      <Button
        variant="outline"
        onClick={addService}
        className="w-full border-dashed border-2 text-muted-foreground hover:text-primary hover:border-primary/40 transition-all"
      >
        <Plus className="h-4 w-4 mr-2" />
        Adicionar serviço
      </Button>
    </div>
  );
};

export default ServiceList;
