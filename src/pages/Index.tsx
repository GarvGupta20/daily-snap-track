import { useState, useEffect } from "react";
import JournalHeader from "@/components/JournalHeader";
import JournalEntryForm from "@/components/JournalEntryForm";
import JournalTimeline from "@/components/JournalTimeline";
import AIChat from "@/components/AIChat";
import { JournalEntry } from "@/types/journal";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";

const Index = () => {
  const [entries, setEntries] = useState<JournalEntry[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();

  // Fetch entries on mount
  useEffect(() => {
    fetchEntries();
  }, []);

  const fetchEntries = async () => {
    try {
      const { data, error } = await supabase
        .from("journal_entries")
        .select("*")
        .order("date", { ascending: false });

      if (error) throw error;

      const mappedEntries: JournalEntry[] = (data || []).map((row) => ({
        id: row.id,
        date: row.date,
        content: row.content,
        photos: row.photos || [],
        socialLinks: (row.social_links as any) || [],
        createdAt: row.created_at,
      }));

      setEntries(mappedEntries);
    } catch (error) {
      console.error("Error fetching entries:", error);
      toast({
        title: "Error",
        description: "Failed to load journal entries.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddEntry = async (newEntry: Omit<JournalEntry, "id" | "createdAt">) => {
    try {
      const { data, error } = await supabase
        .from("journal_entries")
        .insert([
          {
            date: newEntry.date,
            content: newEntry.content,
            photos: newEntry.photos,
            social_links: newEntry.socialLinks as any,
          },
        ])
        .select()
        .single();

      if (error) throw error;

      const entry: JournalEntry = {
        id: data.id,
        date: data.date,
        content: data.content,
        photos: data.photos || [],
        socialLinks: (data.social_links as any) || [],
        createdAt: data.created_at,
      };

      setEntries((prev) => [entry, ...prev]);

      toast({
        title: "Memory saved ✨",
        description: "Your journal entry has been added.",
      });
    } catch (error) {
      console.error("Error saving entry:", error);
      toast({
        title: "Error",
        description: "Failed to save journal entry.",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <JournalHeader />

      <main className="container max-w-2xl mx-auto px-4 py-8 space-y-10">
        <JournalEntryForm onSubmit={handleAddEntry} />
        {isLoading ? (
          <div className="text-center py-8 text-muted-foreground font-body">
            Loading your memories...
          </div>
        ) : (
          <JournalTimeline entries={entries} />
        )}
      </main>

      <footer className="py-8 text-center text-muted-foreground font-body text-sm border-t border-border">
        <p>Made with care for your memories</p>
      </footer>

      <AIChat entries={entries} />
    </div>
  );
};

export default Index;
