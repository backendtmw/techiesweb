import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './Screens/home/home.component';
import { AboutUsComponent } from './Screens/about-us/about-us.component';
import { ContactUsComponent } from './Screens/contact-us/contact-us.component';
import { ServicesComponent } from './Screens/services/services.component';
import { OutstaffingComponent } from './Screens/outstaffing/outstaffing.component';




export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'home', component: HomeComponent },
  { path: 'about', component: AboutUsComponent },
  { path: 'services', component: ServicesComponent },
  { path: 'outstaffing', component: OutstaffingComponent },
  { path: 'contact-us', component: ContactUsComponent },
  { path: '**', redirectTo: '' },
];
