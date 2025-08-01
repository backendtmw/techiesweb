import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-types-card',
  imports: [],
  templateUrl: './types-card.html',
  styleUrl: './types-card.css',
})
export class TypesCard {
  @Input() title!: string;
  @Input() description!: string;
}
