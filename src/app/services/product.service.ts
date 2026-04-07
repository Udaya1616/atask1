import { Injectable } from '@angular/core';
import { Product } from '../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private products: Product[] = [
    {
      id: 1,
      name: 'PTron Studio W Wireless Headphones',
      price: 1799,
      description: '60hrs Playtime, HD Mic, 40mm Drivers, Dual Device Pairing, BT5.4, Bluetooth/Wired Headphones',
      image: 'https://m.media-amazon.com/images/I/51tM5eJfqWL._SX679_.jpg'
    },
    {
      id: 2,
      name: 'Customized School Bag - Spider Man',
      price: 1299,
      description: 'Waterproof school bag with customized Spider Man design, multiple compartments',
      image: 'https://homafy.com/wp-content/uploads/2026/03/trolley-bag.jpeg'
    },
    {
      id: 3,
      name: 'Customized School Bag - Avengers',
      price: 1499,
      description: 'Premium quality school bag with Avengers theme, durable and stylish',
      image: 'https://m.media-amazon.com/images/I/71g1N3pOoSL._AC_UY1100_.jpg'
    },
    {
      id: 4,
      name: 'boAt Rockerz 550 Wireless Headphones',
      price: 1799,
      description: 'Wireless Over Ear Headphones with Mic, Upto 20 Hours Playback',
      image: 'https://media-ik.croma.com/prod/https://media.tatacroma.com/Croma%20Assets/Entertainment/Home%20Theatres%20and%20Audio%20Systems/Images/246220_0_mQCcgy5bQ.png?updatedAt=1762777211390?tr=w-360'
    },
    {
      id: 5,
      name: 'Customized School Bag - Frozen',
      price: 1199,
      description: 'Beautiful Frozen themed school bag for kids, lightweight and comfortable',
      image: 'https://m.media-amazon.com/images/I/718pDPfN+ML._AC_UY1100_.jpg'
    },
    {
      id: 6,
      name: 'Sony WH-1000XM5 Wireless Headphones',
      price: 29990,
      description: 'Industry Leading Noise Cancellation, 30hr Battery, 4 Mic Clear Call',
      image: 'https://m.media-amazon.com/images/I/61BGLYEN-xL._SY879_.jpg'
    },
    {
      id: 7,
      name: 'Customized School Bag - Mickey Mouse',
      price: 1399,
      description: 'Fun Mickey Mouse design school bag with adjustable straps',
      image: 'https://cpimg.tistatic.com/6402970/b/4/mickey-printed-school-bag.jpg'
    },
    {
      id: 8,
      name: 'JBL T600BTNC Wireless Headphones',
      price: 3999,
      description: 'Wireless On Ear Headphones with Mic, Pure Bass Sound',
      image: 'https://media-ik.croma.com/prod/https://media.tatacroma.com/Croma%20Assets/Entertainment/Headphones%20and%20Earphones/Images/273057_0_oFZOBhmlR.png?updatedAt=1767798616007?tr=w-360'
    }
  ];

  getProducts(): Product[] {
    return this.products;
  }

  getProductById(id: number): Product | undefined {
    return this.products.find(p => p.id === id);
  }

  searchProducts(query: string): Product[] {
    return this.products.filter(p => p.name.toLowerCase().includes(query.toLowerCase()));
  }
}