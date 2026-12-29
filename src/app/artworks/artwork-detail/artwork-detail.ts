
import { Component, computed, effect, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ArtworksApi } from '../artworks-api';
import { Collection } from '../../collection/collection';
import { Loading } from '../../shared/loading/loading';
import { ErrorMessage } from '../../shared/error-message/error-message';

@Component({
  selector: 'app-artwork-detail',
  imports: [RouterLink, Loading, ErrorMessage],
  templateUrl: './artwork-detail.html',
  styleUrl: './artwork-detail.css'
})
export class ArtworkDetail {
  protected readonly api = inject(ArtworksApi);
  protected readonly collection = inject(Collection);

  readonly id = input.required<string>();

  protected readonly item = computed(() => {
    const artwork = this.api.selected();
    return artwork ? this.api.toItem(artwork) : null;
  });

  protected readonly saved = computed(() =>
    this.collection.has(Number(this.id()))
  );

  constructor() {
    effect(() => this.api.loadDetail(Number(this.id())));
  }

  toggle(): void {
    const item = this.item();

    if (item) {
      this.collection.toggle(item);
    }
  }
}
