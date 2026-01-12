import { useState } from "react";
import JournalHeader from "@/components/JournalHeader";
import JournalEntryForm from "@/components/JournalEntryForm";
import JournalTimeline from "@/components/JournalTimeline";
import { JournalEntry } from "@/types/journal";
import { useToast } from "@/hooks/use-toast";

const Index = () => {
  const [entries, setEntries] = useState<JournalEntry[]>([]);
  const { toast } = useToast();

  const handleAddEntry = (newEntry: Omit<JournalEntry, 'id' | 'createdAt'>) => {
    const entry: JournalEntry = {
      ...newEntry,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    };

    setEntries((prev) => [entry, ...prev]);
    
    toast({
      title: "Memory saved ✨",
      description: "Your journal entry has been added.",
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <JournalHeader />
      
      <main className="container max-w-2xl mx-auto px-4 py-8 space-y-10">
        <JournalEntryForm onSubmit={handleAddEntry} />
        <JournalTimeline entries={entries} />
      </main>

      <footer className="py-8 text-center text-muted-foreground font-body text-sm border-t border-border">
        <p>Made with care for your memories</p>
      </footer>
    </div>
  );
};

export default Index;
