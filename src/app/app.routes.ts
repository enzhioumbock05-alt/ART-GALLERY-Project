import { Routes } from '@angular/router';

import { ArtworkGallery } from './artworks/artwork-gallery/artwork-gallery';
import { NotFound } from './shared/not-found/not-found';

export const routes: Routes = [
  {
    path: '',
    component: ArtworkGallery,
    title: 'Gallery'
  },
  {
    path: 'artworks/:id',
    loadComponent: () =>
      import('./artworks/artwork-detail/artwork-detail').then(
        (m) => m.ArtworkDetail
      ),
    title: 'Artwork'
  },
  {
    path: '**',
    component: NotFound,
    title: 'Page Not Found'
  }
];