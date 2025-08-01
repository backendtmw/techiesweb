import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Simplecard } from './simplecard';

describe('Simplecard', () => {
  let component: Simplecard;
  let fixture: ComponentFixture<Simplecard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Simplecard]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Simplecard);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
