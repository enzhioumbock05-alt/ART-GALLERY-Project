import { TestBed } from '@angular/core/testing';
import { Collection } from './collection';
import { ArtworkItem } from '../artworks/artwork';

const ITEM: ArtworkItem = {
  id: 27992,
  title: 'A Sunday on La Grande Jatte',
  artist: 'Georges Seurat',
  date: '1884',
  imageUrl: '/no-image.svg',
  imageAlt: 'A Sunday on La Grande Jatte',
  hasImage: false,
};

describe('Collection', () => {
  let service: Collection;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({});
    service = TestBed.inject(Collection);
  });

  it('adds and removes an artwork with toggle()', () => {
    service.toggle(ITEM);
    expect(service.has(27992)).toBe(true);
    expect(service.count()).toBe(1);
    service.toggle(ITEM);
    expect(service.has(27992)).toBe(false);
  });

  it('saves the list in localStorage', () => {
    service.toggle(ITEM);
    TestBed.tick(); // lets the effect run
    expect(localStorage.getItem('art-gallery-collection')).toContain('27992');
  });
});