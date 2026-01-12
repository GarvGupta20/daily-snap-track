export interface SocialLink {
  id: string;
  url: string;
  platform: 'linkedin' | 'twitter' | 'other';
}

export interface JournalEntry {
  id: string;
  date: string;
  content: string;
  photos: string[];
  socialLinks: SocialLink[];
  createdAt: string;
}
