import { Component } from '@angular/core';
import { ProjectCard } from '../../Components/project-card/project-card';
import { Marquee } from '../../Components/marquee/marquee';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html', 
  standalone: true, 
  imports: [Marquee , ProjectCard ],
  styleUrls: ['./home.component.css'],
})
export class HomeComponent {}


