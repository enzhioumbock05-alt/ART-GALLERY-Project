import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ArtworkDetail } from './artwork-detail';

describe('ArtworkDetail', () => {
  let component: ArtworkDetail;
  let fixture: ComponentFixture<ArtworkDetail>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ArtworkDetail],
    }).compileComponents();

    fixture = TestBed.createComponent(ArtworkDetail);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
