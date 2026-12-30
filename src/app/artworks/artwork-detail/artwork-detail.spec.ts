import { signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { vi } from 'vitest';

import { ArtworkDetail } from './artwork-detail';
import { ArtworksApi } from '../artworks-api';
import { Collection } from '../../collection/collection';
import { Artwork } from '../artwork';

describe('ArtworkDetail', () => {
  let component: ArtworkDetail;
  let fixture: ComponentFixture<ArtworkDetail>;

  // Simulate an artwork returned by the API
  const selectedArtwork = signal<Artwork | null>(null);

  // Fake API service
  const mockApi = {
    selected: selectedArtwork,
    detailLoading: signal(false),
    detailError: signal(''),

    loadDetail: vi.fn(),

    toItem: vi.fn(() => ({
      id: 27992,
      title: 'A Sunday on La Grande Jatte',
      artist: 'Georges Seurat',
      date: '1884-86',
      imageUrl: '/no-image.svg',
      imageAlt: 'A Sunday on La Grande Jatte',
      hasImage: false
    }))
  };

  // Fake collection service
  const mockCollection = {
    has: vi.fn().mockReturnValue(false),
    toggle: vi.fn()
  };

  beforeEach(async () => {
    selectedArtwork.set(null);
    mockApi.loadDetail.mockClear();
    mockApi.toItem.mockClear();
    mockCollection.has.mockClear();
    mockCollection.toggle.mockClear();

    await TestBed.configureTestingModule({
      imports: [ArtworkDetail],
      providers: [
        provideRouter([]),
        {
          provide: ArtworksApi,
          useValue: mockApi
        },
        {
          provide: Collection,
          useValue: mockCollection
        }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(ArtworkDetail);

    // Give the component an artwork ID
    fixture.componentRef.setInput('id', '27992');

    component = fixture.componentInstance;

    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should load the artwork using the correct ID', () => {
    expect(mockApi.loadDetail).toHaveBeenCalledWith(27992);
  });

  it('should display the artwork title when artwork data is available', () => {
    selectedArtwork.set({
      id: 27992,
      title: 'A Sunday on La Grande Jatte',
      artist_display: 'Georges Seurat',
      date_display: '1884-86',
      dimensions: '207.5 × 308.1 cm',
      medium_display: 'Oil on canvas',
      place_of_origin: 'France',
      credit_line: 'Art Institute of Chicago',
      description: 'A famous painting.'
    });

    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('h1')?.textContent)
      .toContain('A Sunday on La Grande Jatte');

    expect(compiled.textContent).toContain('Georges Seurat');
    expect(compiled.textContent).toContain('Oil on canvas');
  });
});