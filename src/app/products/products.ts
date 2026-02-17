import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './products.html',
  styleUrls: ['./products.css']
})
export class ProductsComponent {

 products = [
  { name: 'Classic Burger', price: 150, available: true, category: 'Food', image: 'burger.jpg' },
  { name: 'Cheese Fries', price: 99, available: true, category: 'Food', image: 'cfries.jpg' },
  { name: 'Milk Tea', price: 120, available: true, category: 'Drinks', image: 'milktea.jpg' },
  { name: 'Special Chicharon', price: 150, available: false, category: 'Food', image: 'special.png' },
  { name: 'Overload Burger', price: 300, available: true, category: 'Food', image: 'burger2.jpg' },
  { name: 'Lemonade', price: 49, available: true, category: 'Drinks', image: 'lemon.jpg' }
];


  cart: any[] = [];
  selectedCategory: string = 'All';

get filteredProducts() {
  if (this.selectedCategory === 'All') {
    return this.products;
  }
  return this.products.filter(
    product => product.category === this.selectedCategory
  );
}


  addToCart(product: any) {
    if (!product.available) {
      alert(`${product.name} is out of stock!`);
      return;
    }
    this.cart.push(product);
    alert(`${product.name} added to cart!`);
  }

  get cartCount(): number {
  return this.cart.length;
}

get totalPrice(): number {
  return this.cart.reduce((total, item) => total + item.price, 0);
}

removeFromCart(index: number) {
  this.cart.splice(index, 1);
}

}
