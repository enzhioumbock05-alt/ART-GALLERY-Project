import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { ArtworkCard } from './artwork-card';

describe('ArtworkCard', () => {
  let component: ArtworkCard;
  let fixture: ComponentFixture<ArtworkCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ArtworkCard],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(ArtworkCard);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('artwork', {
      id: 16568,
      title: 'Water Lilies',
      artist: 'Claude Monet',
      date: '1906',
      imageUrl: '/no-image.svg',
      imageAlt: 'Water Lilies',
      hasImage: false,
    });
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
