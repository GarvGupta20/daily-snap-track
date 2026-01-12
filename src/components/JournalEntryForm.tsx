import { useState } from "react";
import { format } from "date-fns";
import { Calendar as CalendarIcon, PenLine } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import PhotoUpload from "./PhotoUpload";
import SocialLinkInput from "./SocialLinkInput";
import { JournalEntry, SocialLink } from "@/types/journal";
import { cn } from "@/lib/utils";

interface JournalEntryFormProps {
  onSubmit: (entry: Omit<JournalEntry, 'id' | 'createdAt'>) => void;
}

const JournalEntryForm = ({ onSubmit }: JournalEntryFormProps) => {
  const [date, setDate] = useState<Date>(new Date());
  const [content, setContent] = useState("");
  const [photos, setPhotos] = useState<string[]>([]);
  const [socialLinks, setSocialLinks] = useState<SocialLink[]>([]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!content.trim()) return;

    onSubmit({
      date: format(date, 'yyyy-MM-dd'),
      content: content.trim(),
      photos,
      socialLinks,
    });

    // Reset form
    setContent("");
    setPhotos([]);
    setSocialLinks([]);
    setDate(new Date());
  };

  return (
    <form onSubmit={handleSubmit} className="bg-card rounded-xl p-6 shadow-soft border border-border space-y-6 animate-fade-in">
      <div className="flex items-center gap-3 pb-4 border-b border-border">
        <PenLine className="w-5 h-5 text-primary" />
        <h2 className="text-xl font-display font-semibold text-foreground">
          New Entry
        </h2>
      </div>

      <div className="space-y-2">
        <label className="block text-sm font-medium text-foreground font-body">
          Date
        </label>
        <Popover>
          <PopoverTrigger asChild>
            <Button
              variant="outline"
              className={cn(
                "w-full justify-start text-left font-body bg-card",
                !date && "text-muted-foreground"
              )}
            >
              <CalendarIcon className="mr-2 h-4 w-4" />
              {date ? format(date, "EEEE, MMMM do, yyyy") : "Pick a date"}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0" align="start">
            <Calendar
              mode="single"
              selected={date}
              onSelect={(d) => d && setDate(d)}
              initialFocus
              className="pointer-events-auto"
            />
          </PopoverContent>
        </Popover>
      </div>

      <div className="space-y-2">
        <label className="block text-sm font-medium text-foreground font-body">
          What happened yesterday?
        </label>
        <Textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Write about your day... What did you accomplish? Who did you meet? What made you smile?"
          className="min-h-[150px] font-body bg-card resize-none"
        />
      </div>

      <PhotoUpload photos={photos} onPhotosChange={setPhotos} />
      
      <SocialLinkInput links={socialLinks} onLinksChange={setSocialLinks} />

      <Button
        type="submit"
        className="w-full font-body font-medium"
        disabled={!content.trim()}
      >
        Save Entry
      </Button>
    </form>
  );
};

export default JournalEntryForm;
