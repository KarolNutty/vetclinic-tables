import { useState } from "react";
import { motion } from "framer-motion";
import { Plus, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { BusinessType, PriceTable } from "@/types/priceTable";
import { businessTypeLabels, businessTypeIcons } from "@/types/priceTable";

interface CreateTableDialogProps {
  open: boolean;
  onClose: () => void;
  onCreate: (table: PriceTable) => void;
}

const businessTypes: BusinessType[] = ['veterinaria', 'petshop', 'cabeleireiro', 'estetica', 'outro'];

const CreateTableDialog = ({ open, onClose, onCreate }: CreateTableDialogProps) => {
  const [name, setName] = useState("");
  const [selectedType, setSelectedType] = useState<BusinessType | null>(null);

  const handleCreate = () => {
    if (!name.trim() || !selectedType) return;
    onCreate({
      id: crypto.randomUUID(),
      name: name.trim(),
      businessType: selectedType,
      services: [
        { id: crypto.randomUUID(), name: "", price: "", duration: "" },
      ],
      createdAt: new Date(),
    });
    setName("");
    setSelectedType(null);
    onClose();
  };

  if (!open) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      <div className="absolute inset-0 bg-foreground/20 backdrop-blur-sm" onClick={onClose} />
      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 20 }}
        transition={{ type: "spring", stiffness: 400, damping: 28 }}
        className="relative bg-card rounded-2xl p-6 w-full max-w-md border"
        style={{ boxShadow: 'var(--shadow-elevated)' }}
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold" style={{ fontFamily: 'var(--font-heading)' }}>
            Nova Tabela de Preços
          </h2>
          <Button variant="ghost" size="icon" onClick={onClose} className="h-8 w-8">
            <X className="h-4 w-4" />
          </Button>
        </div>

        <div className="space-y-5">
          <div>
            <label className="text-sm font-medium text-muted-foreground mb-2 block">
              Nome da tabela
            </label>
            <Input
              placeholder="Ex: Banho e Tosa Premium"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="h-11"
              autoFocus
            />
          </div>

          <div>
            <label className="text-sm font-medium text-muted-foreground mb-3 block">
              Tipo de negócio
            </label>
            <div className="grid grid-cols-2 gap-2">
              {businessTypes.map((type) => (
                <button
                  key={type}
                  onClick={() => setSelectedType(type)}
                  className={`flex items-center gap-2 p-3 rounded-xl border-2 text-left transition-all text-sm font-medium ${
                    selectedType === type
                      ? 'border-primary bg-primary/5 text-foreground'
                      : 'border-transparent bg-secondary/60 text-muted-foreground hover:bg-secondary hover:text-foreground'
                  }`}
                >
                  <span className="text-lg">{businessTypeIcons[type]}</span>
                  {businessTypeLabels[type]}
                </button>
              ))}
            </div>
          </div>

          <Button
            onClick={handleCreate}
            disabled={!name.trim() || !selectedType}
            className="w-full h-11 text-base font-semibold"
          >
            <Plus className="h-4 w-4 mr-2" />
            Criar Tabela
          </Button>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default CreateTableDialog;
