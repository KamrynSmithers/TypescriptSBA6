import { Product } from '../models/Product';

export class TaxCalculator {
  private static readonly TAX_RATE = 0.10; // 10% tax

  static calculateTax(product: Product): number {
    const price = product.getPriceWithDiscount();
    return price * this.TAX_RATE;
  }

  static calculatePriceWithTax(product: Product): number {
    const price = product.getPriceWithDiscount();
    const tax = this.calculateTax(product);
    return price + tax;
  }
}