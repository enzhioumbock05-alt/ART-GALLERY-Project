import { TestBed } from '@angular/core/testing';
import { ErrorMessage } from './error-message';

describe('ErrorMessage', () => {
  it('shows the message it receives', async () => {
    await TestBed.configureTestingModule({ imports: [ErrorMessage] }).compileComponents();
    const fixture = TestBed.createComponent(ErrorMessage);
    fixture.componentRef.setInput('message', 'No connection to the museum.');
    await fixture.whenStable();
    expect((fixture.nativeElement as HTMLElement).textContent).toContain(
      'No connection to the museum.',
    );
  });
});
