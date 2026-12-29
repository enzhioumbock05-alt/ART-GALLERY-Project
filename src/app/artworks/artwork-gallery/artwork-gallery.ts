
import { Component, inject, OnInit } from '@angular/core';
import { ArtworksApi } from '../artworks-api';

@Component({
  selector: 'app-artwork-gallery',
  imports: [],
  templateUrl: './artwork-gallery.html',
  styleUrl: './artwork-gallery.css'
})
export class ArtworkGallery implements OnInit {

  protected readonly api = inject(ArtworksApi);

  protected currentPage = 1;
  protected currentQuery = '';

  ngOnInit(): void {
    this.api.load('', 1);
  }

  search(query: string): void {
    this.currentQuery = query.trim();
    this.currentPage = 1;
    this.api.load(this.currentQuery, this.currentPage);
  }

  changePage(page: number): void {
    if (page < 1 || page > this.api.totalPages()) {
      return;
    }

    this.currentPage = page;
    this.api.load(this.currentQuery, this.currentPage);
  }

}
