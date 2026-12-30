// Interfaces for the Art Institute of Chicago API (checked against the live API).

export interface ApiConfig {
  iiif_url: string; // "https://www.artic.edu/iiif/2": read it from here, never type it
  website_url: string;
}

export interface Pagination {
  total: number;
  limit: number;
  offset: number;
  total_pages: number;
  current_page: number;
  prev_url?: string; // only in the plain list, not on page 1
  next_url?: string; // only in the plain list, not on the last page
}
export interface ArtworkType {
  id: number;
  title: string;
}

export interface Thumbnail {
  width: number;
  height: number;
  alt_text?: string | null;
  lqip?: string | null;
}

// What the gallery and the search ask for (fields=...)
export interface ArtworkSummary {
  id: number;
  title: string;
  artist_display: string; // can hold "\n" between the name and the dates
  date_display: string;
  image_id?: string | null; // null for about 2% of artworks
  thumbnail?: Thumbnail | null;
}

// The detail page asks for these extra fields
export interface Artwork extends ArtworkSummary {
  dimensions?: string | null;
  medium_display?: string | null;
  place_of_origin?: string | null;
  credit_line?: string | null;
  description?: string | null; // HTML
}

export interface ListResponse<T> {
  pagination: Pagination;
  data: T[];
  config: ApiConfig;
}

export interface DetailResponse<T> {
  data: T;
  config: ApiConfig;
}

// What the service gives to pages and cards: already transformed
export interface ArtworkItem {
  id: number;
  title: string;
  artist: string; // first line of artist_display
  date: string;
  imageUrl: string; // built from iiif_url + image_id, or the default image
  imageAlt: string;
  hasImage: boolean;
}