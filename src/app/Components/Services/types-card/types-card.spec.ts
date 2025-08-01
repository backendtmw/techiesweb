import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TypesCard } from './types-card';

describe('TypesCard', () => {
  let component: TypesCard;
  let fixture: ComponentFixture<TypesCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TypesCard]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TypesCard);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
