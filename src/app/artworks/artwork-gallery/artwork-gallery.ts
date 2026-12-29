
import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ArtworksApi } from '../artworks-api';

@Component({
  selector: 'app-artwork-gallery',
  imports: [],
  templateUrl: './artwork-gallery.html',
  styleUrl: './artwork-gallery.css'
})
export class ArtworkGallery implements OnInit {

  protected readonly api = inject(ArtworksApi);

  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  protected currentPage = 1;
  protected currentQuery = '';
  protected selectedTypeId: number | undefined = undefined;

  protected readonly imagesOnly = signal(false);

  protected readonly visibleArtworks = computed(() => {
    if (!this.imagesOnly()) {
      return this.api.artworks();
    }

    return this.api.artworks().filter(artwork => artwork.hasImage);
  });

  ngOnInit(): void {
    this.api.loadArtworkTypes();

    this.route.queryParamMap.subscribe(params => {
      this.currentQuery = params.get('q') || '';

      const type = params.get('type');
      this.selectedTypeId = type ? Number(type) : undefined;

      this.imagesOnly.set(params.get('images') === 'true');

      const page = Number(params.get('page') || 1);
      this.currentPage = Number.isInteger(page) && page > 0 ? page : 1;

      this.api.load(
        this.currentQuery,
        this.currentPage,
        this.selectedTypeId
      );
    });
  }

  search(query: string): void {
    this.currentQuery = query.trim();
    this.currentPage = 1;
    this.updateUrl();
  }

  filterByType(typeId: string): void {
    this.selectedTypeId = typeId === '' ? undefined : Number(typeId);
    this.currentPage = 1;
    this.updateUrl();
  }

  toggleImagesOnly(checked: boolean): void {
    this.imagesOnly.set(checked);
    this.currentPage = 1;
    this.updateUrl();
  }

  changePage(page: number): void {
    if (page < 1 || page > this.api.totalPages()) {
      return;
    }

    this.currentPage = page;
    this.updateUrl();
  }

  private updateUrl(): void {
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: {
        q: this.currentQuery || null,
        type: this.selectedTypeId ?? null,
        images: this.imagesOnly() ? 'true' : null,
        page: this.currentPage > 1 ? this.currentPage : null
      },
      queryParamsHandling: 'merge'
    });
  }

}
