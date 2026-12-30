import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { ArtworkCard } from './artwork-card';

describe('ArtworkCard', () => {
  let fixture: ComponentFixture<ArtworkCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ArtworkCard],
      providers: [provideRouter([])],
    }).compileComponents();
    fixture = TestBed.createComponent(ArtworkCard);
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

  it('shows the title and links to the detail page', () => {
    const element = fixture.nativeElement as HTMLElement;
    expect(element.querySelector('h2')?.textContent).toContain('Water Lilies');
    expect(element.querySelector('a')?.getAttribute('href')).toBe('/artworks/16568');
  });

  it('emits toggle when the button is clicked', () => {
    let clicked = false;
    fixture.componentInstance.toggle.subscribe(() => (clicked = true));
    (fixture.nativeElement as HTMLElement).querySelector('button')?.click();
    expect(clicked).toBe(true);
  });
});
