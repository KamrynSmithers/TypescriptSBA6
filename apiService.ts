import { Product } from './src/models/Product';
import { handleError } from './src/utils/errorHandler';

export class ApiService {
  private baseUrl: string = 'https://dummyjson.com';

async getAllProducts(): Promise<Product[]> {
    try {
      const response = await fetch(`${this.baseUrl}/products?limit=10`);
      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
      
      const data = await response.json();
      return data.products.map((p: any) => 
        new Product(
          p.id,
          p.title,
          p.brand || 'Unknown',
          p.category,
          p.price,
          p.discountPercentage,
          p.rating,
          p.reviews || [],
          p.images || []
        )
      );
    } catch (error) {
      handleError(error, 'getAllProducts');
      return [];
    }
  }

  async getProductById(id: number): Promise<Product | null> {
    try {
      const response = await fetch(`${this.baseUrl}/products/${id}`);
      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
      
      const p = await response.json();
      return new Product(
        p.id,
        p.title,
        p.brand || 'Unknown',
        p.category,
        p.price,
        p.discountPercentage,
        p.rating,
        p.reviews || [],
        p.images || []
      );
    } catch (error) {
      handleError(error, 'getProductById');
      return null;
    }
  }

  async searchProducts(query: string): Promise<Product[]> {
    try {
      const response = await fetch(`${this.baseUrl}/products/search?q=${query}`);
      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
      
      const data = await response.json();
      return data.products.map((p: any) => 
        new Product(
          p.id,
          p.title,
          p.brand || 'Unknown',
          p.category,
          p.price,
          p.discountPercentage,
          p.rating,
          p.reviews || [],
          p.images || []
        )
      );
    } catch (error) {
      handleError(error, 'searchProducts');
      return [];
    }
  }
}