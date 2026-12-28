import { HttpClient, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { Service, inject, signal } from '@angular/core';
import { Subscription } from 'rxjs';
import { API_URL } from '../api';
import { Artwork, ArtworkItem, ArtworkSummary, DetailResponse, ListResponse } from './artwork';

const PAGE_SIZE = 12;
const SEARCH_MAX_RESULTS = 1000; // the API refuses search pages beyond 1,000 results
const LIST_FIELDS = 'id,title,artist_display,date_display,image_id,thumbnail';
const DETAIL_FIELDS = [
  LIST_FIELDS,
  'dimensions,medium_display,place_of_origin,credit_line,description',
].join(',');
const NO_IMAGE = '/no-image.svg';
const HEADERS = new HttpHeaders({
  'AIC-User-Agent': 'art-gallery-student-project (group-email@example.com)',
});

@Service()
export class ArtworksApi {
  private readonly http = inject(HttpClient);
  private iiifUrl = '';
  private listRequest?: Subscription;
  private detailRequest?: Subscription;
  private readonly cache = new Map<number, Artwork>();

  // Gallery state
  private readonly items = signal<ArtworkItem[]>([]);
  private readonly pages = signal(0);
  readonly artworks = this.items.asReadonly();
  readonly totalPages = this.pages.asReadonly();
  readonly loading = signal(false);
  readonly error = signal('');

  // Detail state
  private readonly current = signal<Artwork | null>(null);
  readonly selected = this.current.asReadonly();
  readonly detailLoading = signal(false);
  readonly detailError = signal('');

  load(q: string, page: number, typeId?: number): void {
    const text = q.trim();
    const searching = text !== '' || typeId !== undefined;
    const url = searching ? `${API_URL}/artworks/search` : `${API_URL}/artworks`;
    const params: Record<string, string | number> = { page, limit: PAGE_SIZE, fields: LIST_FIELDS };
    if (text !== '') {
      params['q'] = `"${text}"`; // quotes: otherwise the API never returns zero results
    }
    if (typeId !== undefined) {
      params['query[term][artwork_type_id]'] = typeId;
    }

    this.listRequest?.unsubscribe(); // an older, slower answer must not replace a newer one
    this.loading.set(true);
    this.error.set('');
    this.listRequest = this.http
      .get<ListResponse<ArtworkSummary>>(url, { params, headers: HEADERS })
      .subscribe({
        next: (response) => {
          this.iiifUrl = response.config.iiif_url;
          this.items.set(response.data.map((artwork) => this.toItem(artwork)));
          const limit = searching
            ? Math.floor(SEARCH_MAX_RESULTS / PAGE_SIZE)
            : response.pagination.total_pages;
          this.pages.set(Math.min(response.pagination.total_pages, limit));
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

  loadDetail(id: number): void {
    this.detailRequest?.unsubscribe();
    this.detailError.set('');
    const saved = this.cache.get(id);
    if (saved) {
      this.current.set(saved);
      this.detailLoading.set(false);
      return;
    }
    this.current.set(null);
    this.detailLoading.set(true);
    this.detailRequest = this.http
      .get<DetailResponse<Artwork>>(`${API_URL}/artworks/${id}`, {
        params: { fields: DETAIL_FIELDS },
        headers: HEADERS,
      })
      .subscribe({
        next: (response) => {
          this.iiifUrl = response.config.iiif_url;
          this.cache.set(id, response.data);
          this.current.set(response.data);
          this.detailLoading.set(false);
        },
        error: (err: HttpErrorResponse) => {
          this.detailError.set(`Error ${err.status}`);
          this.detailLoading.set(false);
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