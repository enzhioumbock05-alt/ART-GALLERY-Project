
import { signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { ArtworkDetail } from './artwork-detail';
import { ArtworksApi } from '../artworks-api';
import { Collection } from '../../collection/collection';

describe('ArtworkDetail', () => {
  let component: ArtworkDetail;
  let fixture: ComponentFixture<ArtworkDetail>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ArtworkDetail],
      providers: [
        provideRouter([]),
        {
          provide: ArtworksApi,
          useValue: {
            selected: signal(null),
            detailLoading: signal(false),
            detailError: signal(''),
            loadDetail: () => {},
            toItem: () => null
          }
        },
        {
          provide: Collection,
          useValue: {
            has: () => false,
            toggle: () => {}
          }
        }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(ArtworkDetail);
    fixture.componentRef.setInput('id', '27992');
    component = fixture.componentInstance;

    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
