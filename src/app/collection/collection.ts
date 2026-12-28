import { Service, computed, effect, signal } from '@angular/core';
import { ArtworkItem } from '../artworks/artwork';

const STORAGE_KEY = 'art-gallery-collection';

@Service()
export class Collection {
  private readonly saved = signal<ArtworkItem[]>(this.read());
  readonly items = this.saved.asReadonly();
  readonly count = computed(() => this.saved().length);

  constructor() {
    // Every change of the list is written to localStorage
    effect(() => localStorage.setItem(STORAGE_KEY, JSON.stringify(this.saved())));
  }

  has(id: number): boolean {
    return this.saved().some((item) => item.id === id);
  }

  toggle(item: ArtworkItem): void {
    if (this.has(item.id)) {
      this.remove(item.id);
    } else {
      this.saved.update((list) => [...list, item]);
    }
  }

  remove(id: number): void {
    this.saved.update((list) => list.filter((item) => item.id !== id));
  }

  private read(): ArtworkItem[] {
    try {
      const text = localStorage.getItem(STORAGE_KEY);
      return text ? (JSON.parse(text) as ArtworkItem[]) : [];
    } catch {
      return [];
    }
  }
}