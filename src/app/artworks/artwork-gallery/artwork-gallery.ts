
import { Component } from '@angular/core';

@Component({
  selector: 'app-artwork-gallery',
  imports: [],
  templateUrl: './artwork-gallery.html',
  styleUrl: './artwork-gallery.css'
})
export class ArtworkGallery {

  // Temporary sample artwork
  protected readonly sample = [
    {
      id: 27992,
      title: 'A Sunday on La Grande Jatte — 1884',
      artist: 'Georges Seurat (French, 1859–1891)',
      date: '1884–86',
      imageUrl: '/no-image.svg',
      imageAlt: 'A Sunday on La Grande Jatte',
      hasImage: false
    }
  ];

}
