// MIGRATION: Converted from UI-Router to Angular Router
import { Routes } from '@angular/router';

export const riFaiRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./riFai.component').then(m => m.RiFai),
    children: [
      {
        path: '',
        redirectTo: 'rifaiquery',
        pathMatch: 'full'
      },
      {
        path: 'rifaiquery',
        loadComponent: () => import('./riFaiQuery/riFaiQuery.component').then(m => m.RiFaiQuery)
      },
      {
        path: 'rifailist',
        loadComponent: () => import('./riFaiList/riFaiList.component').then(m => m.RiFaiList)
      },
      {
        path: 'rifaiinspect',
        loadComponent: () => import('./riFaiInspect/riFaiInspect.component').then(m => m.RiFaiInspect)
      }
    ]
  }
];
