import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-marquee',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './marquee.html',
  styleUrl: './marquee.css',
})
export class Marquee {
  logos = [
    {
      src: 'https://cdn.prod.website-files.com/678ccce8ba65076a9fdb8a49/67c6eb39e772f4dc85f26e81_Brand-1.svg',
      alt: 'LXP IThub',
    },
    {
      src: 'https://cdn.prod.website-files.com/678ccce8ba65076a9fdb8a49/67c6eb39fb0cd7e14a0f61d3_Brand-2.svg',
      alt: 'Trassir',
    },
    {
      src: 'https://cdn.prod.website-files.com/678ccce8ba65076a9fdb8a49/67c6eb39a087d1edd8b38c6c_Brand-3.svg',
      alt: 'energo',
    },
    {
      src: 'https://cdn.prod.website-files.com/678ccce8ba65076a9fdb8a49/67c6eb392e593541d4caf253_Brand-4.svg',
      alt: 'Skuratov',
    },
    {
      src: 'https://cdn.prod.website-files.com/678ccce8ba65076a9fdb8a49/67c6eb39611b18282e1771f3_Brand-5.svg',
      alt: 'SOAK',
    },
    {
      src: 'https://cdn.prod.website-files.com/678ccce8ba65076a9fdb8a49/67c6eb3a91b4fed521dd36b6_Brand-7.svg',
      alt: 'plonq',
    },
    {
      src: 'https://cdn.prod.website-files.com/678ccce8ba65076a9fdb8a49/67c6eb3b85d7b234e0b6d983_Brand-8.svg',
      alt: 'smartway',
    },
    {
      src: 'https://cdn.prod.website-files.com/678ccce8ba65076a9fdb8a49/67c6eb3c855536808b515518_Brand-10.svg',
      alt: 'Medcare',
    },
  ];
}
