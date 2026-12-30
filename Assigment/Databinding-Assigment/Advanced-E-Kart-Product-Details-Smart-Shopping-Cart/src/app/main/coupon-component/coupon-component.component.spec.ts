import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CouponComponentComponent } from './coupon-component.component';

describe('CouponComponentComponent', () => {
  let component: CouponComponentComponent;
  let fixture: ComponentFixture<CouponComponentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CouponComponentComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CouponComponentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
