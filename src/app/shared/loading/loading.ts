import { Component, input } from '@angular/core';

@Component({
  selector: 'app-loading',
  styleUrl: './loading.css',
  templateUrl: './loading.html',
})
export class Loading {
  readonly label = input('Loading artworks…');
}
