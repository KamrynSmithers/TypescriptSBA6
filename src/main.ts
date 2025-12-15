import { ApiService } from '../apiService';
import { DiscountCalculator } from './utils/discountCalculator';
import { TaxCalculator } from './utils/taxCalculator';

async function main() {
  console.log('  E-COMMERCE PRODUCT MANAGEMENT SYSTEM\n');
  
  const api = new ApiService();

  console.log('Fetching products...');
  const products = await api.getAllProducts();
  console.log(`✓ Fetched ${products.length} products\n`);

  if (products.length > 0) {
    const product = products[0];
    product.displayDetails();
    
    console.log(' Price Breakdown:');
    console.log(`Original Price: $${product.price.toFixed(2)}`);
    console.log(`Discount: ${product.discountPercentage}%`);
    console.log(`Discounted Price: $${DiscountCalculator.calculateFinalPrice(product).toFixed(2)}`);
    console.log(`You Save: $${DiscountCalculator.calculateSavings(product).toFixed(2)}`);
    
    console.log(' With Tax (10%):');
    console.log(`Tax Amount: $${TaxCalculator.calculateTax(product).toFixed(2)}`);
    console.log(`Final Price: $${TaxCalculator.calculatePriceWithTax(product).toFixed(2)}`);
  }

  console.log(' Searching for "phone"...');
  const searchResults = await api.searchProducts('phone');
  console.log(`✓ Found ${searchResults.length} products`);
  searchResults.slice(0, 3).forEach(p => {
    console.log(`  • ${p.title} - $${p.getPriceWithDiscount().toFixed(2)}`);
  });

  console.log(' Getting product ID 5...');
  const specificProduct = await api.getProductById(5);
  if (specificProduct) {
    console.log(`✓ ${specificProduct.title}`);
    console.log(`  Price: $${specificProduct.getPriceWithDiscount().toFixed(2)}`);
  }

  console.log(' Done!\n');
}

main();