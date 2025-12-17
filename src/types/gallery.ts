export interface MediaItem {
  id: string;
  type: 'image' | 'video';
  src: string;
  alt: string;
  title: string;
  description?: string;
  thumbnail?: string;
  width?: number;
  height?: number;
}

export interface GalleryPage {
  id: string;
  title: string;
  items: MediaItem[];
  pageNumber: number;
}

export interface PersonalInfo {
  name: string;
  title: string;
  bio: string;
  avatar: string;
  skills: string[];
  contact: {
    email: string;
    website?: string;
    social: {
      platform: string;
      url: string;
    }[];
  };
}

export interface BookState {
  currentPage: number;
  isFlipping: boolean;
  direction: 'forward' | 'backward' | null;
}