import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus, Table2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import BusinessCard from "@/components/PriceTableCard";
import CreateBusinessDialog from "@/components/CreateTableDialog";
import type { Business } from "@/types/priceTable";

const Index = () => {
  const [businesses, setBusinesses] = useState<Business[]>([]);
  const [dialogOpen, setDialogOpen] = useState(false);

  const handleCreate = (business: Business) => {
    setBusinesses((prev) => [business, ...prev]);
  };

  const handleUpdate = (updated: Business) => {
    setBusinesses((prev) => prev.map((b) => (b.id === updated.id ? updated : b)));
  };

  const handleDelete = (id: string) => {
    setBusinesses((prev) => prev.filter((b) => b.id !== id));
  };

  return (
    <div className="min-h-screen bg-background">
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
                Gerencie negócios e suas tabelas de preços
              </p>
            </div>
          </div>
          <Button onClick={() => setDialogOpen(true)} className="gap-2">
            <Plus className="h-4 w-4" />
            <span className="hidden sm:inline">Novo Negócio</span>
          </Button>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
        {businesses.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center justify-center py-24 text-center"
          >
            <div className="h-16 w-16 rounded-2xl bg-secondary flex items-center justify-center mb-4">
              <Table2 className="h-8 w-8 text-muted-foreground/60" />
            </div>
            <h2 className="text-xl font-bold mb-2" style={{ fontFamily: 'var(--font-heading)' }}>
              Nenhum negócio criado
            </h2>
            <p className="text-muted-foreground max-w-sm mb-6">
              Crie um negócio e adicione várias tabelas de preços para cada tipo de serviço.
            </p>
            <Button onClick={() => setDialogOpen(true)} size="lg" className="gap-2">
              <Plus className="h-4 w-4" />
              Criar primeiro negócio
            </Button>
          </motion.div>
        ) : (
          <div className="space-y-5">
            <AnimatePresence mode="popLayout">
              {businesses.map((business) => (
                <BusinessCard
                  key={business.id}
                  business={business}
                  onUpdate={handleUpdate}
                  onDelete={handleDelete}
                />
              ))}
            </AnimatePresence>
          </div>
        )}
      </main>

      <AnimatePresence>
        {dialogOpen && (
          <CreateBusinessDialog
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
