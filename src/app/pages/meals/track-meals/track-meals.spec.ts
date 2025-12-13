import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TrackMeals } from './track-meals';

describe('TrackMeals', () => {
  let component: TrackMeals;
  let fixture: ComponentFixture<TrackMeals>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TrackMeals]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TrackMeals);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
