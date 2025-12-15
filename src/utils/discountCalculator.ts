import { Product } from '../models/Product';

export class DiscountCalculator {
  static calculateDiscountAmount(product: Product): number {
    return product.price * (product.discountPercentage / 100);
  }

  static calculateFinalPrice(product: Product): number {
    return product.getPriceWithDiscount();
  }

  static calculateSavings(product: Product): number {
    return product.price - product.getPriceWithDiscount();
  }
}