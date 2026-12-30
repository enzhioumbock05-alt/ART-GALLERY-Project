import { Component, input, output, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ArtworkItem } from '../../artworks/artwork';

@Component({
  imports: [RouterLink],
  selector: 'app-artwork-card',
  styleUrl: './artwork-card.css',
  templateUrl: './artwork-card.html',
})
export class ArtworkCard {
  readonly artwork = input.required<ArtworkItem>();
  readonly saved = input(false);
  readonly toggle = output<void>();

  protected readonly imageFailed = signal(false);
}
