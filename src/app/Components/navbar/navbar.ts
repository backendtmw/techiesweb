import { CommonModule } from '@angular/common';
import { Component, HostListener, ElementRef, ViewChild } from '@angular/core';
import { RouterLink, RouterModule } from '@angular/router';

@Component({
  selector: 'app-navbar',
  imports: [ CommonModule ,RouterLink, RouterModule],
  standalone: true,
  templateUrl: './navbar.html',
  styleUrls: ['./navbar.css'],
})
export class Navbar {
  @ViewChild('navbar') navbar!: ElementRef;
  isSticky = false;
  navbarOffsetTop = 0;

  ngAfterViewInit() {
    // Get navbar's original offset from top after view initializes
    this.navbarOffsetTop = this.navbar.nativeElement.offsetTop;
  }

  @HostListener('window:scroll', [])
  onWindowScroll() {
    this.isSticky = window.pageYOffset > this.navbarOffsetTop;
  }

  isMenuOpen = false;

  navLinks = [
    { label: 'Home', link: '/' },
    { label: 'About', link: '/about' },
    { label: 'Services', link: '/services' },
    { label: 'Outstaffing', link: '/outstaffing' },
    { label: 'Contact', link: '/contact-us' },
  ];
}
