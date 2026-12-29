
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { signal } from '@angular/core';
import { vi } from 'vitest';

import { ArtworkGallery } from './artwork-gallery';
import { ArtworksApi } from '../artworks-api';
import { ArtworkItem } from '../artwork';

describe('ArtworkGallery', () => {
  let component: ArtworkGallery;
  let fixture: ComponentFixture<ArtworkGallery>;

  // Fake API service for testing
  const mockApi = {
    artworks: signal<ArtworkItem[]>([]),
    totalPages: signal(0),
    loading: signal(false),
    error: signal(''),
    load: vi.fn()
  };

  beforeEach(async () => {
    mockApi.artworks.set([]);
    mockApi.totalPages.set(0);
    mockApi.loading.set(false);
    mockApi.error.set('');
    mockApi.load.mockClear();

    await TestBed.configureTestingModule({
      imports: [ArtworkGallery],
      providers: [
        {
          provide: ArtworksApi,
          useValue: mockApi
        }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(ArtworkGallery);
    component = fixture.componentInstance;

    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should load the first page when the gallery opens', () => {
    expect(mockApi.load).toHaveBeenCalledWith('', 1);
  });

  it('should search for artworks', () => {
    component.search(' Monet ');

    expect(mockApi.load).toHaveBeenCalledWith('Monet', 1);
  });

  it('should change to another page', () => {
    mockApi.totalPages.set(5);

    component.changePage(2);

    expect(mockApi.load).toHaveBeenCalledWith('', 2);
    expect(component['currentPage']).toBe(2);
  });

  it('should not load an invalid page', () => {
    mockApi.totalPages.set(5);

    component.changePage(6);

    expect(mockApi.load).toHaveBeenCalledTimes(1);
  });

  it('should display artwork information', () => {
    mockApi.artworks.set([
      {
        id: 1,
        title: 'Water Lilies',
        artist: 'Claude Monet',
        date: '1906',
        imageUrl: '/no-image.svg',
        imageAlt: 'Water Lilies',
        hasImage: false
      }
    ]);

    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.textContent).toContain('Water Lilies');
    expect(compiled.textContent).toContain('Claude Monet');
    expect(compiled.textContent).toContain('1906');
  });
});
