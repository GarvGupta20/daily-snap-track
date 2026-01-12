import { BookOpen } from "lucide-react";

const JournalHeader = () => {
  return (
    <header className="py-8 px-4 text-center border-b border-border">
      <div className="flex items-center justify-center gap-3 mb-2">
        <BookOpen className="w-8 h-8 text-primary" />
        <h1 className="text-4xl md:text-5xl font-display font-semibold text-foreground">
          Daily Reflections
        </h1>
      </div>
      <p className="text-muted-foreground font-body text-lg">
        Capture your days, one memory at a time
      </p>
    </header>
  );
};

export default JournalHeader;
