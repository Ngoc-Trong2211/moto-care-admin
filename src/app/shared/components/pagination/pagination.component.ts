import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-pagination',
  standalone: true,
  templateUrl: './pagination.component.html',
  styleUrl: './pagination.component.scss',
})
export class PaginationComponent {
  readonly page = input.required<number>();
  readonly totalPages = input.required<number>();
  readonly totalElements = input<number>(0);
  readonly size = input<number>(10);
  readonly pageChange = output<number>();

  get hasPrev(): boolean {
    return this.page() > 0;
  }

  get hasNext(): boolean {
    return this.page() < this.totalPages() - 1;
  }

  get startItem(): number {
    return this.page() * this.size() + 1;
  }

  get endItem(): number {
    return Math.min((this.page() + 1) * this.size(), this.totalElements());
  }

  goTo(p: number): void {
    if (p >= 0 && p < this.totalPages()) this.pageChange.emit(p);
  }
}
