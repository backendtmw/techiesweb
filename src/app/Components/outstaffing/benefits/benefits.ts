import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-benefits',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './benefits.html',
  styleUrl: './benefits.css',
})
export class Benefits {
  @Input() title!: string;
  @Input() description!: string;
  @Input() count!: string;
  @Input() image!: string;

}
