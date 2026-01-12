import { JournalEntry } from "@/types/journal";
import JournalEntryCard from "./JournalEntryCard";
import { BookOpen } from "lucide-react";

interface JournalTimelineProps {
  entries: JournalEntry[];
}

const JournalTimeline = ({ entries }: JournalTimelineProps) => {
  if (entries.length === 0) {
    return (
      <div className="text-center py-16 animate-fade-in">
        <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-accent flex items-center justify-center">
          <BookOpen className="w-8 h-8 text-muted-foreground" />
        </div>
        <h3 className="text-xl font-display font-medium text-foreground mb-2">
          No entries yet
        </h3>
        <p className="text-muted-foreground font-body">
          Start capturing your memories by adding your first entry above.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-display font-semibold text-foreground flex items-center gap-2">
        <span>Your Memories</span>
        <span className="text-sm font-body font-normal text-muted-foreground">
          ({entries.length} {entries.length === 1 ? 'entry' : 'entries'})
        </span>
      </h2>
      
      <div className="space-y-4">
        {entries.map((entry, index) => (
          <div
            key={entry.id}
            className="animate-slide-up"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <JournalEntryCard entry={entry} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default JournalTimeline;
