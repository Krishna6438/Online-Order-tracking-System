import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'orderStatus',
  standalone: true
})
export class OrderStatusPipe implements PipeTransform {
  transform(status: string): string {
    const statusMap: Record<string, string> = {
      P: 'Pending',
      S: 'Shipped',
      D: 'Delivered'
    };

    return statusMap[status] ?? 'Unknown Status';
  }
}