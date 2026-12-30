import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Collection } from './collection/collection';
import { Footer } from './shared/footer/footer';
import { Navbar } from './shared/navbar/navbar';

@Component({
  imports: [RouterOutlet, Navbar, Footer],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly collection = inject(Collection);
}
