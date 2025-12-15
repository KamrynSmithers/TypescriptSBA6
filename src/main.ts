import { ApiService } from './services/apiService';
import { DiscountCalculator } from './utils/discountCalculator';
import { TaxCalculator } from './utils/taxCalculator';

async function main() {
  console.log('\n🛍️  E-COMMERCE PRODUCT MANAGEMENT SYSTEM\n');
  
  const api = new ApiService();

  // 1. Get all products
  console.log('📦 Fetching products...');
  const products = await api.getAllProducts();
  console.log(`✓ Fetched ${products.length} products\n`);

  // 2. Display first product details
  if (products.length > 0) {
    const product = products[0];
    product.displayDetails();
    
    // 3. Show discount calculation
    console.log('\n💰 Price Breakdown:');
    console.log(`Original Price: $${product.price.toFixed(2)}`);
    console.log(`Discount: ${product.discountPercentage}%`);
    console.log(`Discounted Price: $${DiscountCalculator.calculateFinalPrice(product).toFixed(2)}`);
    console.log(`You Save: $${DiscountCalculator.calculateSavings(product).toFixed(2)}`);
    
    // 4. Show tax calculation
    console.log('\n💵 With Tax (10%):');
    console.log(`Tax Amount: $${TaxCalculator.calculateTax(product).toFixed(2)}`);
    console.log(`Final Price: $${TaxCalculator.calculatePriceWithTax(product).toFixed(2)}`);
  }

  // 5. Search products
  console.log('\n🔍 Searching for "phone"...');
  const searchResults = await api.searchProducts('phone');
  console.log(`✓ Found ${searchResults.length} products`);
  searchResults.slice(0, 3).forEach(p => {
    console.log(`  • ${p.title} - $${p.getPriceWithDiscount().toFixed(2)}`);
  });

  // 6. Get specific product
  console.log('\n🎯 Getting product ID 5...');
  const specificProduct = await api.getProductById(5);
  if (specificProduct) {
    console.log(`✓ ${specificProduct.title}`);
    console.log(`  Price: $${specificProduct.getPriceWithDiscount().toFixed(2)}`);
  }

  console.log('\n✅ Done!\n');
}

main();