import { ComponentFixture, TestBed } from '@angular/core/testing';
import { signal } from '@angular/core';
import { ActivatedRoute, Router, convertToParamMap } from '@angular/router';
import { BehaviorSubject } from 'rxjs';
import { vi } from 'vitest';

import { ArtworkGallery } from './artwork-gallery';
import { ArtworksApi } from '../artworks-api';
import { ArtworkItem, ArtworkType } from '../artwork';

describe('ArtworkGallery', () => {
  let component: ArtworkGallery;
  let fixture: ComponentFixture<ArtworkGallery>;

  // Simulate the URL query parameters
  let queryParams$: BehaviorSubject<ReturnType<typeof convertToParamMap>>;

  // Fake route
  const mockRoute = {
    queryParamMap: undefined as any
  };

  // Fake router
  const mockRouter = {
    navigate: vi.fn().mockResolvedValue(true)
  };

  // Fake API service
  const mockApi = {
    artworks: signal<ArtworkItem[]>([]),
    artworkTypes: signal<ArtworkType[]>([]),
    totalPages: signal(0),
    loading: signal(false),
    error: signal(''),
    load: vi.fn(),
    loadArtworkTypes: vi.fn()
  };

  beforeEach(async () => {
    queryParams$ = new BehaviorSubject(convertToParamMap({}));
    mockRoute.queryParamMap = queryParams$.asObservable();

    mockApi.artworks.set([]);
    mockApi.artworkTypes.set([]);
    mockApi.totalPages.set(0);
    mockApi.loading.set(false);
    mockApi.error.set('');
    mockApi.load.mockClear();
    mockApi.loadArtworkTypes.mockClear();
    mockRouter.navigate.mockClear();

    await TestBed.configureTestingModule({
      imports: [ArtworkGallery],
      providers: [
        {
          provide: ArtworksApi,
          useValue: mockApi
        },
        {
          provide: ActivatedRoute,
          useValue: mockRoute
        },
        {
          provide: Router,
          useValue: mockRouter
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

  it('should load artwork types when the gallery opens', () => {
    expect(mockApi.loadArtworkTypes).toHaveBeenCalled();
  });

  it('should load the first page when the gallery opens', () => {
    expect(mockApi.load).toHaveBeenCalledWith('', 1, undefined);
  });

  it('should search for artworks and update the URL', () => {
    component.search(' Monet ');

    expect(component['currentQuery']).toBe('Monet');

    expect(mockRouter.navigate).toHaveBeenCalledWith(
      [],
      expect.objectContaining({
        queryParams: expect.objectContaining({
          q: 'Monet',
          page: null
        }),
        queryParamsHandling: 'merge'
      })
    );
  });

  it('should load search results when the URL query parameters change', () => {
    queryParams$.next(convertToParamMap({
      q: 'Monet',
      page: '1'
    }));

    expect(mockApi.load).toHaveBeenLastCalledWith('Monet', 1, undefined);
  });

  it('should restore filters from the URL', () => {
    queryParams$.next(convertToParamMap({
      q: 'Monet',
      type: '1',
      images: 'true',
      page: '2'
    }));

    expect(component['currentQuery']).toBe('Monet');
    expect(component['selectedTypeId']).toBe(1);
    expect(component['imagesOnly']()).toBe(true);
    expect(component['currentPage']).toBe(2);

    expect(mockApi.load).toHaveBeenLastCalledWith('Monet', 2, 1);
  });

  it('should change to another page and update the URL', () => {
    mockApi.totalPages.set(5);

    component.changePage(2);

    expect(component['currentPage']).toBe(2);

    expect(mockRouter.navigate).toHaveBeenCalledWith(
      [],
      expect.objectContaining({
        queryParams: expect.objectContaining({
          page: 2
        }),
        queryParamsHandling: 'merge'
      })
    );
  });

  it('should not navigate to an invalid page', () => {
    mockApi.totalPages.set(5);

    component.changePage(6);

    expect(mockRouter.navigate).not.toHaveBeenCalled();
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

  it('should show only artworks with images when images-only filter is enabled', () => {
    mockApi.artworks.set([
      {
        id: 1,
        title: 'Water Lilies',
        artist: 'Claude Monet',
        date: '1906',
        imageUrl: '/image.jpg',
        imageAlt: 'Water Lilies',
        hasImage: true
      },
      {
        id: 2,
        title: 'No picture',
        artist: 'Unknown',
        date: '1900',
        imageUrl: '/no-image.svg',
        imageAlt: 'No picture',
        hasImage: false
      }
    ]);

    component['imagesOnly'].set(true);

    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.textContent).toContain('Water Lilies');
    expect(compiled.textContent).not.toContain('No picture');
  });
});