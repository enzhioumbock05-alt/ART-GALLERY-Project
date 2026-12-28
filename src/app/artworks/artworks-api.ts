import { HttpClient, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { Service, inject, signal } from '@angular/core';
import { API_URL } from '../api';
import { ArtworkItem, ArtworkSummary, ListResponse } from './artwork';

const PAGE_SIZE = 12;
const LIST_FIELDS = 'id,title,artist_display,date_display,image_id,thumbnail';
const NO_IMAGE = '/no-image.svg';
const HEADERS = new HttpHeaders({
  'AIC-User-Agent': 'art-gallery-student-project (group-email@example.com)',
});

@Service()
export class ArtworksApi {
  private readonly http = inject(HttpClient);
  private iiifUrl = '';

  // Gallery state
  private readonly items = signal<ArtworkItem[]>([]);
  private readonly pages = signal(0);
  readonly artworks = this.items.asReadonly();
  readonly totalPages = this.pages.asReadonly();
  readonly loading = signal(false);
  readonly error = signal('');

  load(page: number): void {
    const params = { page, limit: PAGE_SIZE, fields: LIST_FIELDS };
    this.loading.set(true);
    this.error.set('');
    this.http
      .get<ListResponse<ArtworkSummary>>(`${API_URL}/artworks`, {
        params,
        headers: HEADERS,
      })
      .subscribe({
        next: (response) => {
          this.iiifUrl = response.config.iiif_url;
          this.items.set(response.data.map((artwork) => this.toItem(artwork)));
          this.pages.set(response.pagination.total_pages);
          this.loading.set(false);
        },
        error: (err: HttpErrorResponse) => {
          this.items.set([]);
          this.pages.set(0);
          this.error.set(`Error ${err.status}`); // clear messages come in commit 5
          this.loading.set(false);
        },
      });
  }

  toItem(artwork: ArtworkSummary): ArtworkItem {
    const hasImage = !!artwork.image_id && this.iiifUrl !== '';
    return {
      id: artwork.id,
      title: artwork.title,
      artist: artwork.artist_display.split('\n')[0],
      date: artwork.date_display,
      imageUrl: hasImage ? `${this.iiifUrl}/${artwork.image_id}/full/843,/0/default.jpg` : NO_IMAGE,
      imageAlt: artwork.thumbnail?.alt_text || artwork.title,
      hasImage,
    };
  }
}