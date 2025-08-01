import { CommonModule } from '@angular/common';
import { Component, Input, SimpleChanges } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

@Component({
  selector: 'app-video-card',
  imports: [CommonModule],
  templateUrl: './project-card.html',
  styleUrl: './project-card.css',
})
export class ProjectCard {
  @Input() videoUrl!: string;
  @Input() title!: string;
  @Input() description!: string;
  @Input() thumbnail!: string;

  sanitizedVideoUrl?: SafeResourceUrl;

  constructor(private sanitizer: DomSanitizer) {}

  ngOnChanges(changes: SimpleChanges) {
    if (this.videoUrl) {
      let url = this.videoUrl;
      // Append autoplay params if needed for the embed URL
      if (!url.includes('autoplay=1')) {
        url += (url.includes('?') ? '&' : '?') + 'autoplay=1&mute=1';
      }
      this.sanitizedVideoUrl =
        this.sanitizer.bypassSecurityTrustResourceUrl(url);
    } else {
      this.sanitizedVideoUrl = undefined;
    }
  }
}
