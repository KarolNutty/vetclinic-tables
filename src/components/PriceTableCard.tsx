import { motion } from "framer-motion";
import { Trash2, ChevronDown, ChevronUp, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import ServiceList from "./ServiceList";
import type { Business, PriceTable, ServiceItem } from "@/types/priceTable";
import { businessTypeLabels, businessTypeIcons } from "@/types/priceTable";

interface BusinessCardProps {
  business: Business;
  onUpdate: (business: Business) => void;
  onDelete: (id: string) => void;
}

const PriceTableSection = ({
  table,
  onUpdateServices,
  onDelete,
  onRename,
}: {
  table: PriceTable;
  onUpdateServices: (services: ServiceItem[]) => void;
  onDelete: () => void;
  onRename: (name: string) => void;
}) => {
  const [expanded, setExpanded] = useState(true);
  const [editing, setEditing] = useState(false);

  const filledServices = table.services.filter(s => s.name && s.price).length;

  return (
    <div className="rounded-lg border bg-card overflow-hidden">
      <div className="flex items-center justify-between px-4 py-3 bg-secondary/20">
        <div className="flex items-center gap-2 flex-1 min-w-0">
          {editing ? (
            <Input
              value={table.name}
              onChange={(e) => onRename(e.target.value)}
              onBlur={() => setEditing(false)}
              onKeyDown={(e) => e.key === "Enter" && setEditing(false)}
              className="h-7 text-sm font-semibold"
              autoFocus
            />
          ) : (
            <button
              onClick={() => setEditing(true)}
              className="text-sm font-semibold truncate hover:text-primary transition-colors text-left"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              {table.name || "Sem nome"}
            </button>
          )}
          <span className="text-xs text-muted-foreground whitespace-nowrap">
            {filledServices}/{table.services.length}
          </span>
        </div>
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon" onClick={() => setExpanded(!expanded)} className="h-7 w-7 text-muted-foreground">
            {expanded ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={onDelete}
            className="h-7 w-7 text-destructive/60 hover:text-destructive hover:bg-destructive/10"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </Button>
        </div>
      </div>
      {expanded && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="p-4"
        >
          <ServiceList services={table.services} onUpdate={onUpdateServices} />
        </motion.div>
      )}
    </div>
  );
};

const BusinessCard = ({ business, onUpdate, onDelete }: BusinessCardProps) => {
  const [expanded, setExpanded] = useState(true);

  const addTable = () => {
    const newTable: PriceTable = {
      id: crypto.randomUUID(),
      name: "",
      services: [{ id: crypto.randomUUID(), name: "", price: "" }],
    };
    onUpdate({ ...business, tables: [...business.tables, newTable] });
  };

  const updateTable = (tableId: string, updates: Partial<PriceTable>) => {
    onUpdate({
      ...business,
      tables: business.tables.map(t => t.id === tableId ? { ...t, ...updates } : t),
    });
  };

  const deleteTable = (tableId: string) => {
    onUpdate({ ...business, tables: business.tables.filter(t => t.id !== tableId) });
  };

  const totalTables = business.tables.length;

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
      <div className="flex items-center justify-between p-5 border-b bg-secondary/30">
        <div className="flex items-center gap-3">
          <span className="text-2xl">{businessTypeIcons[business.businessType]}</span>
          <div>
            <h3 className="font-semibold text-lg leading-tight" style={{ fontFamily: 'var(--font-heading)' }}>
              {business.name}
            </h3>
            <span className="text-xs text-muted-foreground">
              {businessTypeLabels[business.businessType]} · {totalTables} tabela{totalTables !== 1 ? 's' : ''}
            </span>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon" onClick={() => setExpanded(!expanded)} className="h-8 w-8 text-muted-foreground">
            {expanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => onDelete(business.id)}
            className="h-8 w-8 text-destructive/60 hover:text-destructive hover:bg-destructive/10"
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {expanded && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="p-5 space-y-4"
        >
          {business.tables.map((table) => (
            <PriceTableSection
              key={table.id}
              table={table}
              onUpdateServices={(services) => updateTable(table.id, { services })}
              onDelete={() => deleteTable(table.id)}
              onRename={(name) => updateTable(table.id, { name })}
            />
          ))}
          <Button
            variant="outline"
            onClick={addTable}
            className="w-full border-dashed border-2 text-muted-foreground hover:text-primary hover:border-primary/40 transition-all"
          >
            <Plus className="h-4 w-4 mr-2" />
            Nova tabela de preços
          </Button>
        </motion.div>
      )}
    </motion.div>
  );
};

export default BusinessCard;
