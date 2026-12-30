import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProductOptionsComponentComponent } from './product-options-component.component';

describe('ProductOptionsComponentComponent', () => {
  let component: ProductOptionsComponentComponent;
  let fixture: ComponentFixture<ProductOptionsComponentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ProductOptionsComponentComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProductOptionsComponentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
