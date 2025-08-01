import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OutstaffingComponent } from './outstaffing.component';

describe('Outstaffing', () => {
  let component: OutstaffingComponent;
  let fixture: ComponentFixture<OutstaffingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OutstaffingComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OutstaffingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
