import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-simplecard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './simplecard.html',
  styleUrls: ['./simplecard.css'],
})
export class Simplecard {
  @Input() head!: string;
  @Input() SubHeading!: string;
  @Input() description!: string;
  @Input() description2!: string;
  @Input() addSpacing: boolean = false;
}
