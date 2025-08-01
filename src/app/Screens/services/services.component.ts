import { Component, ElementRef, ViewChild, AfterViewInit } from '@angular/core';
import { TypesCard } from '../../Components/Services/types-card/types-card';
import { Expertise } from '../../Components/Services/expertise/expertise';
import { Simplecard } from '../../Components/Services/simplecard/simplecard';
import { Process } from '../../Components/Services/process/process';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [CommonModule, TypesCard, Expertise, Simplecard, Process],
  templateUrl: './services.component.html',
  styleUrl: './services.component.css',
})
export class ServicesComponent {
  steps = [
    {
      count: '1',
      title: 'Project kick-off',
      description:
        'After you contact our MVP development company, our manager schedules a call — they ask about your business idea and general requirements. We come back to suggest a timeline and the appropriate budget.',
      description2:
        'If you want to find out how much your minimum viable product may cost, contact us and get an MVP solution development project estimation in 48 hours.',
      result: 'Estimated timeline and budget',
      time: '2 days',
    },
    {
      count: '2',
      title: 'Project planning',
      description:
        'You’ll get a project manager who helps organize the MVP software development services. They’ll plan 2-week sprints and assemble a team of designers and coders. This way, the MVP development process goes smoothly and your product releases on time.',
      description2: '',
      result: 'Project plan with assigned team',
      time: '2 days',
    },
    {
      count: '3',
      title: 'UX design',
      description:
        'We begin with market analysis. We’ll look at your competitors to see what features they have. You’ll get a product that’s better than existing solutions — it won’t have the same mistakes your competition made.',
      description2:
        'After that, we create wireframes — we can map out exactly how users navigate through the product. We work in Figma, so you can leave comments on the design.',
      result: ' Market analysis report and wireframes',
      time: '1 week',
    },
    {
      count: '4',
      title: 'UI design',
      description:
        'Our designers create a UI concept. You’ll see exactly how your app is going to look. If you don’t like some colors or fonts, we can change it. This way, you’ll get a pleasing look that enriches the user experience.',
      description2:
        'We then create the UI kit — a pack of icons and other elements. It makes it easier to add other features and design new screens.',
      result: ' Approved app screens and UI kit',
      time: ' 4 weeks',
    },
    {
      count: '5',
      title: 'MVP development',
      description:
        'We use SCRUM and Agile methodologies to lower the time-to-market. You’ll get constant updates on development. If you want to test your product out on your own laptop or other device, we can help. We do that by deploying a watered-down version of the app at the end of each sprint.',
      description2: '',
      result: 'Finished app',
      time: '2.5 months',
    },
    {
      count: '6',
      title: 'QA testing',
      description:
        'This step takes place at the same time as development. It’s crucial — with it, we release products of higher quality. Thisway, your app won’t have bugs, which might lower user engagement or frustrate clients.',
      description2: '',
      result: 'Bug-free app ready for release',
      time: ' In parallel with development',
    },
    {
      count: '7',
      title: 'Preparing for release',
      description:
        'We’ll make sure your app releases on any platform. App Store, Google Play Market, etc. — we know the rules of each store and have experience. No matter the system, your app will go live.',
      description2: '',
      result: ' App adapted to App Store and Google Play requirements',
      time: ' 1 week',
    },
    {
      count: '8',
      title: 'MVP release',
      description:
        'It’s time to make your app even better. We’ll listen to the first user feedback, filter through their suggestions, and integrate the best ideas into your product.',
      description2: '',
      result: ' App available for download and list of improvements',
      time: ' 1 week',
    },
    {
      count: '9',
      title: 'Support and maintenance',
      description:
        'After releasing the app, we’ll make sure it stays up-to-date with regular updates and bug fixes. If you want to turn your minimum viable product into a full-fledged product, we’ll happily accommodate. We’ll discuss new features and calculate their costs.',
      description2: '',
      result: ' Regular updates and new features',
      time: ' Depending on your needs',
    },
  ];

  @ViewChild('scrollContainer') scrollContainer!: ElementRef<HTMLDivElement>;

  private isDown = false;
  private startX = 0;
  private scrollLeft = 0;

  ngAfterViewInit() {
    const slider = this.scrollContainer.nativeElement;

    slider.addEventListener('mousedown', (e) => {
      this.isDown = true;
      slider.classList.add('active');
      slider.classList.add('no-select'); // Prevent text selection on drag start

      this.startX = e.pageX - slider.offsetLeft;
      this.scrollLeft = slider.scrollLeft;
    });

    slider.addEventListener('mouseleave', () => {
      this.isDown = false;
      slider.classList.remove('active');
      slider.classList.remove('no-select'); // Allow text selection again
    });

    slider.addEventListener('mouseup', () => {
      this.isDown = false;
      slider.classList.remove('active');
      slider.classList.remove('no-select'); // Allow text selection again
    });

    slider.addEventListener('mousemove', (e) => {
      if (!this.isDown) return;
      e.preventDefault();
      const x = e.pageX - slider.offsetLeft;
      const walk = (x - this.startX) * 5;
      slider.scrollLeft = this.scrollLeft - walk;
    });
  }


  items: string[] = [
    'Market analysis',
    'Competitor research',
    'UI/UX design',
    'Feature implementation',
    'Testing',
    'Bug fixes',
    'App release assistance',
    'User feedback collection'
  ]
}
