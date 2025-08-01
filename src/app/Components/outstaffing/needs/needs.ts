import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-needs',
  standalone: true,
  imports: [CommonModule], 
  templateUrl: './needs.html',
  styleUrl: './needs.css',
})
export class Needs {
  reasons = [
    {
     icon: "fire",
      title: 'You’re on a deadline',
      description:
        'Our outstaffing services provide specialists who will immediately take on challenging tasks and help you complete them on time. More efficiency, less stress',
    },
    {
     icon: "person",
      title: 'Someone’s out',
      description:
        'An employee takes a sick leave at the worst possible time? We’ll quickly find someone with the right stack to take their place, and your project will continue running smoothly',
    },
    {
      icon: "hat",
      title: 'You need more expertise',
      description:
        'Unusual problems require unusual solutions. If your development team lacks certain expertise, our specialists will fill in the gaps. We have various experts that can help you with complex tasks — from app development to project management',
    },
    {
      icon: "hat",
      title: 'You want to boost your team',
      description:
        'IT outstaffing services are a useful tool for taking your business to a new level. Hire new employees to work alongside your regular team. This way, you can take on additional projects and achieve your goals faster',
    },
  ];
}
