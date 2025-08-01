import { Component, Input } from '@angular/core';
import { SafeHtml } from '@angular/platform-browser';

@Component({
  selector: 'app-services',
  imports: [],
  templateUrl: './services.html',
  styleUrl: './services.css',
})
export class Services {
  @Input() title!: string;
  @Input() description!: string;
  @Input() svg!: SafeHtml;
  @Input() subtitle!: string;
  @Input() price!: string;
}
