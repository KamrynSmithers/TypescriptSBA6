interface Review {
  rating: number;
  comment: string;
  date: string;
  reviewerName: string;
  reviewerEmail: string;
}

export class Product {
  id: number;
  title: string;
  brand: string;
  category: string;
  price: number;
  discountPercentage: number;
  rating: number;
  reviews: Review[];
  images: string[];

  constructor(
    id: number,
    title: string,
    brand: string,
    category: string,
    price: number,
    discountPercentage: number,
    rating: number,
    reviews: Review[],
    images: string[]
  ) {
    this.id = id;
    this.title = title;
    this.brand = brand;
    this.category = category;
    this.price = price;
    this.discountPercentage = discountPercentage;
    this.rating = rating;
    this.reviews = reviews;
    this.images = images;
  }

  displayDetails(): void {
    console.log('\n' + '='.repeat(50));
    console.log(`ID: ${this.id}`);
    console.log(`Title: ${this.title}`);
    console.log(`Brand: ${this.brand}`);
    console.log(`Category: ${this.category}`);
    console.log(`Price: $${this.price}`);
    console.log(`Discount: ${this.discountPercentage}%`);
    console.log(`Rating: ${this.rating} `);
    console.log(`Reviews: ${this.reviews.length}`);
    console.log(`Images: ${this.images.length}`);
    console.log('='.repeat(50));
  }

  getPriceWithDiscount(): number {
    return this.price * (1 - this.discountPercentage / 100);
  }
}