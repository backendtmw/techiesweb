import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-process',
  imports: [],
  templateUrl: './process.html',
  styleUrl: './process.css',
})
export class Process {
  @Input() title!: string;
  @Input() count!: string;
  @Input() description!: string;
  @Input() description2!: string;
  @Input() result!: string;
  @Input() time!: string;
}
