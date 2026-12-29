import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { ProductDetailsComponent } from './product-details.component';

describe('ProductDetailsComponent', () => {
  let component: ProductDetailsComponent;
  let fixture: ComponentFixture<ProductDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ProductDetailsComponent ],
      imports: [CommonModule, FormsModule]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProductDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('updates the product image when a color is selected', () => {
    const blueSwatch = fixture.nativeElement.querySelector('[aria-label="Blue"]') as HTMLButtonElement;

    blueSwatch.click();
    fixture.detectChanges();

    const image = fixture.nativeElement.querySelector('.productdetails img') as HTMLImageElement;
    expect(component.selectedColor).toBe('BluePsyche');
    expect(image.src).toBe(component.productimage.BluePsyche);
  });

  it('includes selected add-ons in the final amount', () => {
    const amountWithoutAddons = component.getFinalPayableAmount();

    component.extendedWarranty = true;
    component.giftWrapping = true;

    expect(component.getFinalPayableAmount() - amountWithoutAddons).toBe(598);
  });

  it('shows delivery progress against the free-delivery threshold', () => {
    expect(component.getDeliveryProgress()).toBeCloseTo(
      (component.getSubtotal() / component.freeDeliveryThreshold) * 100
    );

    component.quantityInput = '2';

    expect(component.getDeliveryProgress()).toBe(100);
    expect(component.discountdevilery()).toBe(0);
  });

  it('renders the description character count and low-stock warning', () => {
    const characterCount = fixture.nativeElement.querySelector('.character-count') as HTMLElement;
    const stockWarning = fixture.nativeElement.querySelector('.stock-warning') as HTMLElement;

    expect(characterCount.textContent).toContain(`${component.description.length} characters`);
    expect(stockWarning.textContent).toContain(`${component.product.Stock} left in stock`);
  });

  it('toggles the component into dark mode', () => {
    const themeButton = fixture.nativeElement.querySelector('.theme-toggle') as HTMLButtonElement;

    themeButton.click();
    fixture.detectChanges();

    expect(component.isDarkMode).toBeTrue();
    expect(fixture.nativeElement.classList.contains('dark-mode')).toBeTrue();
  });

  it('rejects invalid quantities even when submitted directly', () => {
    component.selectedCoupon = 'SAVE200';
    for (const value of ['', '0', '-1', '2.5', '11', 'abc', '1e1']) {
      component.quantityInput = value;
      expect(component.quantityError).toBeTruthy();
      expect(component.getFinalPayableAmount()).toBe(0);
      component.onSubmit();
      expect(component.cartItem).toBeNull();
    }
  });

  it('disables checkout and hides totals until the input is corrected', async () => {
    await fixture.whenStable();
    const root = fixture.nativeElement;
    const input = root.querySelector('#quantity') as HTMLInputElement;
    for (const value of ['11', '2']) {
      input.value = value;
      input.dispatchEvent(new Event('input'));
      fixture.detectChanges();
      expect(root.querySelector('.cart-button').disabled).toBe(value === '11');
      expect(root.querySelector('.price-summary').hidden).toBe(value === '11');
    }
    expect(component.getSubtotal()).toBe(5510);
  });

  it('keeps the buttons within stock limits and resets to one', () => {
    component.changeQuantity(-1);
    expect(component.quantity).toBe(1);
    component.quantityInput = '10';
    component.changeQuantity(1);
    expect(component.quantity).toBe(10);
    component.onreset();
    expect(component.quantityInput).toBe('1');
  });

  it('blocks repeat submissions even after editing and restoring the quantity', () => {
    component.onSubmit();
    const original = component.cartItem;
    component.changeQuantity(1);
    expect(component.canAddToCart).toBeTrue();
    component.quantityInput = '01';
    component.onSubmit();
    expect(component.cartItem).toBe(original);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.cart-button').disabled).toBeTrue();
    component.onreset();
    expect(component.canAddToCart).toBeTrue();
  });

  it('allows a changed configuration but ignores wishlist and theme changes', () => {
    component.onSubmit();
    component.toggleEmployeeStatus();
    component.isDarkMode = true;
    expect(component.canAddToCart).toBeFalse();
    component.selectedColor = 'BluePsyche';
    expect(component.canAddToCart).toBeTrue();
    component.onSubmit();
    expect(component.cartItem?.color).toBe('Blue');
  });
});
