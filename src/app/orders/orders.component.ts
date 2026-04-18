import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { OrderStatusPipe } from '../order-status.pipe';

type Order = {
  id: number;
  productName: string;
  price: number;
  orderDate: Date;
  status: string;
};

@Component({
  selector: 'app-orders',
  standalone: true,
  imports: [CommonModule, FormsModule, OrderStatusPipe],
  templateUrl: './orders.component.html',
  styleUrl: './orders.component.css'
})
export class OrdersComponent {
  orders: Order[] = [
    { id: 101, productName: 'Bluetooth Headphones', price: 2499, orderDate: new Date('2026-04-14'), status: 'P' },
    { id: 102, productName: 'Office Chair', price: 7999, orderDate: new Date('2026-04-13'), status: 'S' },
    { id: 103, productName: 'Smart Watch', price: 5499, orderDate: new Date('2026-04-11'), status: 'D' },
    { id: 104, productName: 'Laptop Stand', price: 1499, orderDate: new Date('2026-04-09'), status: 'P' }
  ];

  statusFilter = 'ALL';
  sortBy = 'dateDesc';

  get displayedOrders(): Order[] {
    const filtered = this.statusFilter === 'ALL'
      ? this.orders
      : this.orders.filter((order) => order.status === this.statusFilter);

    const sorted = [...filtered];
    sorted.sort((a, b) => {
      if (this.sortBy === 'dateAsc') {
        return a.orderDate.getTime() - b.orderDate.getTime();
      }

      if (this.sortBy === 'dateDesc') {
        return b.orderDate.getTime() - a.orderDate.getTime();
      }

      if (this.sortBy === 'priceAsc') {
        return a.price - b.price;
      }

      return b.price - a.price;
    });

    return sorted;
  }
}