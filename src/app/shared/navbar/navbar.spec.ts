import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Navbar } from './navbar';

describe('Navbar', () => {
  it('shows the number of saved artworks', async () => {
    await TestBed.configureTestingModule({
      imports: [Navbar],
      providers: [provideRouter([])],
    }).compileComponents();
    const fixture = TestBed.createComponent(Navbar);
    fixture.componentRef.setInput('count', 3);
    await fixture.whenStable();
    expect((fixture.nativeElement as HTMLElement).textContent).toContain('My collection (3)');
  });
});
