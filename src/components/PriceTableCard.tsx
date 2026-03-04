import { motion } from "framer-motion";
import { Trash2, ChevronDown, ChevronUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import ServiceList from "./ServiceList";
import type { PriceTable, ServiceItem } from "@/types/priceTable";
import { businessTypeLabels, businessTypeIcons } from "@/types/priceTable";

interface PriceTableCardProps {
  table: PriceTable;
  onUpdate: (table: PriceTable) => void;
  onDelete: (id: string) => void;
}

const PriceTableCard = ({ table, onUpdate, onDelete }: PriceTableCardProps) => {
  const [expanded, setExpanded] = useState(true);

  const handleServicesUpdate = (services: ServiceItem[]) => {
    onUpdate({ ...table, services });
  };

  const totalServices = table.services.length;
  const filledServices = table.services.filter(s => s.name && s.price).length;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.3, type: "spring", stiffness: 300, damping: 25 }}
      className="rounded-xl border bg-card overflow-hidden"
      style={{ boxShadow: 'var(--shadow-card)' }}
    >
      {/* Header */}
      <div className="flex items-center justify-between p-5 border-b bg-secondary/30">
        <div className="flex items-center gap-3">
          <span className="text-2xl">{businessTypeIcons[table.businessType]}</span>
          <div>
            <h3 className="font-semibold text-lg leading-tight" style={{ fontFamily: 'var(--font-heading)' }}>
              {table.name}
            </h3>
            <span className="text-xs text-muted-foreground">
              {businessTypeLabels[table.businessType]} · {filledServices}/{totalServices} serviços
            </span>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setExpanded(!expanded)}
            className="h-8 w-8 text-muted-foreground"
          >
            {expanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => onDelete(table.id)}
            className="h-8 w-8 text-destructive/60 hover:text-destructive hover:bg-destructive/10"
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Body */}
      {expanded && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="p-5"
        >
          <ServiceList services={table.services} onUpdate={handleServicesUpdate} />
        </motion.div>
      )}
    </motion.div>
  );
};

export default PriceTableCard;
