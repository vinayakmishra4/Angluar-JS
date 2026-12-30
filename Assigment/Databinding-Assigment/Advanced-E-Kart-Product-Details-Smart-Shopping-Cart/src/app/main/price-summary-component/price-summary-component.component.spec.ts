import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PriceSummaryComponentComponent } from './price-summary-component.component';

describe('PriceSummaryComponentComponent', () => {
  let component: PriceSummaryComponentComponent;
  let fixture: ComponentFixture<PriceSummaryComponentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PriceSummaryComponentComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PriceSummaryComponentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
