import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OfferBadgeComponent } from './offer-badge.component';

describe('OfferBadgeComponent', () => {
  let component: OfferBadgeComponent;
  let fixture: ComponentFixture<OfferBadgeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ OfferBadgeComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OfferBadgeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
