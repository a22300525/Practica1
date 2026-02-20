import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PoductCard } from './product-card';

describe('PoductCard', () => {
  let component: PoductCard;
  let fixture: ComponentFixture<PoductCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PoductCard]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PoductCard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
