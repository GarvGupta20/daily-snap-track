import { format, parseISO } from "date-fns";
import { Linkedin, Twitter, Link2, Calendar } from "lucide-react";
import { JournalEntry, SocialLink } from "@/types/journal";

interface JournalEntryCardProps {
  entry: JournalEntry;
  style?: React.CSSProperties;
}

const PlatformIcon = ({ platform }: { platform: SocialLink['platform'] }) => {
  switch (platform) {
    case 'linkedin':
      return <Linkedin className="w-4 h-4" />;
    case 'twitter':
      return <Twitter className="w-4 h-4" />;
    default:
      return <Link2 className="w-4 h-4" />;
  }
};

const JournalEntryCard = ({ entry, style }: JournalEntryCardProps) => {
  const parsedDate = parseISO(entry.date);

  return (
    <article
      className="bg-card rounded-xl p-6 shadow-card border border-border hover:shadow-hover transition-shadow duration-300"
      style={style}
    >
      <div className="flex items-center gap-2 text-muted-foreground mb-4">
        <Calendar className="w-4 h-4" />
        <time className="text-sm font-body font-medium">
          {format(parsedDate, "EEEE, MMMM do, yyyy")}
        </time>
      </div>

      <p className="text-foreground font-body leading-relaxed whitespace-pre-wrap mb-4">
        {entry.content}
      </p>

      {entry.photos.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-4">
          {entry.photos.map((photo, index) => (
            <div
              key={index}
              className="w-20 h-20 md:w-28 md:h-28 rounded-lg overflow-hidden shadow-card"
            >
              <img
                src={photo}
                alt={`Memory ${index + 1}`}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
              />
            </div>
          ))}
        </div>
      )}

      {entry.socialLinks.length > 0 && (
        <div className="flex flex-wrap gap-2 pt-4 border-t border-border">
          {entry.socialLinks.map((link) => (
            <a
              key={link.id}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-accent text-accent-foreground rounded-full text-sm font-body hover:bg-primary hover:text-primary-foreground transition-colors"
            >
              <PlatformIcon platform={link.platform} />
              <span className="max-w-[120px] truncate">
                {link.platform === 'other' ? 'Link' : link.platform.charAt(0).toUpperCase() + link.platform.slice(1)}
              </span>
            </a>
          ))}
        </div>
      )}
    </article>
  );
};

export default JournalEntryCard;
