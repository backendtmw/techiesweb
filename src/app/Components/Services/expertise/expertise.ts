import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-expertise',
  imports: [],
  templateUrl: './expertise.html',
  styleUrl: './expertise.css',
})
export class Expertise {
  @Input() title!: string;
}
