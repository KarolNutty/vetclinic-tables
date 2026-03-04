import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus, Table2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import PriceTableCard from "@/components/PriceTableCard";
import CreateTableDialog from "@/components/CreateTableDialog";
import type { PriceTable } from "@/types/priceTable";

const Index = () => {
  const [tables, setTables] = useState<PriceTable[]>([]);
  const [dialogOpen, setDialogOpen] = useState(false);

  const handleCreate = (table: PriceTable) => {
    setTables((prev) => [table, ...prev]);
  };

  const handleUpdate = (updated: PriceTable) => {
    setTables((prev) => prev.map((t) => (t.id === updated.id ? updated : t)));
  };

  const handleDelete = (id: string) => {
    setTables((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card/80 backdrop-blur-md sticky top-0 z-40">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-lg bg-primary flex items-center justify-center">
              <Table2 className="h-5 w-5 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-lg font-bold leading-tight" style={{ fontFamily: 'var(--font-heading)' }}>
                Tabelas de Preço
              </h1>
              <p className="text-xs text-muted-foreground">
                Gerencie suas tabelas por tipo de negócio
              </p>
            </div>
          </div>
          <Button onClick={() => setDialogOpen(true)} className="gap-2">
            <Plus className="h-4 w-4" />
            <span className="hidden sm:inline">Nova Tabela</span>
          </Button>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
        {tables.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center justify-center py-24 text-center"
          >
            <div className="h-16 w-16 rounded-2xl bg-secondary flex items-center justify-center mb-4">
              <Table2 className="h-8 w-8 text-muted-foreground/60" />
            </div>
            <h2 className="text-xl font-bold mb-2" style={{ fontFamily: 'var(--font-heading)' }}>
              Nenhuma tabela criada
            </h2>
            <p className="text-muted-foreground max-w-sm mb-6">
              Crie sua primeira tabela de preços para começar a organizar os serviços do seu negócio.
            </p>
            <Button onClick={() => setDialogOpen(true)} size="lg" className="gap-2">
              <Plus className="h-4 w-4" />
              Criar primeira tabela
            </Button>
          </motion.div>
        ) : (
          <div className="space-y-5">
            <AnimatePresence mode="popLayout">
              {tables.map((table) => (
                <PriceTableCard
                  key={table.id}
                  table={table}
                  onUpdate={handleUpdate}
                  onDelete={handleDelete}
                />
              ))}
            </AnimatePresence>
          </div>
        )}
      </main>

      {/* Dialog */}
      <AnimatePresence>
        {dialogOpen && (
          <CreateTableDialog
            open={dialogOpen}
            onClose={() => setDialogOpen(false)}
            onCreate={handleCreate}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default Index;
