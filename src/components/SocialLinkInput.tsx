import { useState } from "react";
import { Linkedin, Twitter, Link2, Plus, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { SocialLink } from "@/types/journal";

interface SocialLinkInputProps {
  links: SocialLink[];
  onLinksChange: (links: SocialLink[]) => void;
}

const detectPlatform = (url: string): 'linkedin' | 'twitter' | 'other' => {
  if (url.includes('linkedin.com')) return 'linkedin';
  if (url.includes('twitter.com') || url.includes('x.com')) return 'twitter';
  return 'other';
};

const PlatformIcon = ({ platform }: { platform: SocialLink['platform'] }) => {
  switch (platform) {
    case 'linkedin':
      return <Linkedin className="w-4 h-4 text-[#0077b5]" />;
    case 'twitter':
      return <Twitter className="w-4 h-4 text-foreground" />;
    default:
      return <Link2 className="w-4 h-4 text-muted-foreground" />;
  }
};

const SocialLinkInput = ({ links, onLinksChange }: SocialLinkInputProps) => {
  const [inputValue, setInputValue] = useState("");

  const addLink = () => {
    if (!inputValue.trim()) return;
    
    const newLink: SocialLink = {
      id: Date.now().toString(),
      url: inputValue.trim(),
      platform: detectPlatform(inputValue),
    };
    
    onLinksChange([...links, newLink]);
    setInputValue("");
  };

  const removeLink = (id: string) => {
    onLinksChange(links.filter((link) => link.id !== id));
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      addLink();
    }
  };

  return (
    <div className="space-y-3">
      <label className="block text-sm font-medium text-foreground font-body">
        Social Posts
      </label>

      {links.length > 0 && (
        <div className="space-y-2">
          {links.map((link) => (
            <div
              key={link.id}
              className="flex items-center gap-2 p-2 bg-card rounded-lg border border-border group"
            >
              <PlatformIcon platform={link.platform} />
              <a
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 text-sm text-foreground hover:text-primary truncate font-body"
              >
                {link.url}
              </a>
              <button
                onClick={() => removeLink(link.id)}
                className="p-1 text-muted-foreground hover:text-destructive opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      )}

      <div className="flex gap-2">
        <Input
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Paste LinkedIn or Twitter URL..."
          className="flex-1 font-body bg-card"
        />
        <Button
          onClick={addLink}
          size="icon"
          variant="outline"
          className="shrink-0"
        >
          <Plus className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
};

export default SocialLinkInput;
