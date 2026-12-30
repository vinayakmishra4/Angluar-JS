import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProductGalleryComponentComponent } from './product-gallery-component.component';

describe('ProductGalleryComponentComponent', () => {
  let component: ProductGalleryComponentComponent;
  let fixture: ComponentFixture<ProductGalleryComponentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ProductGalleryComponentComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProductGalleryComponentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
