import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QuantitySelectorComponentComponent } from './quantity-selector-component.component';

describe('QuantitySelectorComponentComponent', () => {
  let component: QuantitySelectorComponentComponent;
  let fixture: ComponentFixture<QuantitySelectorComponentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ QuantitySelectorComponentComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(QuantitySelectorComponentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
