import { TestBed } from '@angular/core/testing';
import { ArtworksApi } from './artworks-api';

describe('ArtworksApi', () => {
  let service: ArtworksApi;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ArtworksApi);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
