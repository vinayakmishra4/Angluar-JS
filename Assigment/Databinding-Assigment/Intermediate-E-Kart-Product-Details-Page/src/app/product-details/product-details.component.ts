import { Component, HostBinding } from '@angular/core';

type ProductColor =
  | 'BlackPsyche'
  | 'GreenMilitia'
  | 'WhitePrism'
  | 'BluePsyche';

type CouponCode = 'SAVE100' | 'SAVE200' | 'FREEDEL';

@Component({
  selector: 'app-product-details',
  templateUrl: './product-details.component.html',
  styleUrls: ['./product-details.component.css'],
})
export class ProductDetailsComponent {
  @HostBinding('class.dark-mode')
  get darkModeClass(): boolean {
    return this.isDarkMode;
  }

  rating = 5;
  quantityInput = '1';

  selectedCoupon: CouponCode | '' = '';
  selectedColor: ProductColor = 'BlackPsyche';

  extendedWarranty = false;
  giftWrapping = false;
  isDarkMode = false;

  readonly warrantyPrice = 499;
  readonly giftWrappingPrice = 99;
  readonly freeDeliveryThreshold = 3000;
  readonly lowStockThreshold = 10;

  couponError = '';

  description =
    'Enjoy rich, immersive sound and all-day comfort with the boAt Rockerz Plus 550 wireless headphones. Designed for music, calls, and everyday listening.';

  product = {
    productId: 'PROD101',
    productName: 'boAt Rockerz Plus 550',
    brand: 'boAt',
    category: 'Electronics',
    originalPrice: 5990,
    discount: 54,
    stock: 10,
    productRating: 4.5,
    wishlistStatus: 'Not Added',
  };

  readonly couponDetails: Record<
    CouponCode,
    { discount: number; freeDelivery: boolean }
  > = {
    SAVE100: {
      discount: 100,
      freeDelivery: true,
    },
    SAVE200: {
      discount: 200,
      freeDelivery: true,
    },
    FREEDEL: {
      discount: 0,
      freeDelivery: true,
    },
  };

  colorOptions: {
    key: ProductColor;
    label: string;
    value: string;
  }[] = [
    { key: 'BlackPsyche', label: 'Black', value: '#222222' },
    { key: 'GreenMilitia', label: 'Green', value: '#526b4a' },
    { key: 'WhitePrism', label: 'White', value: '#eeeeee' },
    { key: 'BluePsyche', label: 'Blue', value: '#315f91' },
  ];

  readonly productImages: Record<ProductColor, string> = {
    BlackPsyche:
      'https://www.boat-lifestyle.com/cdn/shop/files/Artboard2_2f1c3080-19b9-4db1-89c7-14c3da3919e3_700x.png?v=1755688075',
    GreenMilitia:
      'https://www.boat-lifestyle.com/cdn/shop/files/Artboard_2_07fcce5a-decc-4950-80ef-a0327a4c0c33_700x.png?v=1755688410',
    WhitePrism:
      'https://www.boat-lifestyle.com/cdn/shop/files/Artboard_2_42a13559-95ab-481c-bb9c-65df2f66df36_700x.png?v=1755688361',
    BluePsyche:
      'https://www.boat-lifestyle.com/cdn/shop/files/Artboard_2_87e67095-f0c0-4209-80ef-c0ecae7f28b5_700x.png?v=1755688361',
  };

  cartItem: {
    productName: string;
    quantity: number;
    coupon: string;
    finalAmount: number;
    color: string;
    extendedWarranty: boolean;
    giftWrapping: boolean;
  } | null = null;

  // Quantity validation
  get quantityError(): string {
    const value = this.quantityInput.trim();

    if (!value) return 'Enter a quantity.';

    if (!/^[0-9]+$/.test(value)) {
      return 'Enter a whole number using digits only.';
    }

    if (Number(value) < 1) {
      return 'Choose at least 1 item.';
    }

    if (Number(value) > this.product.stock) {
      return 'Only ' + this.product.stock + ' available.';
    }

    return '';
  }

  get isQuantityValid(): boolean {
    return this.quantityError === '';
  }

  get quantity(): number {
    return this.isQuantityValid ? Number(this.quantityInput) : 0;
  }

  // Product pricing
  getDiscountedPrice(): number {
    return Math.round(
      this.product.originalPrice -
        (this.product.originalPrice * this.product.discount) / 100,
    );
  }

  getProductDiscount(): number {
    return Math.round(
      (this.product.originalPrice * this.product.discount) / 100,
    );
  }

  getSubtotal(): number {
    return this.quantity * this.getDiscountedPrice();
  }

  // Quantity controls
  changeQuantity(step: -1 | 1): void {
    if (!this.isQuantityValid) return;

    const next = this.quantity + step;

    if (next < 1 || next > this.product.stock) return;

    this.quantityInput = String(next);
  }

  // Coupon handling
  applyCoupon(coupon: CouponCode, event: Event): void {
    const checkbox = event.target as HTMLInputElement;

    if (!checkbox.checked) {
      if (this.selectedCoupon === coupon) {
        this.removeCoupon();
      }
      return;
    }

    if (!this.couponDetails[coupon]) {
      this.selectedCoupon = '';
      this.couponError = 'Invalid coupon code.';
      return;
    }

    this.selectedCoupon = coupon;
    this.couponError = '';
  }

  removeCoupon(): void {
    this.selectedCoupon = '';
    this.couponError = '';
  }

  getCouponDiscount(): number {
    if (!this.selectedCoupon) return 0;

    return this.couponDetails[this.selectedCoupon].discount;
  }

  private hasFreeDeliveryCoupon(): boolean {
    return (
      this.selectedCoupon !== '' &&
      this.couponDetails[this.selectedCoupon].freeDelivery
    );
  }

  // Delivery calculations
  getDeliveryCharge(): number {
    if (!this.isQuantityValid) return 0;

    if (this.hasFreeDeliveryCoupon()) return 0;

    return this.getSubtotal() < this.freeDeliveryThreshold ? 100 : 0;
  }

  getDeliveryProgress(): number {
    if (!this.isQuantityValid) return 0;

    if (this.hasFreeDeliveryCoupon()) return 100;

    return Math.min(
      (this.getSubtotal() / this.freeDeliveryThreshold) * 100,
      100,
    );
  }

  getAmountToFreeDelivery(): number {
    if (!this.isQuantityValid) return 0;

    if (this.hasFreeDeliveryCoupon()) return 0;

    return Math.max(this.freeDeliveryThreshold - this.getSubtotal(), 0);
  }

  // Add-on calculations
  getAddonTotal(): number {
    return (
      (this.extendedWarranty ? this.warrantyPrice : 0) +
      (this.giftWrapping ? this.giftWrappingPrice : 0)
    );
  }

  // Selected color
  get selectedColorLabel(): string {
    return (
      this.colorOptions.find((option) => option.key === this.selectedColor)
        ?.label ?? 'Black'
    );
  }

  // Final amount
  getFinalPayableAmount(): number {
    if (!this.isQuantityValid) return 0;

    return (
      this.getSubtotal() +
      this.getDeliveryCharge() +
      this.getAddonTotal() -
      this.getCouponDiscount()
    );
  }

  getTotalSavings(): number {
    if (!this.isQuantityValid) return 0;

    const productSavings = this.quantity * this.getProductDiscount();

    const standardDelivery =
      this.getSubtotal() < this.freeDeliveryThreshold ? 100 : 0;

    const deliverySavings = this.hasFreeDeliveryCoupon()
      ? standardDelivery
      : 0;

    return (
      productSavings +
      this.getCouponDiscount() +
      deliverySavings
    );
  }

  // Wishlist
  toggleWishlist(): void {
    this.product.wishlistStatus =
      this.product.wishlistStatus === 'Added' ? 'Not Added' : 'Added';
  }

  // Duplicate cart prevention
  get isAlreadyInCart(): boolean {
    const item = this.cartItem;

    return (
      this.isQuantityValid &&
      item !== null &&
      item.quantity === this.quantity &&
      item.color === this.selectedColorLabel &&
      item.coupon === (this.selectedCoupon || 'None') &&
      item.extendedWarranty === this.extendedWarranty &&
      item.giftWrapping === this.giftWrapping
    );
  }

  get canAddToCart(): boolean {
    return this.isQuantityValid && !this.isAlreadyInCart;
  }

  // Add to cart
  onSubmit(): void {
    if (!this.canAddToCart) return;

    this.cartItem = {
      productName: this.product.productName,
      quantity: this.quantity,
      coupon: this.selectedCoupon || 'None',
      finalAmount: this.getFinalPayableAmount(),
      color: this.selectedColorLabel,
      extendedWarranty: this.extendedWarranty,
      giftWrapping: this.giftWrapping,
    };
  }

  // Reset product details
  resetProductDetails(): void {
    this.quantityInput = '1';
    this.removeCoupon();
    this.product.wishlistStatus = 'Not Added';
    this.selectedColor = 'BlackPsyche';
    this.extendedWarranty = false;
    this.giftWrapping = false;
    this.cartItem = null;
  }
}