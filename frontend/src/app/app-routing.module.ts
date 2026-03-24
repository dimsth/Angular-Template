import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: 'tasks', loadComponent: () => import('./pages/tasks/tasks.component').then(m => m.TasksComponent) },
  { path: 'home', loadComponent: () => import('./pages/home/home.component').then(m => m.HomeComponent) },
  { path: 'item-shop', loadComponent: () => import('./pages/item-shop/item-shop.component').then(m => m.ItemShopComponent) },
  { path: '**', redirectTo: 'home', pathMatch: 'full' },
];
