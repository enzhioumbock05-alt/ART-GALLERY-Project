import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ArtworksApi } from './artworks-api';
import { API_URL } from '../api';

const CONFIG = { iiif_url: 'https://www.artic.edu/iiif/2', website_url: 'https://www.artic.edu' };

describe('ArtworksApi', () => {
  let service: ArtworksApi;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(ArtworksApi);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());
  it('loads the available artwork types', () => {
  service.loadArtworkTypes();

  expect(service.typesLoading()).toBe(true);

  const req = http.expectOne((r) => r.url === `${API_URL}/artwork-types`);

  expect(req.request.params.get('limit')).toBe('100');
  expect(req.request.params.get('fields')).toBe('id,title');
  expect(req.request.headers.has('AIC-User-Agent')).toBe(true);

  req.flush({
    pagination: {
      total: 2,
      limit: 100,
      offset: 0,
      total_pages: 1,
      current_page: 1
    },
    data: [
      { id: 1, title: 'Painting' },
      { id: 23, title: 'Vessel' }
    ],
    config: CONFIG
  });

  expect(service.typesLoading()).toBe(false);
  expect(service.artworkTypes().length).toBe(2);
  expect(service.artworkTypes()[0].title).toBe('Painting');
});

  it('loads a page of the plain list and builds image URLs', () => {
    service.load('', 1);
    expect(service.loading()).toBe(true);

    const req = http.expectOne((r) => r.url === `${API_URL}/artworks`);
    expect(req.request.params.get('limit')).toBe('12');
    expect(req.request.headers.has('AIC-User-Agent')).toBe(true);
    req.flush({
      pagination: { total: 24, limit: 12, offset: 0, total_pages: 2, current_page: 1 },
      data: [
        {
          id: 1,
          title: 'Water Lilies',
          artist_display: 'Claude Monet\nFrench, 1840-1926',
          date_display: '1906',
          image_id: 'abc',
        },
        {
          id: 2,
          title: 'No picture',
          artist_display: 'Unknown',
          date_display: '1900',
          image_id: null,
        },
      ],
      config: CONFIG,
    });

    expect(service.loading()).toBe(false);
    expect(service.totalPages()).toBe(2);
    expect(service.artworks()[0].artist).toBe('Claude Monet');
    expect(service.artworks()[0].imageUrl).toBe(
      'https://www.artic.edu/iiif/2/abc/full/843,/0/default.jpg',
    );
    expect(service.artworks()[1].imageUrl).toBe('/no-image.svg');
  });

  it('searches with quotes and caps the pages at 1,000 results', () => {
    service.load('monet', 1, 1);
    const req = http.expectOne((r) => r.url === `${API_URL}/artworks/search`);
    expect(req.request.params.get('q')).toBe('"monet"');
    expect(req.request.params.get('query[term][artwork_type_id]')).toBe('1');
    req.flush({
      pagination: { total: 5000, limit: 12, offset: 0, total_pages: 417, current_page: 1 },
      data: [],
      config: CONFIG,
    });
    expect(service.totalPages()).toBe(83);
  });

  it('shows a message when the connection fails', () => {
    service.load('', 1);
    http.expectOne((r) => r.url === `${API_URL}/artworks`).error(new ProgressEvent('error'));
    expect(service.loading()).toBe(false);
    expect(service.error()).toContain('No connection');
  });

  it('shows "does not exist" for an unknown artwork', () => {
    service.loadDetail(999999999);
    http
      .expectOne((r) => r.url === `${API_URL}/artworks/999999999`)
      .flush(
        { status: 404, error: 'Not found', detail: 'The item you requested cannot be found.' },
        { status: 404, statusText: 'Not Found' },
      );
    expect(service.detailError()).toBe('This artwork does not exist.');
  });

  it('does not ask the API twice for the same artwork', () => {
    service.loadDetail(27992);
    http
      .expectOne((r) => r.url === `${API_URL}/artworks/27992`)
      .flush({
        data: {
          id: 27992,
          title: 'A Sunday on La Grande Jatte',
          artist_display: 'Georges Seurat',
          date_display: '1884',
          image_id: 'x',
        },
        config: CONFIG,
      });
    service.loadDetail(27992);
    http.expectNone((r) => r.url === `${API_URL}/artworks/27992`);
    expect(service.selected()?.title).toBe('A Sunday on La Grande Jatte');
  });
});